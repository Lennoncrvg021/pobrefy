const SVG = {
  heartOutline: '<svg class="ico" viewBox="0 0 16 16"><path d="M2 3h4v1h1v1h2V4h1V3h4v1h1v4h-1v2h-2v2h-2v2H7v-2H5v-2H3V8H2V4h1V3zm1 1v4h1v2h2v2h1v1h2v-1h1v-2h2V8h1V4h-3v1H9v1H7V5H6V4H3z"/></svg>',
  heartFilled: '<svg class="ico" viewBox="0 0 16 16"><path d="M2 3h4v1h1v1h2V4h1V3h4v1h1v4h-1v2h-2v2h-2v2H7v-2H5v-2H3V8H2V4h1V3z"/></svg>',
  download: '<svg class="ico" viewBox="0 0 16 16"><path d="M7 2h2v6h3l-4 4-4-4h3V2zm-5 11h12v2H2v-2z"/></svg>',
  downloadSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M7 2h2v6h3l-4 4-4-4h3V2zm-5 11h12v2H2v-2z"/></svg>',
  check: '<svg class="ico" viewBox="0 0 16 16"><path d="M12 4h2v2h-2V4zm-2 2h2v2h-2V6zM8 8h2v2H8V8zm-2 2h2v2H6v-2zM4 8h2v2H4V8zM2 6h2v2H2V6z"/></svg>',
  checkSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M12 4h2v2h-2V4zm-2 2h2v2h-2V6zM8 8h2v2H8V8zm-2 2h2v2H6v-2zM4 8h2v2H4V8zM2 6h2v2H2V6z"/></svg>',
  loadingSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M7 2h2v3H7V2zm0 9h2v3H7v-3zM2 7h3v2H2V7zm9 0h3v2h-3V7z"/></svg>',
  dotsSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M7 2h2v2H7V2zm0 5h2v2H7V7zm0 5h2v2H7v-2z"/></svg>',
  closeSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M3 3h2v2H3V3zm8 0h2v2h-2V3zM5 5h2v2H5V5zm4 0h2v2H9V5zM7 7h2v2H7V7zM5 9h2v2H5V9zm4 0h2v2H9V9zm-6 2h2v2H3v-2zm8 0h2v2h-2v-2z"/></svg>',
  playLg: '<svg class="ico ico-lg" style="margin-left: 3px;" viewBox="0 0 16 16"><path d="M3 2h2v12H3V2zm2 1h2v10H5V3zm2 1h2v8H7V4zm2 1h2v6H9V5zm2 1h2v4h-2V6zm2 1h1v2h-1V7z"/></svg>',
  pauseLg: '<svg class="ico ico-lg" viewBox="0 0 16 16"><path d="M3 2h4v12H3V2zm6 0h4v12H9V2z"/></svg>',
  musicNote: '<svg class="ico" viewBox="0 0 16 16"><path d="M5 2h9v10h-2V4H7v9H3V9h2V2zm6 9h3v4h-3v-4z"/></svg>',
  chevronRight: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M5 3h2v2H5V3zm2 2h2v2H7V5zm2 2h2v2H9V7zM7 9h2v2H7V9zm-2 2h2v2H5v-2z"/></svg>',
  volOn: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M7 2h2v12H7v-2H5v-2H2V6h3V4h2V2zm4 3h2v6h-2V5zm3-2h2v10h-2V3z"/></svg>',
  volMute: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M7 2h2v12H7v-2H5v-2H2V6h3V4h2V2zm4 4h2v2h2v2h-2v2h-2v-2h2V8h-2V6z"/></svg>',
  gripSm: '<svg class="ico ico-sm" viewBox="0 0 16 16"><path d="M3 3h10v2H3V3zm0 4h10v2H3V7zm0 4h10v2H3v-2z"/></svg>'
};

const APP_VERSAO = '3.05';

const STORAGE_API_URL = 'pobrefy_api_url';
const STORAGE_API_KEY = 'pobrefy_api_key';
const STORAGE_LAST_TRACK = 'pobrefy_ultima_musica';
const STORAGE_LIBRARY = 'pobrefy_biblioteca_v1';
const STORAGE_VOLUME = 'pobrefy_volume';
const OFFLINE_CACHE_NAME = 'pobrefy-offline-audio';
const STREAM_CACHE_TTL_MS = 2 * 60 * 60 * 1000;

const audio = document.getElementById('audioPlayer');
const btnPlay = document.getElementById('btnPlay');
const btnLoop = document.getElementById('btnLoop');
const btnShuffle = document.getElementById('btnShuffle');
const btnFavAtual = document.getElementById('btnFavAtual');
const btnDlAtual = document.getElementById('btnDlAtual');
const btnToggleApi = document.getElementById('btnToggleApi');
const apiBox = document.getElementById('apiBox');
const apiUrlInput = document.getElementById('apiUrlInput');
const seekBar = document.getElementById('seekBar');
const currentTimeEl = document.getElementById('currentTime');
const durationTimeEl = document.getElementById('durationTime');
const statusNote = document.getElementById('statusNote');
const coverImg = document.getElementById('coverImg');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const tabsBar = document.getElementById('tabsBar');
const listContainer = document.getElementById('listContainer');
const playlistHeaderBar = document.getElementById('playlistHeaderBar');
const playlistHeaderTitle = document.getElementById('playlistHeaderTitle');
const btnDelPl = document.getElementById('btnDelPl');
const volumeBar = document.getElementById('volumeBar');
const volPct = document.getElementById('volPct');
const btnMute = document.getElementById('btnMute');

/* Escapa texto vindo do servidor/YouTube antes de ir para innerHTML (evita execução de código) */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* Só aceita imagens http(s) ou data:image — qualquer outra coisa vira o ícone padrão */
function urlImagemSegura(url) {
  const u = String(url || '').trim();
  if (/^https?:\/\//i.test(u) || /^data:image\//i.test(u)) return u;
  return 'pobrefy_icon.svg';
}

function normalizarUrl(raw) {
  let url = (raw || '').trim().replace(/\/+$/, '');
  if (!url) return '';
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }
  return url;
}

let apiBaseUrl = normalizarUrl(localStorage.getItem(STORAGE_API_URL));
let apiKey = localStorage.getItem(STORAGE_API_KEY) || '';
const apiKeyInput = document.getElementById('apiKeyInput');
apiUrlInput.value = apiBaseUrl;
apiKeyInput.value = apiKey;

/* Monta a URL do servidor já com a chave de acesso (vai como ?key=, que também funciona no <audio>) */
function apiUrl(caminho) {
  const url = `${apiBaseUrl}${caminho}`;
  if (!apiKey) return url;
  return url + (url.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(apiKey);
}

/* Links de áudio que passam pelo próprio servidor (ex: /proxy) também precisam da chave */
function comChaveSeForDoServidor(url) {
  if (!apiKey || !url || !apiBaseUrl || !String(url).startsWith(apiBaseUrl)) return url;
  if (/[?&]key=/.test(url)) return url;
  return url + (url.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(apiKey);
}

function avisoSeChaveInvalida(resp) {
  if (resp && (resp.status === 401 || resp.status === 403)) {
    statusNote.textContent = '> CHAVE DE ACESSO INVÁLIDA (VEJA ⚙)';
    apiBox.classList.add('open');
    return true;
  }
  return false;
}

function verificarConfiguracaoInicialApi() {
  if (!apiBaseUrl) {
    apiBox.classList.add('open');
    btnToggleApi.classList.add('needs-config');
    statusNote.textContent = '> COLE O LINK DO SERVIDOR ACIMA';
    return false;
  }
  btnToggleApi.classList.remove('needs-config');
  return true;
}

/* Playlists num objeto "sem protótipo": nomes como "__proto__" ou "constructor" não quebram a biblioteca */
function novoMapaPlaylists(origem) {
  const mapa = Object.create(null);
  if (origem && typeof origem === 'object') {
    Object.keys(origem).forEach((nome) => {
      if (Array.isArray(origem[nome])) mapa[nome] = origem[nome];
    });
  }
  return mapa;
}

let biblioteca = {
  favoritos: [],
  offline: [],
  playlists: novoMapaPlaylists()
};

let resultadosBusca = [];
let ultimoTermoBuscado = '';
let abaAtiva = 'busca';
let filaAtual = [];
let indiceFila = -1;
let historicoIndices = [];
let modoAleatorio = false;
let faixaAtual = null;
let faixaMenuSelecionada = null;
let faixaParaAdicionarModal = null;
let origemNovaPlaylist = 'gaveta';
let blobUrlAtual = null;
let baixandoIds = new Set();
let buscandoRadio = false;
let volumeAnterior = 1;
let idJaRenovado = null;   // música cujo link já foi renovado uma vez (evita repetir para sempre)
let retomarEm = 0;         // posição para voltar depois de renovar o link no meio da música

const streamCache = new Map();
const preloadEmAndamento = new Set();

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(() => {});
}

/* Atualiza o efeito carrossel somente nos textos que ultrapassam o contêiner */
function atualizarCarrosseis() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.marquee-wrap').forEach((wrap) => {
      const inner = wrap.querySelector('.marquee-inner');
      if (!inner) return;
      inner.classList.remove('scrolling');
      const diff = inner.scrollWidth - wrap.clientWidth;
      if (diff > 6) {
        const dist = diff + 16;
        const dur = Math.max(6, Math.min(18, dist / 18));
        inner.style.setProperty('--marquee-dist', dist + 'px');
        inner.style.setProperty('--marquee-dur', dur.toFixed(1) + 's');
        inner.classList.add('scrolling');
      }
    });
  });
}

