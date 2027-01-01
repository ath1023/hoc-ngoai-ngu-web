// Lưu sẵn app để mở được khi không có mạng. Có mạng thì luôn lấy bản mới nhất trước.
const C="tieng-trung-1",LIST=["./", "audio.js", "bank.js", "cach.js", "cung-data.js", "cung.js", "data.js", "examples.js", "frames.js", "grammar.js", "gt.js", "hanzi-writer.js", "hsk3.js", "hsk4.js", "icon.svg", "index.html", "tieng.json", "tien-do.html", "icon.png", "sao-luu.js", "listen.js", "listen1.json", "listen2.json", "listen3.json", "luyen.js", "manifest.json", "more.js", "native.js", "nghia.js", "noi.js", "phrases.js", "pinyin-table.js", "pinyin.js", "practice.js", "read.json", "reading.js", "say.js", "sp.js", "speak.js", "strokes-license.txt", "strokes.json", "strokes3.json", "strokes4.json", "strokes5.json", "syn.js", "tone-net.json", "tone.js", "ui.css", "ui.js", "videos.js", "work.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(LIST.map(f=>c.add(new Request(f,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.host);
 if(q.method!=='GET'||q.headers.has('range')||!(font||u.origin===location.origin)||u.pathname.endsWith('.mp3')&&u.search)return;
 e.respondWith(caches.open(C).then(async c=>{if(font){const h=await c.match(q);if(h)return h}
  if(u.pathname.endsWith('.mp3')){const h=await caches.match(q,{cacheName:'tieng-trung-tieng',ignoreSearch:true});if(h)return h}
  try{const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}catch(x){const h=await c.match(q,{ignoreSearch:true});if(h)return h;throw x}}))});
