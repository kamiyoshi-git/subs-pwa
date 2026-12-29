// オフラインでも開けるように、アプリのファイルを端末に置いておく。
// 開くときは手元の版をすぐ表示し、裏で新しい版を取りに行く(次に開いたとき反映)。
const CACHE = 'subsc-kanri-v1';
const FILES = ['./', 'manifest.webmanifest', 'libre-franklin.woff2', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const URLS = FILES.map(f => new URL(f, self.registration.scope).href);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(URLS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('subsc-kanri-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const key = e.request.mode === 'navigate' ? URLS[0] : u.origin + u.pathname;
  if (!URLS.includes(key)) return;
  const fresh = fetch(key, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
