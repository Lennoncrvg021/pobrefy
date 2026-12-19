const CACHE_NAME = 'pobrefy-v3.05';
// Cache das músicas baixadas offline (gravado pelo index.html). NUNCA pode ser apagado na atualização.
const OFFLINE_CACHE_NAME = 'pobrefy-offline-audio';
// Capas das músicas e a fonte pixelada, para aparecerem sem internet. Também não são apagados na atualização.
const CAPAS_CACHE_NAME = 'pobrefy-capas';
const FONTES_CACHE_NAME = 'pobrefy-fontes';
const MAX_CAPAS = 300;

const CACHES_PERMANENTES = [CACHE_NAME, OFFLINE_CACHE_NAME, CAPAS_CACHE_NAME, FONTES_CACHE_NAME];
const ASSETS = [
  './', './index.html', './estilo.css?v=3.05', './app.js?v=3.05', './manifest.json', './pobrefy_icon.svg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => !CACHES_PERMANENTES.includes(k))
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

/* Apaga as capas mais antigas quando passar do limite (as das músicas offline ficam em outro cache) */
async function limitarCache(cache, max) {
  const chaves = await cache.keys();
  for (let i = 0; i < chaves.length - max; i++) {
    await cache.delete(chaves[i]);
  }
}

/* Usa a cópia salva se existir; senão baixa, guarda e devolve.
   Baixa em modo CORS para não guardar respostas "opacas" (que ocupam muito espaço na cota do navegador).
   Se o site não aceitar CORS, só mostra a imagem normalmente, sem guardar. */
const semCors = new Set(); // sites que recusaram CORS nesta sessão (não tenta de novo)

async function primeiroDoCache(req, nomeCache, max) {
  const salvo = await caches.match(req.url);
  if (salvo) return salvo;
  const host = new URL(req.url).hostname;
  if (semCors.has(host)) return fetch(req);
  try {
    const resp = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
    if (resp && resp.ok) {
      const cache = await caches.open(nomeCache);
      await cache.put(req.url, resp.clone());
      if (max) limitarCache(cache, max).catch(() => {});
    }
    return resp;
  } catch (e) {
    if (self.navigator.onLine !== false) semCors.add(host);
    return fetch(req);
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.get('range')) return;
  const url = new URL(req.url);

  if (url.hostname === 'i.ytimg.com' || url.hostname.endsWith('.ytimg.com')) {
    event.respondWith(primeiroDoCache(req, CAPAS_CACHE_NAME, MAX_CAPAS));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(primeiroDoCache(req, FONTES_CACHE_NAME));
    return;
  }
  // Servidor de música e qualquer outro site: deixa passar direto, sem cache
  if (url.origin !== self.location.origin) return;

  // Arquivos do próprio app: tenta a versão nova da internet primeiro e guarda;
  // sem internet, usa a cópia salva. Assim ninguém fica preso numa versão antiga.
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const copia = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copia));
        }
        return resp;
      })
      .catch(() =>
        caches.match(req).then((r) => r || caches.match('./index.html'))
      )
  );
});
