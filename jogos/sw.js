// Guarda a apostila de jogos no aparelho para funcionar sem internet.
const VERSAO = 'jogos-v1';
const EXTERNO = 'jogos-externo-v1'; // fontes: arquivos que nunca mudam
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'app.js', 'conteudo.json', 'manifest.json',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'lib/three.module.min.js', 'lib/addons/controls/OrbitControls.js', 'lib/addons/loaders/GLTFLoader.js',
  'lib/addons/utils/BufferGeometryUtils.js', 'lib/addons/utils/SkeletonUtils.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('jogos-') && k !== VERSAO && k !== EXTERNO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function comLimite(promessa, ms) {
  return new Promise((ok, falha) => { const t = setTimeout(() => falha(new Error('demorou')), ms); promessa.then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); falha(err); }); });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Python e fontes: usa a cópia guardada; se não tiver, baixa e guarda.
  if (url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com') {
    e.respondWith(caches.open(EXTERNO).then(async c => {
      const guardado = await c.match(req.url);
      if (guardado) return guardado;
      const r = await fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' }));
      if (r.ok) c.put(req.url, r.clone());
      return r;
    }).catch(() => fetch(req)));
    return;
  }

  // Arquivos da apostila: tenta a rede (pega atualizações); sem internet, usa a cópia.
  if (url.origin === location.origin && url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) {
    e.respondWith(comLimite(fetch(req), 5000).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); }
      return r;
    }).catch(async () => (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
  }
});
