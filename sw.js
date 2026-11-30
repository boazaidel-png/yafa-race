// open instantly from cache, refresh in the background
const C='yafa-v6',SHELL=['./','index.html','config.js','manifest.webmanifest','icon-192.png'];
const LIBS=/^https:\/\/(www\.gstatic\.com\/firebasejs|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(LIBS.test(e.request.url)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));return}
  if(u.origin!==location.origin)return;
  const net=fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n});
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{if(r){e.waitUntil(net.catch(()=>{}));return r}return net.catch(()=>caches.match('index.html'))}));
});