window.addEventListener('resize', atualizarCarrosseis);

/* Controle de Volume independente do Pobrefy */
function carregarVolumeSalvo() {
  const salvo = parseFloat(localStorage.getItem(STORAGE_VOLUME));
  if (!isNaN(salvo) && salvo >= 0 && salvo <= 1) {
    audio.volume = salvo;
    volumeBar.value = Math.round(salvo * 100);
    volPct.textContent = Math.round(salvo * 100) + '%';
    if (salvo > 0) volumeAnterior = salvo;
    atualizarIconeVolume();
  }
}

function ajustarVolume(valor) {
  const pct = Math.max(0, Math.min(100, Number(valor)));
  const vol = pct / 100;
  audio.volume = vol;
  audio.muted = (pct === 0);
  if (vol > 0) volumeAnterior = vol;
  volPct.textContent = pct + '%';
  localStorage.setItem(STORAGE_VOLUME, String(vol));
  atualizarIconeVolume();
}

function alternarMute() {
  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    const restaurar = volumeAnterior > 0 ? volumeAnterior : 1;
    audio.volume = restaurar;
    volumeBar.value = Math.round(restaurar * 100);
    volPct.textContent = Math.round(restaurar * 100) + '%';
    statusNote.textContent = '> SOM ATIVADO';
  } else {
    volumeAnterior = audio.volume > 0 ? audio.volume : 1;
    audio.muted = true;
    volumeBar.value = 0;
    volPct.textContent = 'MUTE';
    statusNote.textContent = '> POBREFY MUTADO';
  }
  atualizarIconeVolume();
}

function atualizarIconeVolume() {
  const mutado = audio.muted || audio.volume === 0;
  btnMute.classList.toggle('is-muted', mutado);
  btnMute.innerHTML = mutado ? SVG.volMute : SVG.volOn;
}

function offlineCacheKey(id) {
  return `https://pobrefy.offline/track/${encodeURIComponent(id)}`;
}

function isOffline(id) {
  if (!id) return false;
  return biblioteca.offline.some((m) => m.id === id);
}

async function salvarFaixaNoCacheOffline(item) {
  if (!item || !item.id || isOffline(item.id)) return true;
  if (!verificarConfiguracaoInicialApi()) return false;

  baixandoIds.add(item.id);
  renderizarLista();
  atualizarBotoesAtuais();

  try {
    const resp = await fetch(apiUrl(`/download/${encodeURIComponent(item.id)}`));
    if (avisoSeChaveInvalida(resp)) throw new Error('Chave inválida');
    if (!resp.ok) throw new Error('Falha no servidor');

    const blob = await resp.blob();
    const contentType = resp.headers.get('content-type') || 'audio/mp4';
    const cache = await caches.open(OFFLINE_CACHE_NAME);

    await cache.put(
      offlineCacheKey(item.id),
      new Response(blob, {
        headers: { 'Content-Type': contentType }
      })
    );
    await salvarCapaOffline(cache, item.capa);

    biblioteca.offline.unshift({
      id: item.id,
      titulo: item.titulo,
      artista: item.artista,
      capa: item.capa,
      tamanho: blob.size
    });
    return true;
  } catch (err) {
    return false;
  } finally {
    baixandoIds.delete(item.id);
    salvarBiblioteca();
  }
}

/* Guarda a capa no mesmo cache do áudio, para ela aparecer sem internet.
   Se o site da imagem não permitir, a música é salva do mesmo jeito, só sem a capa. */
async function salvarCapaOffline(cache, capa) {
  const url = urlImagemSegura(capa);
  if (!/^https:\/\//i.test(url)) return;
  try {
    if (await cache.match(url)) return;
    const resp = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (resp.ok) await cache.put(url, resp);
  } catch (e) {}
}

async function removerCapaOffline(cache, capa) {
  const url = urlImagemSegura(capa);
  if (!/^https:\/\//i.test(url)) return;
  const outraUsa = biblioteca.offline.some((m) => urlImagemSegura(m.capa) === url);
  if (!outraUsa) {
    try { await cache.delete(url); } catch (e) {}
  }
}

/* Ao abrir o app: tira da lista offline as músicas cujo áudio o sistema apagou */
async function conferirFaixasOffline() {
  if (!('caches' in window) || biblioteca.offline.length === 0) return;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const guardadas = new Set((await cache.keys()).map((r) => r.url));
    const antes = biblioteca.offline.length;
    biblioteca.offline = biblioteca.offline.filter(
      (m) => baixandoIds.has(m.id) || guardadas.has(offlineCacheKey(m.id))
    );
    const perdidas = antes - biblioteca.offline.length;
    if (perdidas > 0) {
      salvarBiblioteca();
      statusNote.textContent = perdidas === 1
        ? '> 1 FAIXA OFFLINE FOI APAGADA PELO SISTEMA'
        : `> ${perdidas} FAIXAS OFFLINE FORAM APAGADAS PELO SISTEMA`;
    }
  } catch (e) {}
}

async function toggleOfflineItem(item) {
  if (!item || !item.id) {
    statusNote.textContent = '> SELECIONE UMA MÚSICA PRIMEIRO';
    return;
  }
  if (baixandoIds.has(item.id)) return;

  if (isOffline(item.id)) {
    if (!confirm(`Remover "${item.titulo}" do armazenamento offline?`)) return;
    biblioteca.offline = biblioteca.offline.filter((m) => m.id !== item.id);
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      await cache.delete(offlineCacheKey(item.id));
      await removerCapaOffline(cache, item.capa);
    } catch (e) {}
    statusNote.textContent = '> REMOVIDA DO MODO OFFLINE';
    salvarBiblioteca();
    return;
  }

  if (!verificarConfiguracaoInicialApi()) return;

  statusNote.textContent = `> BAIXANDO "${item.titulo}"...`;
  const ok = await salvarFaixaNoCacheOffline(item);
  statusNote.textContent = ok
    ? '> SALVA NO CARTUCHO OFFLINE!'
    : '> ERRO AO BAIXAR. VERIFIQUE O SERVIDOR.';
}

async function obterAudioOfflineBlobUrl(id) {
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const match = await cache.match(offlineCacheKey(id));
    if (!match) return null;
    const blob = await match.blob();
    if (blobUrlAtual) {
      URL.revokeObjectURL(blobUrlAtual);
    }
    blobUrlAtual = URL.createObjectURL(blob);
    return blobUrlAtual;
  } catch (e) {
    return null;
  }
}

function carregarBiblioteca() {
  try {
    const salvo = localStorage.getItem(STORAGE_LIBRARY);
    if (salvo) {
      const parsed = JSON.parse(salvo);
      biblioteca.favoritos = Array.isArray(parsed.favoritos) ? parsed.favoritos : [];
      biblioteca.offline = Array.isArray(parsed.offline) ? parsed.offline : [];
      biblioteca.playlists = novoMapaPlaylists(parsed.playlists);
    }
  } catch (e) {}
}

function salvarBiblioteca() {
  try {
    localStorage.setItem(STORAGE_LIBRARY, JSON.stringify(biblioteca));
  } catch (e) {}
  atualizarBotoesAtuais();
  renderizarAbas();
  renderizarLista();
  if (document.getElementById('playlistsDrawer').classList.contains('open')) {
    renderizarGavetaPlaylists();
  }
}

