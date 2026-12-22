// Додаток відкривається одразу зі збереженої копії, також без інтернету. Нова збірка має інший номер версії, тоді копія оновлюється цілком.
// Запити до API йдуть на іншу адресу й сюди не потрапляють.
const V = 'taskdock-68a8487d0605', FILES = ["./","app.js","app.css","manifest.webmanifest","assets/fonts/inter-cyrillic-ext-wght-normal.woff2","assets/fonts/inter-cyrillic-wght-normal.woff2","assets/fonts/inter-latin-wght-normal.woff2","assets/icons/icon32.png","assets/icons/app192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('taskdock-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(V).then(async c => await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }) || fetch(e.request)));
});
