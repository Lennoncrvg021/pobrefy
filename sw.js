const CACHE_NAME = 'pobrefy-v3.02';
// Cache das músicas baixadas offline (gravado pelo index.html). NUNCA pode ser apagado na atualização.
const OFFLINE_CACHE_NAME = 'pobrefy-offline-audio';
const ASSETS = ['./', './index.html', './manifest.json', './pobrefy_icon.svg'];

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
          .filter((k) => k !== CACHE_NAME && k !== OFFLINE_CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.get('range')) return;
  const url = new URL(req.url);
  // Servidor de música, YouTube, fontes etc.: deixa passar direto, sem cache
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
