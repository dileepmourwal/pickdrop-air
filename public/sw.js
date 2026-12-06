// Pick & Drop: lets the app open again without internet at the venue.
// Online it always loads the newest version first (network first); offline it uses the last copy.
const CACHE='pickdrop-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/manifest.webmanifest','/icon-192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const mine=u.origin===location.origin,sdk=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'),fonts=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine&&!sdk&&!fonts)return;   // database and sign-in traffic is never touched
  e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r.mode==='navigate'?'/':r,cp)).catch(()=>{})}return res})
    .catch(()=>caches.match(r.mode==='navigate'?'/':r).then(x=>x||caches.match('/'))))});
