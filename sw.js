const N='carte-v1';
const F=['./','https://cdnjs.cloudflare.com/ajax/libs/jsbarcode/3.11.6/JsBarcode.all.min.js','https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>Promise.all(F.map(u=>
  fetch(u,u.startsWith('http')?{mode:'no-cors'}:{}).then(r=>c.put(u,r)))))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(N).then(async c=>{
    const old=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(old){net.catch(()=>{});return old}
    return net;
  }));
});
