/* Chỉ có ở bản web: nhắc sao lưu tiến độ, và tải hết tiếng về máy (app có tieng.json).
   xuat-ban.py điền phần trong {{…}} rồi chép vào từng app thành sao-luu.js. */
const SL=(()=>{
 const K=["noi-tieng-anh", "noi-tieng-anh-fav", "noi-tieng-anh-own"],TEP='tieng-anh',MK=K[0]+'-sao-luu',NGAY=864e5,EN=document.documentElement.lang==='en';
 const T=EN?{lanDau:'Your progress isn’t backed up yet',lau:n=>`Last backup: ${n} days ago`,vi:'Clear this browser or lose the phone, and your progress is gone. A small file keeps it safe.',luu:'Save a backup file',sau:'Later',xong:'Backup saved. Keep the file somewhere safe, like Files or your email.',trong:'Nothing to back up yet.',chua:'No backup yet.',moc:d=>`Last backup: ${d}.`,ng:'en-US'}
  :{lanDau:'Bạn chưa sao lưu tiến độ',lau:n=>`Lần sao lưu gần nhất cách đây ${n} ngày`,vi:'Xoá dữ liệu trình duyệt hoặc mất máy là mất tiến độ. Lưu một file nhỏ để giữ lại.',luu:'Lưu file tiến độ',sau:'Để sau',xong:'Đã lưu file tiến độ. Hãy cất ở nơi dễ tìm, như mục Tệp hoặc email.',trong:'Chưa có tiến độ nào để lưu.',chua:'Chưa sao lưu lần nào.',moc:d=>`Lần sao lưu gần nhất: ${d}.`,ng:'vi-VN'};
 const doc=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},moc=()=>doc(MK)||{},ghi=o=>{try{localStorage.setItem(MK,JSON.stringify({...moc(),...o}))}catch{}};
 const $=s=>document.querySelector(s);let tt;
 const bao=m=>{const e=$('#toast');if(!e)return;e.textContent=m;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,7000)};

 /* ---------- Sao lưu ---------- */
 /* Nhắc khi đã học xong ít nhất một bài mà chưa sao lưu lần nào, hoặc đã học thêm sau lần sao lưu cách đây 7 ngày. "Để sau" hoãn 2 ngày */
 const can=(now=Date.now())=>{const s=doc(K[0]),m=moc();if(!Object.keys(s?.done||{}).length||now<(m.hoan||0))return false;return!m.t||s.ts>m.t&&now-m.t>=7*NGAY};
 const taiVe=f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
 /* Trả về 'xong', 'huy' hoặc 'trong'. iPhone mở bảng Chia sẻ (app ở màn hình chính không tải file được chắc chắn), máy khác tải về */
 async function luu(){const o={};for(const k of K){const v=doc(k);if(v)o[k]=v}if(!o[K[0]])return'trong';
  const n=new Date,f=new File([JSON.stringify(o)],`tien-do-${TEP}-${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}.json`,{type:'application/json'}),luc=Date.now();
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return'huy';taiVe(f)}else taiVe(f);
  ghi({t:luc,hoan:0});return'xong'}
 async function nut(){const r=await luu();if(r!=='huy')bao(T[r]);$('#sl-nhac')?.remove();ve()}
 const sau=()=>{ghi({hoan:Date.now()+2*NGAY});$('#sl-nhac')?.remove()};
 const daNhan=()=>ghi({t:Date.now(),hoan:0});
 const chuMoc=()=>{const t=moc().t;return t?T.moc(new Date(t).toLocaleDateString(T.ng,{day:'numeric',month:'long',year:'numeric'})):T.chua};
 function nhac(){const o=$('main>.hero+.in'),dau=$('nav button')?.getAttribute('aria-current')==='page';if(!o||!dau||$('#sl-nhac')||!can())return;
  const m=moc().t,e=document.createElement('div');e.id='sl-nhac';e.className='tip';e.setAttribute('role','region');e.setAttribute('aria-label',T.luu);
  e.innerHTML=`<b>${m?T.lau(Math.floor((Date.now()-m)/NGAY)):T.lanDau}</b><p class="dim" style="margin:0">${T.vi}</p><button class="btn" onclick="SL.nut()">${T.luu}</button><button class="dim sm" style="min-height:44px" onclick="SL.sau()">${T.sau}</button>`;o.prepend(e)}

 /* ---------- Tải hết tiếng ---------- */
 /* Tiếng nằm trong kho riêng KHO, khoá là đường dẫn kèm mã nội dung. sw.js tìm ở đây trước rồi mới ra mạng */
 const KHO=TEP+'-tieng';let DS=null,co=new Set,J=null,loi='';
 const url=k=>`audio/${k}.mp3?h=${DS[k][1]}`,thieu=()=>Object.keys(DS).filter(k=>!co.has(k)),mb=l=>Math.max(1,Math.round(l.reduce((a,k)=>a+DS[k][0],0)/1e6));
 /* Mở app: đọc danh sách, bỏ gói cũ đã được thay (giữ lại là cắt sai câu) */
 const san=(async()=>{if(TEP!=='tieng-trung'||!window.caches||!navigator.serviceWorker)return;try{const r=await fetch('tieng.json');if(!r.ok)return;const d=await r.json(),c=await caches.open(KHO),s=new Set;
   for(const q of await c.keys()){const u=new URL(q.url),k=u.pathname.split('/').pop().replace(/\.mp3$/,'');if(d[k]&&u.search==='?h='+d[k][1])s.add(k);else await c.delete(q)}DS=d;co=s;ve()}catch{}})();
 async function tai(){if(J){J.dung=1;return}await san;if(!DS)return;const l=thieu();if(!l.length)return;const j=J={xong:0,cua:l.length,dung:0,hong:0,day:0};loi='';giu();ve();
  try{const e=await navigator.storage?.estimate?.();if(e?.quota&&e.quota-e.usage<l.reduce((a,k)=>a+DS[k][0],0)*1.05)j.day=1}catch{}
  const c=await caches.open(KHO),cu=await caches.open(TEP+'-1');
  const chay=async()=>{for(;;){if(j.dung||j.day||j.hong>4)return;const k=l.shift();if(!k)return;
   try{const r=await fetch(url(k),{cache:'no-store'});if(!r.ok)throw Error(r.status);const b=await r.blob();if(b.size!==DS[k][0])throw Error('size');
    await c.put(url(k),new Response(b,{headers:{'Content-Type':'audio/mpeg','Content-Length':b.size}}));co.add(k);j.xong++;j.hong=0;await cu.delete(`audio/${k}.mp3`,{ignoreSearch:true})}
   catch(e){if(e.name==='QuotaExceededError'){j.day=1;return}j.hong++;l.push(k);await new Promise(r=>setTimeout(r,900))}ve()}};
  await Promise.all([chay(),chay(),chay(),chay()]);J=null;
  loi=j.day?'Máy không đủ chỗ trống. Hãy dọn bớt rồi bấm tải tiếp.':j.dung?'Đã dừng. Phần đã tải vẫn còn, bấm để tải tiếp.':thieu().length?'Mạng bị ngắt. Phần đã tải vẫn còn, bấm để tải tiếp.':'';ve();bao(loi||'Đã tải hết tiếng. Từ giờ học được cả khi mất mạng.')}

 /* ---------- Gắn vào trang mỗi lần app vẽ lại ---------- */
 function ve(){nhac();const m=$('#sl-moc');if(m&&m.textContent!==chuMoc())m.textContent=chuMoc();
  const o=$('#sl-tieng');if(!o)return;if(!DS){o.hidden=true;return}o.hidden=false;
  if(!o.firstChild)o.innerHTML='<b>Học khi mất mạng</b><p class="dim sm" id="sl-tt" style="margin:0"></p><button class="btn g" onclick="SL.tai()"></button>';
  const l=thieu(),b=o.querySelector('button'),n=Object.keys(DS).length;b.hidden=!l.length;
  b.textContent=J?`Đang tải ${Math.floor(J.xong/J.cua*100)}%, bấm để dừng`:co.size?`Tải tiếp, còn ${mb(l)} MB`:`Tải hết tiếng, ${mb(l)} MB`;
  $('#sl-tt').textContent=J?'Cứ học tiếp trong lúc tải, nhưng đừng đóng app.':!l.length?`Đã tải đủ ${n} gói tiếng. Bạn học được cả khi mất mạng.`:loi||'Tải một lần khi có Wi-Fi. Sau đó mọi bài đều có tiếng dù mất mạng.'}
 /* Xin trình duyệt đừng tự dọn dữ liệu của app. Firefox hiện hộp hỏi, nên ở đó chỉ xin khi người dùng bấm tải */
 const giu=()=>navigator.storage?.persist?.().catch(()=>{});
 addEventListener('DOMContentLoaded',()=>{if(Object.keys(doc(K[0])?.done||{}).length&&!/firefox/i.test(navigator.userAgent))giu();
  const ob=new MutationObserver(ve);for(const s of['main','#over'])if($(s))ob.observe($(s),{childList:true});ve()});
 return{luu,nut,sau,daNhan,chuMoc,tai,can}})();
