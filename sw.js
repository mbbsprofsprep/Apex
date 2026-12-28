// Static shell only; authenticated Firebase data and external requests are never intercepted.
const SHELL="apex-shell-v2";
const ASSETS=["./index.html","./manifest.webmanifest","./apex-icon.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(ASSETS))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("apex-shell-")&&key!==SHELL).map(key=>caches.delete(key))))));
self.addEventListener("fetch",event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=="GET"||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  if(event.request.mode==="navigate"){event.respondWith(fetch(event.request).catch(()=>caches.match("./index.html")));return;}
  if(ASSETS.some(x=>new URL(x,self.registration.scope).href===url.href))event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
