// Guarda só a casca da página. Os dados da loja ficam no cache por hash.
const N = 'casca-cliente-c42f08fa8f', A = ['./', 'cliente.js', 'cliente.css', 'logo.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(N).then((c) => c.addAll(A))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('casca-cliente-') && x !== N).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(N).then((x) => x.put(e.request.mode === 'navigate' ? './' : e.request, c)); } return r; }).catch(() => caches.match(e.request.mode === 'navigate' ? './' : e.request))); });