function exportarBiblioteca() {
  const payload = {
    app: 'Pobrefy',
    versao: 1,
    exportado_em: new Date().toISOString(),
    favoritos: biblioteca.favoritos,
    playlists: biblioteca.playlists
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pobrefy-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  statusNote.textContent = '> BACKUP EXPORTADO!';
}

function importarBiblioteca(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const dados = JSON.parse(e.target.result);
      let novasFavs = 0;
      let novasPls = 0;

      if (Array.isArray(dados.favoritos)) {
        dados.favoritos.forEach((item) => {
          if (item && item.id && !isFavorito(item.id)) {
            biblioteca.favoritos.push(item);
            novasFavs++;
          }
        });
      }

      if (dados.playlists && typeof dados.playlists === 'object') {
        Object.entries(dados.playlists).forEach(([nome, faixas]) => {
          if (!Array.isArray(faixas)) return;
          if (!biblioteca.playlists[nome]) {
            biblioteca.playlists[nome] = [];
            novasPls++;
          }
          faixas.forEach((item) => {
            if (item && item.id && !biblioteca.playlists[nome].some((m) => m.id === item.id)) {
              biblioteca.playlists[nome].push(item);
            }
          });
        });
      }

      salvarBiblioteca();
      if (apiBaseUrl) apiBox.classList.remove('open');
      statusNote.textContent = `> +${novasFavs} FAVS / +${novasPls} LISTAS IMPORTADAS!`;
    } catch (err) {
      statusNote.textContent = '> ARQUIVO INVÁLIDO';
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

function isFavorito(id) {
  if (!id) return false;
  return biblioteca.favoritos.some((f) => f.id === id);
}

function toggleFavoritoItem(item) {
  if (!item || !item.id) return;
  const idx = biblioteca.favoritos.findIndex((f) => f.id === item.id);
  if (idx >= 0) {
    biblioteca.favoritos.splice(idx, 1);
    statusNote.textContent = '> REMOVIDA DOS FAVORITOS';
  } else {
    biblioteca.favoritos.unshift({
      id: item.id,
      titulo: item.titulo,
      artista: item.artista,
      capa: item.capa
    });
    statusNote.textContent = '> SALVA NOS FAVORITOS!';
  }
  salvarBiblioteca();
}

function toggleFavoritoAtual() {
  if (!faixaAtual || !faixaAtual.id) {
    statusNote.textContent = '> TOQUE UMA MÚSICA PRIMEIRO';
    return;
  }
  toggleFavoritoItem(faixaAtual);
}

function atualizarBotoesAtuais() {
  if (faixaAtual && isFavorito(faixaAtual.id)) {
    btnFavAtual.innerHTML = SVG.heartFilled;
    btnFavAtual.classList.add('is-active');
  } else {
    btnFavAtual.innerHTML = SVG.heartOutline;
    btnFavAtual.classList.remove('is-active');
  }

  if (faixaAtual && baixandoIds.has(faixaAtual.id)) {
    btnDlAtual.innerHTML = SVG.loadingSm;
    btnDlAtual.classList.remove('is-active');
  } else if (faixaAtual && isOffline(faixaAtual.id)) {
    btnDlAtual.innerHTML = SVG.check;
    btnDlAtual.classList.add('is-active');
  } else {
    btnDlAtual.innerHTML = SVG.download;
    btnDlAtual.classList.remove('is-active');
  }
}

function carregarUltimaMusica() {
  try {
    const salva = localStorage.getItem(STORAGE_LAST_TRACK);
    if (!salva) return;
    const dados = JSON.parse(salva);
    if (dados && dados.id) {
      faixaAtual = dados;
      trackTitle.textContent = dados.titulo;
      trackArtist.textContent = dados.artista;
      if (dados.capa) {
        coverImg.src = urlImagemSegura(dados.capa);
        coverImg.classList.remove('default-icon');
      }
      atualizarBotoesAtuais();
      atualizarCarrosseis();
      if (apiBaseUrl) {
        statusNote.textContent = isOffline(dados.id)
          ? '> OFFLINE PRONTO — APERTE PLAY'
          : '> ÚLTIMA FAIXA — APERTE PLAY';
      }
    }
  } catch (e) {}
}

function salvarUltimaMusica(item) {
  try {
    localStorage.setItem(STORAGE_LAST_TRACK, JSON.stringify({
      id: item.id,
      titulo: item.titulo,
      artista: item.artista,
      capa: item.capa
    }));
  } catch (e) {}
}

function toggleApiConfig() {
  apiBox.classList.toggle('open');
  if (apiBox.classList.contains('open')) atualizarInfoConfig();
}

function salvarApiUrl() {
  const normalizada = normalizarUrl(apiUrlInput.value);
  if (!normalizada) {
    localStorage.removeItem(STORAGE_API_URL);
    apiBaseUrl = '';
    verificarConfiguracaoInicialApi();
    return;
  }
  apiBaseUrl = normalizada;
  apiUrlInput.value = apiBaseUrl;
  localStorage.setItem(STORAGE_API_URL, apiBaseUrl);
  apiKey = (apiKeyInput.value || '').trim();
  if (apiKey) localStorage.setItem(STORAGE_API_KEY, apiKey);
  else localStorage.removeItem(STORAGE_API_KEY);
  streamCache.clear();
  apiBox.classList.remove('open');
  btnToggleApi.classList.remove('needs-config');
  statusNote.textContent = '> SERVIDOR CONECTADO!';
}

/* Menu contextual de cada faixa (Favoritar / Adicionar à Playlist) */
function abrirMenuFaixa(item) {
  if (!item || !item.id) return;
  faixaMenuSelecionada = item;
  document.getElementById('trackMenuTitle').textContent = item.titulo;
  const fav = isFavorito(item.id);
  document.getElementById('btnMenuFavorito').innerHTML = `
    <span>${fav ? 'Remover dos Favoritos' : 'Favoritar'}</span>
    <span style="color: var(--green);">${fav ? '♥' : '♡'}</span>
  `;
  document.getElementById('trackMenuModal').classList.add('open');
}

function fecharMenuFaixa() {
  document.getElementById('trackMenuModal').classList.remove('open');
}

function acaoMenuFavorito() {
  if (faixaMenuSelecionada) {
    toggleFavoritoItem(faixaMenuSelecionada);
  }
  fecharMenuFaixa();
}

function acaoMenuPlaylist() {
  const alvo = faixaMenuSelecionada;
  fecharMenuFaixa();
  if (alvo) {
    abrirModalPlaylist(alvo);
  }
}

/* Gaveta Minhas Playlists */
function abrirMinhasPlaylists() {
  renderizarGavetaPlaylists();
  document.getElementById('playlistsDrawer').classList.add('open');
}

function fecharMinhasPlaylists() {
  document.getElementById('playlistsDrawer').classList.remove('open');
}

function renderizarGavetaPlaylists() {
  const container = document.getElementById('drawerPlaylistsList');
  container.innerHTML = '';

  const favCount = biblioteca.favoritos.length;
  const favCard = document.createElement('div');
  favCard.className = 'pl-card' + (abaAtiva === 'favoritos' ? ' active-pl' : '');
  favCard.innerHTML = `
    <div class="pl-card-icon fav-icon">${SVG.heartFilled}</div>
    <div class="pl-card-info">
      <div class="pl-card-name">Músicas Favoritas</div>
      <div class="pl-card-count">${favCount} ${favCount === 1 ? 'faixa' : 'faixas'}</div>
    </div>
    <span style="color: var(--green);">${SVG.chevronRight}</span>
  `;
  favCard.onclick = () => {
    abaAtiva = 'favoritos';
    renderizarAbas();
    renderizarLista();
    fecharMinhasPlaylists();
  };
  container.appendChild(favCard);

  const offCount = biblioteca.offline.length;
  const offCard = document.createElement('div');
  offCard.className = 'pl-card' + (abaAtiva === 'offline' ? ' active-pl' : '');
  offCard.innerHTML = `
    <div class="pl-card-icon">${SVG.download}</div>
    <div class="pl-card-info">
      <div class="pl-card-name">Salvas Offline</div>
      <div class="pl-card-count">${offCount} ${offCount === 1 ? 'faixa sem internet' : 'faixas sem internet'}</div>
    </div>
    <span style="color: var(--green);">${SVG.chevronRight}</span>
  `;
  offCard.onclick = () => {
    abaAtiva = 'offline';
    renderizarAbas();
    renderizarLista();
    fecharMinhasPlaylists();
  };
  container.appendChild(offCard);

  const nomes = Object.keys(biblioteca.playlists);
  if (nomes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-list';
    empty.textContent = 'NENHUMA PLAYLIST CRIADA AINDA.';
    container.appendChild(empty);
    return;
  }

  nomes.forEach((nome) => {
    const faixas = biblioteca.playlists[nome] || [];
    const capaPrimeira = faixas.length > 0 && faixas[0].capa ? faixas[0].capa : null;
    const idAba = 'pl:' + nome;

    const card = document.createElement('div');
    card.className = 'pl-card' + (abaAtiva === idAba ? ' active-pl' : '');
    card.innerHTML = `
      <div class="pl-card-icon">
        ${capaPrimeira ? `<img src="${esc(urlImagemSegura(capaPrimeira))}" alt="">` : SVG.musicNote}
      </div>
      <div class="pl-card-info">
        <div class="pl-card-name">${esc(nome)}</div>
        <div class="pl-card-count">${faixas.length} ${faixas.length === 1 ? 'faixa' : 'faixas'}</div>
      </div>
      <span style="color: var(--green);">${SVG.chevronRight}</span>
    `;
    card.onclick = () => {
      abaAtiva = idAba;
      renderizarAbas();
      renderizarLista();
      fecharMinhasPlaylists();
    };
    container.appendChild(card);
  });
}

/* Modal Estilizado para Criar Nova Playlist */
let playlistRenomeando = null; // nome da playlist sendo renomeada (null = criando uma nova)

function prepararModalPlaylist(titulo, botao, valor) {
  const input = document.getElementById('newPlaylistInput');
  document.getElementById('newPlaylistTitle').textContent = titulo;
  document.getElementById('newPlaylistSubmit').textContent = botao;
  document.getElementById('newPlaylistErro').textContent = '';
  input.value = valor;
  document.getElementById('newPlaylistModal').classList.add('open');
  setTimeout(() => { input.focus(); input.select(); }, 50);
}

function abrirModalNovaPlaylist(origem) {
  origemNovaPlaylist = origem;
  playlistRenomeando = null;
  prepararModalPlaylist('NOVA PLAYLIST', 'Criar', '');
}

function abrirRenomearPlaylist() {
  if (!abaAtiva.startsWith('pl:')) return;
  playlistRenomeando = abaAtiva.slice(3);
  prepararModalPlaylist('RENOMEAR PLAYLIST', 'Salvar', playlistRenomeando);
}

/* Troca o nome mantendo a playlist na mesma posição da lista */
function renomearPlaylist(antigo, novo) {
  if (novo === antigo) return true;
  if (biblioteca.playlists[novo]) {
    document.getElementById('newPlaylistErro').textContent = 'JÁ EXISTE UMA PLAYLIST COM ESSE NOME';
    return false;
  }
  const mapa = novoMapaPlaylists();
  Object.keys(biblioteca.playlists).forEach((nome) => {
    mapa[nome === antigo ? novo : nome] = biblioteca.playlists[nome];
  });
  biblioteca.playlists = mapa;
  abaAtiva = 'pl:' + novo;
  salvarBiblioteca();
  statusNote.textContent = `> PLAYLIST RENOMEADA PARA "${novo}"`;
  return true;
}

function fecharModalNovaPlaylist() {
  document.getElementById('newPlaylistModal').classList.remove('open');
}

function confirmarNovaPlaylist(e) {
  e.preventDefault();
  const input = document.getElementById('newPlaylistInput');
  const limpo = (input.value || '').trim();
  if (!limpo) return;

  if (playlistRenomeando !== null) {
    if (renomearPlaylist(playlistRenomeando, limpo)) {
      playlistRenomeando = null;
      fecharModalNovaPlaylist();
    }
    return;
  }

  if (!biblioteca.playlists[limpo]) {
    biblioteca.playlists[limpo] = [];
    salvarBiblioteca();
  }

  fecharModalNovaPlaylist();

  if (origemNovaPlaylist === 'modal' && faixaParaAdicionarModal) {
    adicionarNaPlaylist(limpo, faixaParaAdicionarModal);
  } else {
    abaAtiva = 'pl:' + limpo;
    renderizarAbas();
    renderizarLista();
    fecharMinhasPlaylists();
    statusNote.textContent = `> PLAYLIST "${limpo}" CRIADA!`;
  }
}

function excluirPlaylistAtual() {
  if (!abaAtiva.startsWith('pl:')) return;
  const nome = abaAtiva.slice(3);
  if (!confirm('Excluir a playlist "' + nome + '"?')) return;
  delete biblioteca.playlists[nome];
  abaAtiva = 'favoritos';
  salvarBiblioteca();
}

function abrirModalPlaylist(item) {
  if (!item || !item.id) {
    statusNote.textContent = '> SELECIONE UMA MÚSICA PRIMEIRO';
    return;
  }
  faixaParaAdicionarModal = item;
  const modalList = document.getElementById('modalPlaylistList');
  modalList.innerHTML = '';

  const nomes = Object.keys(biblioteca.playlists);
  if (nomes.length === 0) {
    modalList.innerHTML = '<div class="empty-list">NENHUMA PLAYLIST CRIADA.</div>';
  } else {
    nomes.forEach((nome) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-item';
      btn.innerHTML = `<span>${esc(nome)}</span><span style="color: var(--green); font-size: 0.72rem;">[${biblioteca.playlists[nome].length}]</span>`;
      btn.onclick = () => adicionarNaPlaylist(nome, faixaParaAdicionarModal);
      modalList.appendChild(btn);
    });
  }

  document.getElementById('playlistModal').classList.add('open');
}

function fecharModalPlaylist() {
  document.getElementById('playlistModal').classList.remove('open');
  faixaParaAdicionarModal = null;
}

function adicionarNaPlaylist(nomePlaylist, item) {
  if (!biblioteca.playlists[nomePlaylist]) {
    biblioteca.playlists[nomePlaylist] = [];
  }
  const jaExiste = biblioteca.playlists[nomePlaylist].some((m) => m.id === item.id);
  if (!jaExiste) {
    biblioteca.playlists[nomePlaylist].push({
      id: item.id,
      titulo: item.titulo,
      artista: item.artista,
      capa: item.capa
    });
    statusNote.textContent = `> SALVA EM "${nomePlaylist}"!`;
  } else {
    statusNote.textContent = `> JÁ ESTAVA EM "${nomePlaylist}"`;
  }
  fecharModalPlaylist();
  salvarBiblioteca();
}

function removerDaPlaylist(nomePlaylist, id) {
  if (!biblioteca.playlists[nomePlaylist]) return;
  biblioteca.playlists[nomePlaylist] = biblioteca.playlists[nomePlaylist].filter((m) => m.id !== id);
  salvarBiblioteca();
}

/* Renderiza apenas as 3 abas principais na parte inferior */
function renderizarAbas() {
  tabsBar.innerHTML = '';

  const abasFixas = [
    { id: 'busca', label: `Busca [${resultadosBusca.length}]` },
    { id: 'offline', label: `Offline [${biblioteca.offline.length}]` },
    { id: 'favoritos', label: `Favs [${biblioteca.favoritos.length}]` }
  ];

  abasFixas.forEach((aba) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn' + (abaAtiva === aba.id ? ' active' : '');
    btn.textContent = aba.label;
    btn.onclick = () => {
      abaAtiva = aba.id;
      renderizarAbas();
      renderizarLista();
    };
    tabsBar.appendChild(btn);
  });
}

