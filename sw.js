// Guarda o jogo no aparelho para funcionar sem internet.
const CACHE = 'trilha-v3';
const FILES = ['./', './index.html', './js/portugol.js', './js/sql.js', './js/conteudo.js', './js/avancado1.js', './js/avancado2.js', './js/aulas_b1.js', './js/aulas_b2.js', './js/aulas_a1.js', './js/aulas_a2.js', './js/aulas_a3.js', './js/app.js', './manifest.json', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // rede primeiro (pega atualizações); se estiver offline, usa o que foi guardado
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
