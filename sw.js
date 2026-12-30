// Works offline: the page is fetched fresh when there is signal, the big tracker files come from the cache.
const C='iron-4',F=['./','index.html','manifest.webmanifest','icon-plate-180.png','fonts/archivo.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('iron-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const save=r=>{if(r.ok&&!u.search){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r};
 e.respondWith(/\/(pose|body|ocr|fonts)\//.test(u.pathname)?caches.match(e.request).then(h=>h||fetch(e.request).then(save)):fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-store'}):e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))))});
