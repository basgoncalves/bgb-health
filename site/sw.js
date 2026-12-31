/* RGB Health offline. Made by build.py: V changes whenever a file changes.
   Pages come from the network when there is one, and from this copy when there is not. */
const V="rgb-app-4e11d0bb1a",CAM="rgb-cam-v1",FONTS="rgb-fonts-v1",LIST=["index.html", "../rgb-icon.svg?v=9ed114d4", "../rgb-192.png?v=1a403a0d", "manifest.webmanifest?v=b30cc1a7", "v2.css?v=46993f0c", "i18n.js?v=15df9c45", "install.js?v=e5c3a45c", "suggest.js?v=7a5eec63", "../rgb-logo.svg?v=fcaefea8", "text.js?v=7c2a9dcb", "home.js?v=429a3867", "track.js?v=9b14222b", "check.html", "check.js?v=abbd451c", "team.html", "book.html", "book.js?v=d46887ef", "pricing.html", "pros.html", "pros.js?v=aa9ee3df", "basilio.html", "gwen.html", "rui.html", "squat.js?v=60f65a71", "squat.js?v=60f65a71", "jspdf.umd.min.js", "../rgb-512.png?v=88c0362c", "../rgb-512-maskable.png?v=8c53f77e"],FONT="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..115,400..800&display=swap";
const ROOT=self.registration.scope,B=new URL("../../bioscout-web/assets/",ROOT).href;
// the camera check's files: about 20 MB, kept after the first camera check or video, or ahead of time when the app asks
const HEAVY=["vendor/vision_bundle.mjs","vendor/wasm/vision_wasm_internal.js","vendor/wasm/vision_wasm_internal.wasm","pose_landmarker_full.task"].map(p=>B+p);
const full=u=>new URL(u,ROOT).href;
async function fill(){const c=await caches.open(V);await Promise.all(LIST.map(async u=>{if(await c.match(full(u)))return;const r=await fetch(full(u),{cache:"reload"});if(!r.ok)throw new Error(u+" "+r.status);await c.put(full(u),r)}))}
// Google's font files; without them the page still works in the phone's own font
async function fonts(){try{const c=await caches.open(FONTS);if(await c.match(FONT))return;const r=await fetch(FONT);if(!r.ok)return;const t=await r.clone().text(),l=[...new Set(t.match(/https:\/\/fonts\.gstatic\.com[^)"']+/g)||[])];
 await Promise.all(l.map(async u=>{const f=await fetch(u);if(f.ok)await c.put(u,f)}));await c.put(FONT,r)}catch{}}
async function cam(){const c=await caches.open(CAM);for(const u of HEAVY)if(!await c.match(u)){const r=await fetch(u);if(r.ok)await c.put(u,r)}}
self.addEventListener("install",e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
// only this app's own copies: BioScout and Perry are on the same address
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("rgb-")&&![V,CAM,FONTS].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="keep")e.waitUntil(Promise.all([fill().catch(()=>{}),fonts()]));if(e.data==="camera")e.waitUntil(cam().catch(()=>{}))});
async function page(req){const c=await caches.open(V),u=new URL(req.url),k=u.origin+u.pathname+(u.pathname.endsWith("/")?"index.html":""),kept=await c.match(k);
 const net=fetch(req,{cache:"no-cache"});if(!kept)return net.catch(()=>c.match(full("index.html")));
 net.catch(()=>{});try{const r=await Promise.race([net,new Promise((_,n)=>setTimeout(n,3500))]);return r.status<500?r:kept}catch{return kept}}   // a very slow connection counts as none
async function first(req,name){const c=await caches.open(name),h=await c.match(req.url);if(h)return h;const r=await fetch(req);if(r.ok&&name!==V)c.put(req.url,r.clone());return r}
self.addEventListener("fetch",e=>{const r=e.request,u=r.url;if(r.method!=="GET")return;
 if(HEAVY.includes(u))return e.respondWith(first(r,CAM));
 if(u===FONT||u.startsWith("https://fonts.gstatic.com/"))return e.respondWith(caches.open(FONTS).then(c=>c.match(u)).then(h=>h||fetch(r)));
 if(u.startsWith(ROOT+"old/"))return;
 if(r.mode==="navigate")return u.startsWith(ROOT)&&e.respondWith(page(r));
 if(LIST.some(x=>full(x)===u))e.respondWith(first(r,V))});