function obterListaDaAbaAtual() {
  if (abaAtiva === 'busca') return resultadosBusca;
  if (abaAtiva === 'offline') return biblioteca.offline;
  if (abaAtiva === 'favoritos') return biblioteca.favoritos;
  if (abaAtiva.startsWith('pl:')) {
    const nome = abaAtiva.slice(3);
    return biblioteca.playlists[nome] || [];
  }
  return [];
}

function renderizarLista() {
  listContainer.innerHTML = '';
  const lista = obterListaDaAbaAtual();

  if (abaAtiva.startsWith('pl:')) {
    playlistHeaderBar.classList.add('show');
    playlistHeaderTitle.textContent = abaAtiva.slice(3);
    btnDelPl.style.display = 'inline-flex';
  } else {
    playlistHeaderBar.classList.remove('show');
  }

  if (lista.length === 0) {
    let msg = 'NENHUMA FAIXA AQUI.';
    if (abaAtiva === 'busca') msg = 'FAÇA UMA BUSCA ACIMA.';
    if (abaAtiva === 'offline') msg = 'NENHUMA FAIXA BAIXADA OFFLINE.';
    listContainer.innerHTML = `<div class="empty-list">${msg}</div>`;
    return;
  }

  const ehPlaylist = abaAtiva.startsWith('pl:');

  lista.forEach((item, index) => {
    const row = document.createElement('div');
    const tocandoEsta = faixaAtual && faixaAtual.id === item.id;
    row.className = 'track-row' + (tocandoEsta ? ' playing' : '');
    row.dataset.idx = index;
    if (ehPlaylist) row.appendChild(criarAlcaArrastar());

    const main = document.createElement('div');
    main.className = 'track-row-main';
    main.innerHTML = `
      <img class="result-thumb" src="${esc(urlImagemSegura(item.capa))}" alt="">
      <div class="result-info">
        <div class="marquee-wrap">
          <div class="marquee-inner result-title">${esc(item.titulo)}</div>
        </div>
        <div class="result-artist">${esc(item.artista)}</div>
      </div>
    `;
    main.onclick = () => {
      filaAtual = [...lista];
      indiceFila = index;
      historicoIndices = [index];
      carregarStream(item, true);
    };

    const actions = document.createElement('div');
    actions.className = 'row-actions';

    /* Botão Download direto */
    const btnDl = document.createElement('button');
    btnDl.type = 'button';
    const salvaOffline = isOffline(item.id);
    const baixando = baixandoIds.has(item.id);
    btnDl.className = 'btn-row-icon' + (salvaOffline ? ' is-active' : '');
    btnDl.innerHTML = baixando ? SVG.loadingSm : (salvaOffline ? SVG.checkSm : SVG.downloadSm);
    btnDl.title = salvaOffline ? 'Salva offline' : 'Salvar offline';
    btnDl.onclick = () => toggleOfflineItem(item);

    /* Botão Menu (...) para Favoritar ou Adicionar à Playlist */
    const btnMenu = document.createElement('button');
    btnMenu.type = 'button';
    const fav = isFavorito(item.id);
    btnMenu.className = 'btn-row-icon' + (fav ? ' is-active' : '');
    btnMenu.innerHTML = SVG.dotsSm;
    btnMenu.title = 'Mais opções';
    btnMenu.onclick = () => abrirMenuFaixa(item);

    actions.appendChild(btnDl);
    actions.appendChild(btnMenu);

    if (abaAtiva.startsWith('pl:')) {
      const nomePl = abaAtiva.slice(3);
      const btnRem = document.createElement('button');
      btnRem.type = 'button';
      btnRem.className = 'btn-row-icon del-on';
      btnRem.innerHTML = SVG.closeSm;
      btnRem.title = 'Remover da playlist';
      btnRem.onclick = () => removerDaPlaylist(nomePl, item.id);
      actions.appendChild(btnRem);
    }

    row.appendChild(main);
    row.appendChild(actions);
    listContainer.appendChild(row);
  });

  if (ehPlaylist) {
    const nomePl = abaAtiva.slice(3);
    ativarArrastar(listContainer, (de, para) => {
      moverItem(biblioteca.playlists[nomePl], de, para);
      salvarBiblioteca();
      statusNote.textContent = '> ORDEM DA PLAYLIST SALVA';
    });
  }

  atualizarCarrosseis();
  if (filaEstaAberta()) renderizarFila();
}

