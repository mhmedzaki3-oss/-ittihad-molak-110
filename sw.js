const C="ao110-v1",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);
/* لا نعترض طلبات Google (Drive وتسجيل الدخول) ولا نخزن بياناتها: ملفات الموقع ومكتبات cdnjs فقط */
if(u.origin!==location.origin&&u.hostname!=="cdnjs.cloudflare.com")return;
const fallback=()=>caches.match(q).then(m=>m||(q.mode==="navigate"?caches.match("index.html"):undefined));
e.respondWith(fetch(q).then(r=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(C).then(x=>x.put(q,c));return r}
/* الخادم رد بخطأ (404 أو 5xx، مثلاً المستودع اتمسح): نستخدم النسخة المخزنة إن وُجدت */
return fallback().then(m=>m||r)}).catch(()=>fallback().then(m=>m||Response.error())))});
