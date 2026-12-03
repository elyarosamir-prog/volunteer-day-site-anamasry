const C='vol-v2',A=['./','index.html','assets/music.mp3','assets/logo.jpg','assets/badge.jpg'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
async function rng(q){const r=await caches.match(q.url);if(!r)return fetch(q);const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')),s=+m[1],e=m[2]?+m[2]:b.byteLength-1;return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${s}-${e}/${b.byteLength}`}})}
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;if(q.headers.has('range'))return e.respondWith(rng(q));e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c)).catch(()=>{})}return r}).catch(()=>caches.match(q)))});