async function buscarNaApi(e) {
  e.preventDefault();
  if (!verificarConfiguracaoInicialApi()) return;

  const termo = document.getElementById('searchInput').value.trim();
  if (!termo) return;

  ultimoTermoBuscado = termo;
  statusNote.textContent = '> ESCANEANDO REDE...';
  abaAtiva = 'busca';
  resultadosBusca = [];
  renderizarAbas();
  renderizarLista();

  try {
    const resp = await fetch(apiUrl(`/buscar?q=${encodeURIComponent(termo)}`));
    if (avisoSeChaveInvalida(resp)) return;
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();

    resultadosBusca = data.resultados || [];
    if (resultadosBusca.length === 0) {
      statusNote.textContent = '> NENHUM SINAL ENCONTRADO';
    } else {
      statusNote.textContent = `> ${resultadosBusca.length} FAIXAS LOCALIZADAS`;
    }
    renderizarAbas();
    renderizarLista();
  } catch (err) {
    statusNote.textContent = '> ERRO DE CONEXÃO COM SERVIDOR';
  }
}

/* Rádio Infinita: busca mais músicas relacionadas quando a fila da busca chega ao fim */
/* Se a rádio já está buscando (ex.: começou antes do fim da música), espera a mesma busca */
let radioPromessa = null;
function expandirFilaRadio(silencioso = false) {
  if (radioPromessa) return radioPromessa;
  if (!apiBaseUrl || !faixaAtual) return Promise.resolve(false);
  radioPromessa = expandirFilaRadioAgora(silencioso).finally(() => { radioPromessa = null; });
  return radioPromessa;
}

async function expandirFilaRadioAgora(silencioso) {
  buscandoRadio = true;
  if (!silencioso) statusNote.textContent = '> RÁDIO AUTO: BUSCANDO MAIS FAIXAS...';

  try {
    let novas = [];
    try {
      const respRel = await fetch(apiUrl(`/relacionadas/${encodeURIComponent(faixaAtual.id)}`));
      if (respRel.ok) {
        const dataRel = await respRel.json();
        novas = dataRel.resultados || [];
      }
    } catch (e) {}

    if (novas.length === 0) {
      const baseQuery = (faixaAtual.artista && faixaAtual.artista !== 'YouTube')
        ? `${faixaAtual.artista} mix`
        : `${ultimoTermoBuscado || faixaAtual.titulo} mix`;
      const respBusca = await fetch(apiUrl(`/buscar?q=${encodeURIComponent(baseQuery)}`));
      if (respBusca.ok) {
        const dataBusca = await respBusca.json();
        novas = dataBusca.resultados || [];
      }
    }

    const idsExistentes = new Set(filaAtual.map((f) => f.id));
    const inedita = novas.filter((item) => item && item.id && !idsExistentes.has(item.id));

    if (inedita.length > 0) {
      filaAtual.push(...inedita);
      if (abaAtiva === 'busca') {
        resultadosBusca.push(...inedita);
        renderizarAbas();
        renderizarLista();
      }
      if (!silencioso) statusNote.textContent = `> RÁDIO AUTO: +${inedita.length} FAIXAS ADICIONADAS`;
      if (filaEstaAberta()) renderizarFila();
      return true;
    }
  } catch (err) {} finally {
    buscandoRadio = false;
  }
  return false;
}

async function buscarDadosStreamComCache(videoId) {
  const emCache = streamCache.get(videoId);
  if (emCache && (Date.now() - emCache.timestamp) < STREAM_CACHE_TTL_MS) {
    return emCache.data;
  }
  const resp = await fetch(apiUrl(`/stream/${encodeURIComponent(videoId)}`));
  if (avisoSeChaveInvalida(resp)) throw new Error('Chave inválida');
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  const data = await resp.json();
  if (data && data.audio_url) {
    streamCache.set(videoId, { data, timestamp: Date.now() });
  }
  return data;
}

function calcularProximoIndice(registrarHistorico = false) {
  if (filaAtual.length === 0) return -1;
  if (filaAtual.length === 1) return 0;

  if (modoAleatorio) {
    const candidatos = [];
    for (let i = 0; i < filaAtual.length; i++) {
      if (i !== indiceFila && !historicoIndices.includes(i)) {
        candidatos.push(i);
      }
    }
    if (candidatos.length === 0) {
      if (registrarHistorico) historicoIndices = [indiceFila];
      for (let i = 0; i < filaAtual.length; i++) {
        if (i !== indiceFila) candidatos.push(i);
      }
    }
    return candidatos[Math.floor(Math.random() * candidatos.length)];
  }

  return (indiceFila + 1) % filaAtual.length;
}

let proximoIndicePrecalculado = -1;

