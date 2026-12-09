// life.intelligence — Service Worker (v2)
const CACHE_NAME='life-intelligence-v2';
const STATIC_ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(STATIC_ASSETS)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE_NAME).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(/firebaseio|firestore|googleapis|identitytoolkit|securetoken|firebaseapp|accounts\.google/.test(u.hostname)) return;
  if(u.hostname.includes('fonts.g')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE_NAME).then(k=>k.put(r,c));return res;})));return;}
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE_NAME).then(k=>k.put(r,c));}return res;}).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))));
});


self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
