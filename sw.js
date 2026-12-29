/* Raja Futsal: selalu ambil versi terbaru dari internet, pakai salinan saat offline. */
const NAMA = 'raja-futsal-1';
const INTI = ['./', 'firebase-config.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(NAMA).then(c => Promise.all(INTI.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

const simpan = async (req, res) => {
  if (res.ok || res.type === 'opaque') await (await caches.open(NAMA)).put(req, res.clone());
  return res;
};

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (!u.href.startsWith(self.registration.scope)) return;
    const kunci = r.mode === 'navigate' ? './' : r;
    e.respondWith((async () => {
      try {
        const res = await fetch(r.mode === 'navigate' ? r.url : r, { cache: 'no-cache' });
        if (res.ok) e.waitUntil(simpan(kunci, res.clone()));
        return res;
      } catch (x) {
        return (await caches.match(kunci, { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }
  /* pustaka Firebase dan huruf berversi tetap, aman disimpan */
  const tetap = (u.host === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) || u.host === 'fonts.gstatic.com' || u.host === 'fonts.googleapis.com';
  if (tetap) e.respondWith(caches.match(r).then(c => c || fetch(r).then(res => simpan(r, res))));
});
