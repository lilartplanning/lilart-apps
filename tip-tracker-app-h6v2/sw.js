const C='tiptracker-2',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiptracker-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
