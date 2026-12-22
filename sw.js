const C='ski-preview-v22';const A=['./','index.html','manifest.webmanifest','icon.svg','assets/packed-01.js','assets/packed-02.js','assets/packed-03.js','assets/packed-04.js','assets/packed-05.js','assets/packed-06.js','assets/packed-07.js','assets/packed-08.js','assets/packed-09.js','assets/packed-10.js','assets/packed-11.js','assets/packed-12.js','assets/packed-13.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const isPage=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
  if(isPage){
    /* network-first for the page itself so fixes reach phones that
       already opened an older version; cache is only the offline fallback */
    e.respondWith(fetch(e.request).then(n=>{
      const c=n.clone();caches.open(C).then(x=>x.put('index.html',c));return n;
    }).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
    const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n;
  }).catch(()=>caches.match('index.html'))));
});
