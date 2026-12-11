// Offline support: show the cached copy right away, fetch a fresh one in the background.
const CACHE = 'lazaret-v10';
const FILES = ['./', 'index.html', 'Lazaret_sheet.html', 'Lazaret_lines.html', 'spells.html', 'combos.html', 'rules.html',
  'app/app.css', 'app/nav.js', 'app/page.js', 'app/marked.min.js', 'app/spells.js', 'app/playbook.js',
  'art/lazaret_token.png', 'app/icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