/* Pede ao servidor para já baixar o começo do áudio da próxima música (uma vez por música) */
let preparadoNoServidor = null;
function prepararNoServidor(id) {
  if (!id || preparadoNoServidor === id) return;
  preparadoNoServidor = id;
  fetch(apiUrl(`/preparar/${encodeURIComponent(id)}`)).catch(() => {});
}

let radioAdiantadaPara = null; // música para a qual a rádio já foi buscada antes do fim

function precarregarProximaFaixa() {
  if (!apiBaseUrl || filaAtual.length === 0) return;

  // Última música da busca: já busca as relacionadas agora, e não só quando ela acabar
  const noFimDaBusca = !modoAleatorio && abaAtiva === 'busca' && indiceFila >= filaAtual.length - 1;
  if (noFimDaBusca) {
    if (faixaAtual && radioAdiantadaPara !== faixaAtual.id) {
      radioAdiantadaPara = faixaAtual.id;
      expandirFilaRadio(true).then((ok) => {
        if (ok) {
          proximoIndicePrecalculado = -1;
          precarregarProximaFaixa();
        }
      });
    }
    return;
  }

  if (filaAtual.length <= 1) return;
  if (proximoIndicePrecalculado < 0 || proximoIndicePrecalculado >= filaAtual.length) {
    proximoIndicePrecalculado = calcularProximoIndice(false);
  }
  const proxima = filaAtual[proximoIndicePrecalculado];
  if (!proxima || !proxima.id || isOffline(proxima.id)) return;
  if (streamCache.has(proxima.id)) {
    prepararNoServidor(proxima.id);
    return;
  }
  if (preloadEmAndamento.has(proxima.id)) return;

  preloadEmAndamento.add(proxima.id);
  buscarDadosStreamComCache(proxima.id)
    .then(() => prepararNoServidor(proxima.id))
    .catch(() => {})
    .finally(() => preloadEmAndamento.delete(proxima.id));
}

async function carregarStream(item, autoPlay = true, renovacao = false) {
  proximoIndicePrecalculado = -1;
  if (!renovacao) {
    idJaRenovado = null;
    retomarEm = 0;
  }

  const localUrl = await obterAudioOfflineBlobUrl(item.id);
  if (localUrl) {
    faixaAtual = {
      id: item.id,
      titulo: item.titulo,
      artista: item.artista,
      capa: item.capa
    };
    salvarUltimaMusica(faixaAtual);
    atualizarBotoesAtuais();

    trackTitle.textContent = faixaAtual.titulo;
    trackArtist.textContent = faixaAtual.artista;
    if (faixaAtual.capa) {
      coverImg.src = urlImagemSegura(faixaAtual.capa);
      coverImg.classList.remove('default-icon');
    }
    renderizarLista();
    atualizarCarrosseis();

    audio.src = localUrl;
    if (autoPlay) {
      tocar(true);
    }
    precarregarProximaFaixa();
    return;
  }

  if (!verificarConfiguracaoInicialApi()) return;

  const jaEstavaEmCache = streamCache.has(item.id);
  if (!jaEstavaEmCache) {
    statusNote.textContent = '> CARREGANDO STREAM...';
  }

  try {
    const data = await buscarDadosStreamComCache(item.id);

    if (!data || !data.audio_url) {
      statusNote.textContent = '> FALHA AO OBTER ÁUDIO';
      return;
    }

    faixaAtual = {
      id: item.id,
      titulo: data.titulo || item.titulo,
      artista: data.artista || item.artista,
      capa: data.capa || item.capa
    };

    salvarUltimaMusica(faixaAtual);
    atualizarBotoesAtuais();

    trackTitle.textContent = faixaAtual.titulo;
    trackArtist.textContent = faixaAtual.artista;
    coverImg.src = urlImagemSegura(faixaAtual.capa);
    coverImg.classList.remove('default-icon');

    renderizarLista();
    atualizarCarrosseis();

    audio.src = comChaveSeForDoServidor(data.audio_url);
    if (autoPlay) {
      tocar(false);
    }
    precarregarProximaFaixa();
  } catch (err) {
    streamCache.delete(item.id);
    if (err && err.message === 'Chave inválida') return;
    statusNote.textContent = '> SEM CONEXÃO COM SERVIDOR';
  }
}

function alternarShuffle() {
  modoAleatorio = !modoAleatorio;
  btnShuffle.classList.toggle('active', modoAleatorio);
  proximoIndicePrecalculado = -1;
  if (modoAleatorio && indiceFila >= 0) {
    historicoIndices = [indiceFila];
  }
  statusNote.textContent = modoAleatorio ? '> SHUFFLE: ON' : '> SHUFFLE: OFF';
  precarregarProximaFaixa();
}

async function tocarProxima() {
  if (filaAtual.length === 0) {
    const lista = obterListaDaAbaAtual();
    if (lista.length > 0) {
      filaAtual = [...lista];
      indiceFila = 0;
      historicoIndices = [0];
      carregarStream(filaAtual[indiceFila], true);
    } else {
      statusNote.textContent = '> FILA VAZIA';
    }
    return;
  }

  const chegouNoFimDaBusca = !modoAleatorio && (indiceFila >= filaAtual.length - 1) && abaAtiva === 'busca';
  if (chegouNoFimDaBusca) {
    const expandiu = await expandirFilaRadio();
    if (expandiu) {
      indiceFila++;
      historicoIndices.push(indiceFila);
      carregarStream(filaAtual[indiceFila], true);
      return;
    }
  }

  const prox = proximoIndicePrecalculado >= 0
    ? proximoIndicePrecalculado
    : calcularProximoIndice(true);
  indiceFila = prox;
  if (!historicoIndices.includes(prox)) {
    historicoIndices.push(prox);
  }
  carregarStream(filaAtual[indiceFila], true);
}

function tocarAnterior() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  if (filaAtual.length === 0) {
    audio.currentTime = 0;
    return;
  }
  if (modoAleatorio && historicoIndices.length > 1) {
    historicoIndices.pop();
    indiceFila = historicoIndices[historicoIndices.length - 1];
  } else {
    indiceFila = (indiceFila - 1 + filaAtual.length) % filaAtual.length;
  }
  carregarStream(filaAtual[indiceFila], true);
}

function formatarTempo(segundos) {
  if (!isFinite(segundos) || segundos < 0) return '0:00';
  const min = Math.floor(segundos / 60);
  const sec = Math.floor(segundos % 60);
  return min + ':' + (sec < 10 ? '0' : '') + sec;
}

function configurarMediaSession() {
  if ('mediaSession' in navigator && faixaAtual) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: faixaAtual.titulo,
      artist: faixaAtual.artista,
      album: 'Pobrefy',
      artwork: [
        { src: urlImagemSegura(faixaAtual.capa), sizes: '512x512', type: 'image/jpeg' }
      ]
    });

    navigator.mediaSession.setActionHandler('play', () => tocar());
    navigator.mediaSession.setActionHandler('pause', () => pausar());
    navigator.mediaSession.setActionHandler('previoustrack', () => tocarAnterior());
    navigator.mediaSession.setActionHandler('nexttrack', () => tocarProxima());
    navigator.mediaSession.setActionHandler('seekbackward', () => pular(-10));
    navigator.mediaSession.setActionHandler('seekforward', () => pular(10));
  }
}

function tocar(modoOffline = false) {
  if (!audio.src && faixaAtual && faixaAtual.id) {
    carregarStream(faixaAtual, true);
    return;
  }
  if (!audio.src) {
    statusNote.textContent = '> BUSQUE UMA MÚSICA PRIMEIRO';
    return;
  }

  audio.play().then(() => {
    btnPlay.innerHTML = SVG.pauseLg;
    statusNote.textContent = (modoOffline || isOffline(faixaAtual?.id))
      ? '> TOCANDO [OFFLINE]'
      : '> TOCANDO [ONLINE]';
    configurarMediaSession();
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = 'playing';
    }
  }).catch((err) => {
    const nome = err && err.name;
    // Trocou de música antes de começar a tocar: não é erro
    if (nome === 'AbortError') return;
    btnPlay.innerHTML = SVG.playLg;
    // O navegador bloqueou o play automático (ex.: iPhone com a tela apagada): espera o usuário
    if (nome === 'NotAllowedError') {
      statusNote.textContent = '> APERTE PLAY PARA CONTINUAR';
      return;
    }
    // Falha ao carregar o áudio: quem cuida é o evento 'error' do player (logo abaixo)
    if (nome === 'NotSupportedError') return;
    statusNote.textContent = '> ERRO: ' + (err && err.message ? err.message : 'desconhecido');
  });
}

