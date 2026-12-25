// Service worker Tes Critical Thinking — jaringan dulu, cache cadangan saat offline.
// Naikkan CACHE setiap rilis.
const CACHE = 'tes-critical-thinking-v3';
const CORE = ['./', './index.html', './soal.js', './app.js', './manifest.webmanifest', './icon-192.png', './favicon-32.png', './brand/logo-kecil-gelap.svg', './brand/logo-kecil.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Cache Storage dipakai bersama semua aplikasi di origin ini: hapus hanya cache lama milik sendiri
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => /^tes-critical-thinking-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true, cacheName: CACHE })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html', { cacheName: CACHE }) : Response.error())))
  );
});
