// Vantor offline cache — bump VERSION when the app changes
const VERSION = 'vantor-v4';
const FILES = [
  "./",
  "apple-touch-icon.png",
  "fonts/doto-latin-700-normal.woff2",
  "fonts/doto-latin-900-normal.woff2",
  "fonts/manrope-latin-400-normal.woff2",
  "fonts/manrope-latin-500-normal.woff2",
  "fonts/manrope-latin-600-normal.woff2",
  "fonts/manrope-latin-700-normal.woff2",
  "fonts/manrope-latin-800-normal.woff2",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "manifest.webmanifest",
  "privacy.html",
  "vendor/app.js",
  "vendor/capacitor.js",
  "vendor/preferences.js",
  "vendor/splash-screen.js",
  "vendor/status-bar.js",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});
