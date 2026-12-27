const C='kit-egg-8e3bf87086',F=["./", "index.html", "book-1.bin", "book-2.bin", "keys.json", "gate.webp", "goose.webp", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kit-egg-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