/* Renova o link do áudio UMA vez por música, voltando para o mesmo ponto */
function tentarRenovarStream() {
  if (!faixaAtual || !faixaAtual.id || isOffline(faixaAtual.id)) return false;
  if (idJaRenovado === faixaAtual.id) return false;
  idJaRenovado = faixaAtual.id;
  retomarEm = audio.currentTime > 1 ? audio.currentTime : 0;
  streamCache.delete(faixaAtual.id);
  statusNote.textContent = '> RECONECTANDO ÁUDIO...';
  carregarStream(faixaAtual, true, true);
  return true;
}

function pausar() {
  audio.pause();
  btnPlay.innerHTML = SVG.playLg;
  statusNote.textContent = '> PAUSADO';
  if ('mediaSession' in navigator) {
    navigator.mediaSession.playbackState = 'paused';
  }
}

function alternarPlay() {
  if (audio.paused) tocar();
  else pausar();
}

function pular(segundos) {
  audio.currentTime = Math.max(0, Math.min(audio.duration || 0, audio.currentTime + segundos));
}

function alternarLoop() {
  audio.loop = !audio.loop;
  btnLoop.classList.toggle('active', audio.loop);
  statusNote.textContent = audio.loop ? '> LOOP: ON' : '> LOOP: OFF';
}

audio.addEventListener('loadedmetadata', () => {
  seekBar.max = audio.duration || 100;
  durationTimeEl.textContent = formatarTempo(audio.duration);
  if (retomarEm > 0) {
    if (!audio.duration || retomarEm < audio.duration) audio.currentTime = retomarEm;
    retomarEm = 0;
  }
});

/* O áudio falhou (link expirado, servidor fora, internet caiu) */
audio.addEventListener('error', () => {
  const src = audio.getAttribute('src');
  if (!src) return;
  btnPlay.innerHTML = SVG.playLg;
  if (src.startsWith('blob:')) {
    statusNote.textContent = '> ERRO AO LER A FAIXA OFFLINE';
    return;
  }
  if (navigator.onLine === false) {
    statusNote.textContent = '> SEM INTERNET. TOQUE UMA FAIXA OFFLINE';
    return;
  }
  if (tentarRenovarStream()) return;
  statusNote.textContent = '> ÁUDIO FALHOU. TENTE DE NOVO OU PULE';
});

audio.addEventListener('timeupdate', () => {
  seekBar.value = audio.currentTime;
  currentTimeEl.textContent = formatarTempo(audio.currentTime);
  if (audio.duration && (audio.duration - audio.currentTime) < 20) {
    precarregarProximaFaixa();
  }
});

audio.addEventListener('ended', () => {
  if (audio.loop) return;
  if (filaAtual.length >= 1) {
    tocarProxima();
  } else {
    btnPlay.innerHTML = SVG.playLg;
    statusNote.textContent = '> FINALIZADO';
  }
});

seekBar.addEventListener('input', () => {
  audio.currentTime = seekBar.value;
});

/* ====================== ARRASTAR PARA REORDENAR ====================== */
function criarAlcaArrastar() {
  const alca = document.createElement('button');
  alca.type = 'button';
  alca.className = 'btn-row-icon drag-handle';
  alca.title = 'Arraste para mudar a ordem';
  alca.innerHTML = SVG.gripSm;
  return alca;
}

function moverItem(lista, de, para) {
  if (!Array.isArray(lista) || de === para) return;
  const [item] = lista.splice(de, 1);
  lista.splice(para, 0, item);
}

/* Segura a alça (≡) e arrasta a linha. Funciona com dedo e com mouse. */
function ativarArrastar(container, aoSoltar) {
  container.querySelectorAll('.drag-handle').forEach((alca) => {
    alca.addEventListener('pointerdown', (ev) => {
      const linha = alca.closest('[data-idx]');
      if (!linha) return;
      ev.preventDefault();
      const linhasIniciais = [...container.querySelectorAll('[data-idx]')];
      const de = linhasIniciais.indexOf(linha);
      linha.classList.add('arrastando');
      document.body.classList.add('arrastando-algo');
      // Escuta no documento inteiro: mover a linha no DOM faria a alça perder o "toque"

      const mover = (e) => {
        if (e.pointerId !== ev.pointerId) return;
        e.preventDefault();
        const caixa = container.getBoundingClientRect();
        if (e.clientY < caixa.top + 30) container.scrollTop -= 10;
        else if (e.clientY > caixa.bottom - 30) container.scrollTop += 10;
        for (const outra of container.querySelectorAll('[data-idx]')) {
          if (outra === linha) continue;
          const r = outra.getBoundingClientRect();
          if (e.clientY >= r.top && e.clientY <= r.bottom) {
            if (e.clientY < r.top + r.height / 2) container.insertBefore(linha, outra);
            else container.insertBefore(linha, outra.nextSibling);
            break;
          }
        }
      };
      const soltar = (e) => {
        if (e && e.pointerId !== ev.pointerId) return;
        document.removeEventListener('pointermove', mover);
        document.removeEventListener('pointerup', soltar);
        document.removeEventListener('pointercancel', soltar);
        linha.classList.remove('arrastando');
        document.body.classList.remove('arrastando-algo');
        const para = [...container.querySelectorAll('[data-idx]')].indexOf(linha);
        if (de >= 0 && para >= 0 && para !== de) aoSoltar(de, para);
      };
      document.addEventListener('pointermove', mover, { passive: false });
      document.addEventListener('pointerup', soltar);
      document.addEventListener('pointercancel', soltar);
    });
  });
}

/* ============================== FILA ============================== */
function filaEstaAberta() {
  const gaveta = document.getElementById('filaDrawer');
  return !!gaveta && gaveta.classList.contains('open');
}

function abrirFila() {
  renderizarFila();
  document.getElementById('filaDrawer').classList.add('open');
  const atual = document.querySelector('#filaLista .track-row.playing');
  if (atual) atual.scrollIntoView({ block: 'center' });
}

function fecharFila() {
  document.getElementById('filaDrawer').classList.remove('open');
}

/* Depois de mexer na fila: a próxima música é recalculada */
function filaMudou() {
  proximoIndicePrecalculado = -1;
  historicoIndices = indiceFila >= 0 ? [indiceFila] : [];
  if (filaEstaAberta()) renderizarFila();
  precarregarProximaFaixa();
}

function renderizarFila() {
  const container = document.getElementById('filaLista');
  container.innerHTML = '';
  const contador = document.getElementById('filaContador');
  if (contador) contador.textContent = filaAtual.length ? `${Math.max(0, indiceFila) + 1}/${filaAtual.length}` : '';

  if (filaAtual.length === 0) {
    container.innerHTML = '<div class="empty-list">FILA VAZIA. TOQUE UMA MÚSICA OU USE "TOCAR A SEGUIR" NO MENU ⋮ DE UMA FAIXA.</div>';
    return;
  }

  filaAtual.forEach((item, i) => {
    const row = document.createElement('div');
    row.className = 'track-row' + (i === indiceFila ? ' playing' : '');
    row.dataset.idx = i;
    row.appendChild(criarAlcaArrastar());

    const main = document.createElement('div');
    main.className = 'track-row-main';
    main.innerHTML = `
      <img class="result-thumb" src="${esc(urlImagemSegura(item.capa))}" alt="">
      <div class="result-info">
        <div class="result-title fila-titulo">${i === indiceFila ? '▶ ' : ''}${esc(item.titulo)}</div>
        <div class="result-artist">${esc(item.artista)}</div>
      </div>
    `;
    main.onclick = () => {
      indiceFila = i;
      historicoIndices = [i];
      carregarStream(filaAtual[i], true);
    };

    const btnRem = document.createElement('button');
    btnRem.type = 'button';
    btnRem.className = 'btn-row-icon del-on';
    btnRem.innerHTML = SVG.closeSm;
    btnRem.title = 'Tirar da fila';
    btnRem.onclick = () => removerDaFila(i);

    row.appendChild(main);
    row.appendChild(btnRem);
    container.appendChild(row);
  });

  ativarArrastar(container, (de, para) => {
    const atual = filaAtual[indiceFila];
    moverItem(filaAtual, de, para);
    if (atual) indiceFila = filaAtual.indexOf(atual);
    filaMudou();
  });
}

