const CACHE='openaa-nav-v-'+ '__CACHE_VERSION__';
const URLS=__PRECACHE_URLS__;
const allowed=new Set(URLS.map(u=>new URL(u,self.location.origin).pathname));
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(URLS.map(u=>new Request(u,{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('openaa-nav-v-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;
 if(req.headers.has('Authorization')||req.headers.has('Range'))return;
 const nav=req.mode==='navigate';if(!allowed.has(u.pathname)){if(nav)event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match('/offline.html'))));return;}if(!nav&&u.search&& !/^\?v=[a-f0-9]+$/.test(u.search))return;
 // Keep query strings out of cache; only public known navigation paths are eligible.
 const key=nav?u.pathname:req;
 event.respondWith((async()=>{const c=await caches.open(CACHE);try{const fresh=await fetch(req);if(!u.search&&fresh.ok&&fresh.type==='basic'&&!fresh.redirected&&!/private|no-store/i.test(fresh.headers.get('Cache-Control')||''))await c.put(key,fresh.clone());if(fresh.ok||fresh.status<500)return fresh;}catch{}return await c.match(key)||await c.match(u.pathname,{ignoreSearch:true})||(nav?await c.match('/offline.html'):null)||Response.error()})());
});
