const base=self.registration.scope, prefix='music-analyzer-pages:'+base+':',name=prefix+'106.1-1';
const core=['','index.html','analysis.js','icon.png','manifest.webmanifest'],optional=['heads.json','lite.onnx','graph.json','ort.wasm.min.js','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await c.addAll(core.map(x=>new Request(new URL(x,base),{cache:'reload'})));await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(base))return;
 const file=e.request.url.slice(base.length);
 if(!core.includes(file)&&!optional.includes(file))return;
 e.respondWith((async()=>{
 const c=await caches.open(name),cached=await c.match(e.request);if(cached)return cached;
 const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone()).catch(()=>{});return r
 })())
});
self.addEventListener('message',e=>e.waitUntil(caches.open(name).then(c=>c.match(base)).then(r=>e.ports[0]?.postMessage(!!r))));
