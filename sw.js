// Guarda o jogo no aparelho para abrir sem internet. Versão muda a cada atualização do jogo.
const CACHE='lanternas-d5e55a42';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "fonts/fonts.css", "fonts/nunito-0.woff2", "fonts/nunito-1.woff2", "fonts/pixelify-2.woff2", "fonts/pixelify-3.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lanternas-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('/firebase-config.js')){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(r))));return;}
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(async res=>{if(res.ok&&res.headers.get('content-type')?.includes('text/html')){const cp=res.clone();await caches.open(CACHE).then(c=>c.put('index.html',cp)).catch(()=>{});}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('index.html'))));return;}
  e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(m=>m||fetch(r)));});
