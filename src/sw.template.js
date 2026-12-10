/* Netter — service worker : l'appli marche hors ligne et se met à jour toute seule.
   Généré par build.mjs (la version change à chaque build). */
const VERSION = '__VERSION__';
const SHELL = 'netter-shell-' + VERSION;
const IMG = 'netter-images-v1';
const FONTS = 'netter-fonts-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'app/icon-192.png', 'app/icon-512.png', 'app/icon-maskable-192.png', 'app/icon-maskable-512.png', 'app/apple-touch-icon.png', 'app/favicon-64.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('netter-shell-') && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // La page : le réseau d'abord (pour avoir la dernière version), le cache si hors ligne
  if (req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) {
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(SHELL).then((ca) => ca.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  // Images médicales (Wikimedia Commons) : gardées après la première vue, pour le hors-ligne
  if (/(^|\.)wikimedia\.org$/.test(url.hostname)) {
    e.respondWith(caches.open(IMG).then((c) => c.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  // Polices
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((r) => { c.put(req, r.clone()); return r; }))));
    return;
  }
  // Le reste de l'appli : cache d'abord
  if (url.origin === location.origin) e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
