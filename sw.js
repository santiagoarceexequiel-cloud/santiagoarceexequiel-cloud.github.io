const C = 'zappy-e5952a22af71';
addEventListener('install', (e) => { skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'icono-192.png', 'autos.json', 'valores.json']))); });
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('zappy-') && k !== C).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).catch(() => caches.match('./', { ignoreSearch: true }))); else if (new URL(e.request.url).pathname.match(/\/(autos|valores)\.json$/)) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); });
