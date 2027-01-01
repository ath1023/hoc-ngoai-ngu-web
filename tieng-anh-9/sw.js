/* Bản web: mở nhanh và học được khi mất mạng. Tệp bài học lấy mới trước, mất mạng thì lấy bản đã lưu. Tiếng đọc lấy bản đã lưu trước */
const KHO='ta9-1',TIENGK='ta9-tieng';
const GOC=['./','index.html','css/vit.css','css/app.css','icon.svg','manifest.json',...['vit','icons','sach','core','lessons','steps','pages','ai'].map(x=>`js/${x}.js`),...['nen','vl','am','tieng-ml','them','bt','tu-them'].map(x=>`data/${x}.js`),...Array.from({length:12},(_,i)=>`data/u${String(i+1).padStart(2,'0')}.js`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(KHO).then(c=>c.addAll(GOC)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('ta9-')&&k!==KHO&&k!==TIENGK).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.pathname.endsWith('.mp3')){e.respondWith(caches.open(TIENGK).then(async c=>{const h=await c.match(r.url);if(h)return h;const m=await fetch(r.url);if(m.status===200){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(r.url,m.clone())}return m}));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(KHO).then(async c=>await c.match(r.url)||fetch(r).then(m=>{if(m.ok)c.put(r.url,m.clone());return m})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(KHO).then(async c=>{const cu=await c.match(r,{ignoreSearch:true});const moi=fetch(r,{cache:'no-cache'}).then(m=>{if(m.ok)c.put(u.pathname.endsWith('/')?'./':r.url,m.clone());return m});if(!cu)return moi;return Promise.race([moi.catch(()=>cu),new Promise(x=>setTimeout(()=>x(cu),3000))])}))});
