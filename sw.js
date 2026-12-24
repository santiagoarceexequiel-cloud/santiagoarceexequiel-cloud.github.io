const C = 'zappy-1b63e166df30';
addEventListener('install', (e) => { skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'icono-192.png']))); });
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('zappy-') && k !== C).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./', { ignoreSearch: true }))); });
