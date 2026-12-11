const V='exegesis-v4';
const FILES=['./','index.html','manifest.json','verbs.json','vocab.json','bg.json','text.json',
 'icon-192.png','icon-512.png',
 'fonts/hebrew-400.woff2','fonts/hebrew-600.woff2',
 'fonts/inter-400.woff2','fonts/inter-500.woff2','fonts/inter-600.woff2','fonts/inter-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res;
  })));
});