/* Tirar da fila. Se for a que está tocando, ela continua até o fim e depois vem a seguinte. */
function removerDaFila(i) {
  if (i < 0 || i >= filaAtual.length) return;
  filaAtual.splice(i, 1);
  if (i <= indiceFila) indiceFila--;
  if (filaAtual.length === 0) indiceFila = -1;
  filaMudou();
}

function tocarASeguir(item) {
  if (!item || !item.id) return;
  const copia = { id: item.id, titulo: item.titulo, artista: item.artista, capa: item.capa };

  if (filaAtual.length === 0) {
    if (faixaAtual && faixaAtual.id) {
      filaAtual = [{ id: faixaAtual.id, titulo: faixaAtual.titulo, artista: faixaAtual.artista, capa: faixaAtual.capa }];
      indiceFila = 0;
    } else {
      indiceFila = -1;
    }
  }

  if (indiceFila >= 0 && filaAtual[indiceFila] && filaAtual[indiceFila].id === copia.id) {
    statusNote.textContent = '> ESSA JÁ ESTÁ TOCANDO';
    return;
  }

  // Se a música já estava mais para frente na fila, tira de lá
  const repetida = filaAtual.findIndex((m, i) => m.id === copia.id && i !== indiceFila);
  if (repetida >= 0) {
    filaAtual.splice(repetida, 1);
    if (repetida < indiceFila) indiceFila--;
  }

  filaAtual.splice(indiceFila + 1, 0, copia);
  historicoIndices = indiceFila >= 0 ? [indiceFila] : [];
  proximoIndicePrecalculado = indiceFila + 1; // vale também no modo aleatório
  if (filaEstaAberta()) renderizarFila();
  precarregarProximaFaixa();
  statusNote.textContent = `> A SEGUIR: ${copia.titulo}`;
}

function acaoMenuTocarASeguir() {
  const alvo = faixaMenuSelecionada;
  fecharMenuFaixa();
  tocarASeguir(alvo);
}

/* ===================== CONFIGURAÇÕES (⚙): VERSÃO, CONEXÃO, ESPAÇO ===================== */
function formatarBytes(b) {
  if (!b || b < 0) return '0 MB';
  if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + ' KB';
  if (b < 1024 * 1024 * 1024) return (b / (1024 * 1024)).toFixed(b < 10 * 1024 * 1024 ? 1 : 0) + ' MB';
  return (b / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}

/* Pergunta ao servidor quem ele é, sem consultar o YouTube (usa a página de documentação do FastAPI) */
async function consultarServidor(base, chave) {
  if (!base) return { estado: 'sem-link' };
  const url = base + '/openapi.json' + (chave ? '?key=' + encodeURIComponent(chave) : '');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const resp = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
    if (resp.status === 401 || resp.status === 403) return { estado: 'chave' };
    if (!resp.ok) return { estado: 'erro', status: resp.status };
    const dados = await resp.json().catch(() => null);
    if (!dados || !dados.info || !/pobrefy/i.test(dados.info.title || '')) return { estado: 'estranho' };
    return { estado: 'ok', versao: dados.info.version };
  } catch (e) {
    return { estado: navigator.onLine === false ? 'sem-internet' : 'sem-resposta' };
  } finally {
    clearTimeout(timer);
  }
}

function textoVersaoServidor(v) {
  return (!v || v === '0.1.0') ? '3.02 OU ANTERIOR' : 'v' + v;
}

async function atualizarInfoConfig() {
  const info = document.getElementById('infoVersao');
  info.textContent = `APP v${APP_VERSAO} · SERVIDOR: ${apiBaseUrl ? '...' : 'NÃO CONFIGURADO'}`;
  atualizarInfoEspaco();
  if (!apiBaseUrl) return;
  const r = await consultarServidor(apiBaseUrl, apiKey);
  const servidor = r.estado === 'ok' ? textoVersaoServidor(r.versao)
    : r.estado === 'chave' ? 'CHAVE ERRADA'
    : 'SEM RESPOSTA';
  info.textContent = `APP v${APP_VERSAO} · SERVIDOR: ${servidor}`;
}

async function testarConexao() {
  const saida = document.getElementById('infoTeste');
  const base = normalizarUrl(apiUrlInput.value);
  const chave = (apiKeyInput.value || '').trim();
  saida.className = 'info-line';
  saida.textContent = '> TESTANDO...';
  const r = await consultarServidor(base, chave);
  const naoSalvo = base !== apiBaseUrl || chave !== apiKey;
  const mensagens = {
    'ok': `✓ TUDO CERTO! SERVIDOR ${textoVersaoServidor(r.versao)}${naoSalvo ? ' (APERTE SALVAR)' : ''}`,
    'sem-link': '✗ COLE O LINK DO SERVIDOR PRIMEIRO',
    'chave': '✗ O LINK ESTÁ CERTO, MAS A CHAVE ESTÁ ERRADA',
    'estranho': '✗ ESSE LINK NÃO É DE UM SERVIDOR POBREFY',
    'erro': `✗ O SERVIDOR RESPONDEU COM ERRO ${r.status}`,
    'sem-internet': '✗ O CELULAR ESTÁ SEM INTERNET',
    'sem-resposta': '✗ SERVIDOR NÃO RESPONDEU. CONFIRA O LINK OU SE O PC ESTÁ LIGADO'
  };
  saida.textContent = mensagens[r.estado] || '✗ ERRO DESCONHECIDO';
  saida.classList.add(r.estado === 'ok' ? 'ok' : 'erro');
  if (r.estado === 'ok' && !naoSalvo) {
    document.getElementById('infoVersao').textContent = `APP v${APP_VERSAO} · SERVIDOR: ${textoVersaoServidor(r.versao)}`;
  }
}

/* Mede (uma por vez) as músicas offline salvas antes da 3.04, que não tinham o tamanho anotado */
let medindoOffline = false;
async function medirFaixasSemTamanho() {
  if (medindoOffline) return;
  medindoOffline = true;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    for (const m of biblioteca.offline) {
      if (m.tamanho) continue;
      const resp = await cache.match(offlineCacheKey(m.id));
      if (resp) m.tamanho = (await resp.blob()).size;
    }
    localStorage.setItem(STORAGE_LIBRARY, JSON.stringify(biblioteca));
  } catch (e) {} finally {
    medindoOffline = false;
  }
}

async function atualizarInfoEspaco() {
  const info = document.getElementById('infoEspaco');
  if (!info) return;
  if (biblioteca.offline.some((m) => !m.tamanho)) await medirFaixasSemTamanho();
  const n = biblioteca.offline.length;
  const soma = biblioteca.offline.reduce((t, m) => t + (m.tamanho || 0), 0);
  let texto = `OFFLINE: ${n} ${n === 1 ? 'MÚSICA' : 'MÚSICAS'}${n ? ' · ' + formatarBytes(soma) : ''}`;
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      if (est && est.usage) texto += ` · APP TODO: ${formatarBytes(est.usage)}`;
    }
  } catch (e) {}
  info.textContent = texto;
}

async function apagarTodasOffline() {
  const n = biblioteca.offline.length;
  if (n === 0) {
    statusNote.textContent = '> NENHUMA MÚSICA OFFLINE PARA APAGAR';
    return;
  }
  if (baixandoIds.size > 0) {
    statusNote.textContent = '> ESPERE OS DOWNLOADS TERMINAREM';
    return;
  }
  const msg = `Apagar ${n === 1 ? 'a música salva' : 'as ' + n + ' músicas salvas'} offline?\n\n`
    + 'Elas continuam nas playlists e favoritos, mas vão precisar de internet para tocar.';
  if (!confirm(msg)) return;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const chaves = await cache.keys();
    await Promise.all(chaves.map((k) => cache.delete(k)));
  } catch (e) {}
  biblioteca.offline = [];
  salvarBiblioteca();
  atualizarInfoEspaco();
  statusNote.textContent = '> MÚSICAS OFFLINE APAGADAS';
}


carregarBiblioteca();
carregarVolumeSalvo();
atualizarBotoesAtuais();
carregarUltimaMusica();
renderizarAbas();
renderizarLista();
verificarConfiguracaoInicialApi();
conferirFaixasOffline();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
