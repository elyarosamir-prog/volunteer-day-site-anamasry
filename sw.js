const C='vol-v1',A=['./','index.html','assets/music.mp3','assets/logo.jpg','assets/badge.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
