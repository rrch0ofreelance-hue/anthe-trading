/* Air: keeps the last opened copy, so the installed app also starts without internet.
   The network always goes first: a new version of the site is shown at once. Other sites (prices, news) are never touched. */
const CACHE = 'air-1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const key = r.mode === 'navigate' ? new Request(self.registration.scope) : r;
  e.respondWith(fetch(r).then(a => { if (a.ok && a.type === 'basic') { const c = a.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return a; })
    .catch(() => caches.match(key).then(a => a || Response.error())));
});