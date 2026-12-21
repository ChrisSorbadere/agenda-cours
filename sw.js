const CACHE="agenda-cours-v28";
const FILES=["./","index.html","contenus.js","seances.json","xlsx.full.min.js","manifest.webmanifest","favicon.png","icon-maskable-512.png","icon-192.png","icon-512.png","calendrier-2026-2027.png","calendrier-2026-2027.pdf"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("agenda-cours-")&&n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return; /* Google Agenda : jamais mis en cache ici */
  if(u.origin===location.origin&&u.pathname.endsWith("/version.json"))return; /* numéro de version : réseau seul */
  const req=u.origin===location.origin?(e.request.mode==="navigate"?new Request(e.request.url,{cache:"no-cache",credentials:"same-origin"}):new Request(e.request,{cache:"no-cache"})):e.request; /* toujours vérifier auprès de GitHub : pas de version vieille de 10 min */
  const net=fetch(req).then(async r=>{
    if(r.ok||r.type==="opaque"){const cp=r.clone();const c=await caches.open(CACHE);await c.put(e.request,cp)} /* jamais une page d’erreur dans le cache */
    return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{
    const enCache=()=>caches.match(e.request);
    const delai=new Promise(ok=>setTimeout(async()=>{const c=await enCache();if(c)ok(c)},4000)); /* réseau trop lent : version enregistrée après 4 s */
    const reseau=net.then(async r=>r.ok||r.type==="opaque"?r:(await enCache())||r,async()=>(await enCache())||Response.error());
    return Promise.race([reseau,delai])})());
});
