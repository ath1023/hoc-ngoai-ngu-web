/* Học khi không có mạng: lưu các gói tiếng vào máy (IndexedDB), và xuất MP3 + bản đọc để mở trong ứng dụng Tệp */
const okept=new Map;/* gói đã lưu: tên gói -> 1, hoặc chính dữ liệu khi trình duyệt không cho lưu lâu dài */
const osig=k=>k+'|'+h36(AIDX[k]||JSON.stringify(LTM[k])),osz={};
for(const k in AIDX){const a=AIDX[k].split(' ');let n=0;for(let i=1;i<a.length;i+=2)n+=+a[i];osz[k]=n}
for(const k in LTM)osz[k]=LTM[k].s*(k[0]==='F'?5e3:4e3);
let odb=null;
const oreq=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}),ost=m=>odb.transaction('p',m).objectStore('p');
const oready=(async()=>{try{const q=indexedDB.open('noi-tieng-anh-sound',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');odb=await oreq(q);
 for(const x of await oreq(ost('readonly').getAllKeys())){const k=String(x).split('|')[0];if(osz[k]&&osig(k)===x)okept.set(k,1);else ost('readwrite').delete(x)}}catch{odb=null}})();
const oget=async k=>{const v=okept.get(k);if(v!==1)return v;const b=await oreq(ost('readonly').get(osig(k)));if(!b)throw Error('gone');return b};
const oput=async(k,b)=>{if(odb)try{await oreq(ost('readwrite').put(b,osig(k)));okept.set(k,1);return}catch{}okept.set(k,b)};
const odel=async k=>{okept.delete(k);if(odb)try{await oreq(ost('readwrite').delete(osig(k)))}catch{}};

/* Mỗi nhóm bài cần những gói tiếng nào: dò mọi câu trong dữ liệu của nhóm */
const opk=(o,s=new Set)=>{if(typeof o==='string'){const t=bare(o);for(const p of['','us:','1:','2:','3:','4:','5:','6:','f:']){const k=AT.get(h36(p+t));if(k)s.add(k)}}else if(o&&typeof o==='object')for(const k in o)opk(o[k],s);return s};
const odays=w=>[1,2,3,4,5,6].map(i=>(w-1)*7+i).filter(d=>DAYBY[d]),okey=(o,p)=>Object.keys(o).filter(k=>k[0]===p).map(k=>o[k]);
let OG=null;
const ogroups=()=>{if(OG)return OG;const g=ENW.map((t,i)=>['w'+(i+1),`Week ${i+1}: ${t}`,[...odays(i+1).reduce((s,d)=>{opk([DAYBY[d],CONV['d'+d],SITS['d'+d],FRESH['d'+d]],s);s.add(stPk(i+1));if(LTM['L'+String(d).padStart(2,'0')])s.add('L'+String(d).padStart(2,'0'));return s},new Set)]]);
 g.push(['wo','Work',[...opk([WORK,WAYS,okey(CONV,'c'),okey(FRESH,'c')])]],['ev','Everyday talk',[...opk([EVD,okey(CONV,'h'),okey(FRESH,'h')])]],['fa','Fast speech and long talks',[...opk([FSP,LONG,okey(CONV,'t'),TALK]),...Object.keys(LTM).filter(k=>k[0]==='F')]],['ie','IELTS',[...opk(IEL),...Object.keys(LTM).filter(k=>k.startsWith('IE'))]]);
 const all=new Set(g.flatMap(x=>x[2]));g.push(['ot','Grammar, sounds and patterns',Object.keys(osz).filter(k=>!all.has(k))]);return OG=g};
const omb=l=>{const n=l.reduce((a,k)=>a+osz[k],0)/1e6;return n<10?Math.max(.1,n).toFixed(1):Math.round(n)},oleft=l=>l.filter(k=>!okept.has(k));

/* Tải: 3 gói một lúc, đứt mạng thì giữ phần đã xong để lần sau tải tiếp */
let OJ=null;
async function osave(id){if(OJ)return;const l=oleft(id==='all'?Object.keys(osz):ogroups().find(g=>g[0]===id)[2]),j=OJ={id,n:0,of:l.length,stop:0};let bad=0;navigator.storage?.persist?.().catch(()=>{});offline();
 const run1=async()=>{for(;;){const k=l.shift();if(!k||j.stop||bad>2)return;try{await oput(k,(await load(k,'',9e4))[1]);j.n++}catch{bad++;l.push(k);await new Promise(r=>setTimeout(r,900))}obar()}};
 await Promise.all([run1(),run1(),run1()]);OJ=null;if(view.set===2)offline();if(j.stop)toast('Stopped. The sound already saved is still here.');else if(j.n<j.of)toast(`Saved ${j.n} of ${j.of} files. Check your connection, then tap Save again.`);else toast(odb?'Saved. You can listen without internet now.':'Ready. Keep this page open: your browser can’t store the sound for next time.')}
const obar=()=>{const b=$('#ofp');if(b&&OJ){const p=Math.round(OJ.n/OJ.of*100);b.firstElementChild.style.width=p+'%';b.setAttribute('aria-valuenow',p);const t=$('#oft');if(t)t.textContent=p+'%'}};

/* ---------- MP3 và bản đọc ---------- */
/* Khung mp3 im lặng (MPEG-2, 24 kHz, mono, 32 kb/giây): mỗi khung 24 ms */
const osil=ms=>{const n=Math.round(ms/24),a=new Uint8Array(n*96);for(let i=0;i<n;i++)a.set([255,243,68,196],i*96);return a};
/* Ghép xong thì gắn khung Xing đầu tệp để máy nghe biết đúng thời lượng và tua đúng chỗ */
function ojoin(l){const n=l.reduce((a,x)=>a+x.length,0),b=new Uint8Array(n),at=[];let o=0;for(const x of l){b.set(x,o);o+=x.length}
 const R=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160];for(let i=0;i<n-4;){if(b[i]!==255||(b[i+1]&0xE0)!==0xE0){i++;continue}at.push(i);i+=3*R[b[i+2]>>4]+(b[i+2]>>1&1)||1}
 const h=new Uint8Array(192),v=new DataView(h.buffer);h.set([255,243,132,196]);h.set([88,105,110,103],13);v.setUint32(17,7);v.setUint32(21,at.length);v.setUint32(25,n+192);for(let i=0;i<100;i++)h[29+i]=Math.min(255,Math.floor((at[Math.floor(i/100*at.length)]+192)/(n+192)*256));
 return{b:new Blob([h,b],{type:'audio/mpeg'}),s:at.length*.024}}
const okv=t=>{const k=akey(t);return AT.has(h36(k))?k:null};
/* Nghe rồi nhắc lại: đọc, chừa một khoảng bằng câu đó, đọc lại */
const orep=(t,g=700)=>{const k=okv(t);return k?[k,[k],k,g]:[]};
const oconv=k=>{const d=CONV[k];if(!d)return null;const me=cvMe(d),K=x=>ckey(d,x);return{t:cvT(k),q:[...d.l.flatMap(x=>[K(x),220]),1500,...d.l.flatMap(x=>x[0]===me?[[K(x)],K(x),500]:[K(x),220]),1500],r:d.l.map(x=>[x[0],x[1],x[2]])}};
const oset=id=>{const p=[],n=+id.slice(2),c=k=>{const x=oconv(k);if(x)p.push(x)};
 if(id.startsWith('w:')){for(const d of odays(n)){const D=DAYBY[d];c('d'+d);p.push({t:`${D.t}: words and idioms`,q:[...D.w.concat(D.id).flatMap(w=>[wkey(w[0]),450,...orep(bare(w[4][0][0]))]),1500],r:D.w.concat(D.id).flatMap(w=>[['',w[0],w[3],1],['',bare(w[4][0][0]),w[4][0][1]]])})}return{t:`Week ${n}: ${ENW[n-1]}`,p}}
 const wy=k=>Object.keys(WAYS).filter(x=>x.startsWith(k+'.')&&!WREP.includes(x)).forEach(x=>WAYS[x].forEach(s=>p.push({t:s.t,q:[...(s.b&&okv(s.b[0])?[okv(s.b[0]),2500]:[]),...s.w.flatMap(w=>orep(w[0],500)),1200],r:[...(s.b?[['They say',s.b[0],s.b[1]]]:[]),...s.w.map(w=>['',w[0],w[1]])]})));
 if(id.startsWith('b:')){WORK.days.filter(w=>+w.w===n).forEach(w=>{c('c'+w.d);wy('c'+w.d)});return{t:`Work week ${n}`,p}}
 if(id==='m:0'){WORK.more.forEach((_,i)=>wy('m'+(i+1)));return{t:'Meetings and office talk',p}}
 const g=EVG[n];evOf(g).forEach(([t,i])=>{c('h'+i);p.push({t:t.t,q:[...t.s.flatMap(x=>orep(bare(x[0]),500)),1200],r:t.s.map(x=>['',bare(x[0]),x[1]])})});return{t:g,p}};
const OLIST=()=>[['Daily lessons',ENW.map((t,i)=>['w:'+(i+1),`Week ${i+1}: ${t}`])],['Work',[...uniq(WORK.days.map(w=>+w.w),x=>x).map(w=>['b:'+w,`Work week ${w}`]),['m:0','Meetings and office talk']]],['Everyday talk',EVG.map((g,i)=>['e:'+i,g])]];
async function omp3(id,on){const s=oset(id),q=s.p.flatMap(x=>x.q),l=[];let i=0;for(const x of q){if(!(i++%8))on(i/q.length);if(typeof x==='number'){l.push(osil(x));continue}const a=apos(h36(Array.isArray(x)?x[0]:x));if(!a)continue;if(Array.isArray(x)){l.push(osil(a[2]/4+700));continue}l.push(new Uint8Array(await pack(a[0]),a[1],a[2]))}
 return{t:s.t,...ojoin(l)}}
const osheet=id=>{const s=oset(id);return`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(s.t)}</title><style>:root{color-scheme:light dark}body{font:17px/1.5 -apple-system,system-ui,sans-serif;max-width:720px;margin:0 auto;padding:20px 16px 60px}h1{font-size:28px;line-height:1.15}h2{font-size:20px;margin:32px 0 8px;padding-top:12px;border-top:2px solid #f2cf5b}p{margin:10px 0}small{display:block;font-size:15px;opacity:.72}b.w{font-size:19px}i{font-style:normal;font-weight:700;color:#a06a00}@media(prefers-color-scheme:dark){i{color:#f6d667}}</style></head><body><h1>${esc(s.t)}</h1><p>Read along with the MP3. In conversations, the second time leaves you a gap to say your lines first.</p>${s.p.map(x=>`<h2>${esc(x.t)}</h2>${x.r.map(([a,e,v,w])=>`<p>${a?`<i>${esc(a)}:</i> `:''}${w?`<b class="w">${esc(e)}</b>`:esc(e)}<small>${esc(v)}</small></p>`).join('')}`).join('')}</body></html>`};
const ofn=t=>t.replace(/[^\w ,'-]+/g,' ').replace(/ +/g,' ').trim();
async function ofile(name,data){const d=await use('downloads');if(d)try{await d.save({filename:name,data});toast('Saved. Look in your Files or Downloads.')}catch(e){toast(e?.code==='declined'?'Not saved.':e?.code==='host_unavailable'?'This app can’t save files. Open the page in Safari or Chrome instead.':e?.code==='rate_limited'?'Wait a moment, then tap Save again.':'Couldn’t save the file here. Try opening the page in Safari or Chrome.')}
 else if(window.claude?.use)toast('This view can’t save files. Try opening the page in Safari or Chrome.');else{const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:'text/html'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}}
let OM={};/* mp3 đang làm hoặc đã xong: mã -> {p: phần đã xong} hoặc {b, t, s} */

/* ---------- Màn Learn offline ---------- */
function offline(){const o=$('#over'),y=view.set===2?$('#over .scr')?.scrollTop:0,op=view.set===2?$$('#over details').map(d=>d.open):[];show();view.set=2;const G=ogroups(),all=Object.keys(osz),lf=oleft(all),tw=weekOf(nextD()||1),
 row=([id,t,l])=>{const m=oleft(l),on=OJ?.id===id;return`<div class="ofr"><div><b>${esc(t)}</b><small>${m.length?`${omb(l)} MB${m.length<l.length?`, ${Math.floor((l.length-m.length)/l.length*100)}% saved`:''}`:'Saved'}</small></div>${on?sv('Stop','ofs',{i:'stop'}):m.length?sv('Save','ofg',{i:'dn',at:`data-id="${id}" ${OJ?'disabled':''}`}):`<button class="sv" data-a="ofd" data-id="${id}" aria-label="Remove ${esc(t)} from this device" ${OJ?'disabled':''}>${ic('check')}Remove</button>`}</div>${on?`<div class="ofp" id="ofp" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>`:''}`},
 fr=([id,t])=>{const m=OM[id];return`<div class="ofr"><div><b>${esc(t)}</b>${m?.b?`<small>${Math.round(m.s/60)} min, ${(m.b.size/1e6).toFixed(1)} MB</small>`:''}</div><div class="ofb">${m?.b?sv('Save MP3','ofw',{i:'dn',at:`data-id="${id}"`}):m?`<button class="sv" disabled id="om-${id.replace(':','')}">${Math.round(m.p*100)}%</button>`:sv('MP3','ofm',{i:'dn',at:`data-id="${id}"`})}${sv('Text','oft',{i:'book',at:`data-id="${id}"`})}</div></div>`};
 o.innerHTML=`<div class="top"><button class="xb" data-a="set" aria-label="Back to settings">${ic('back')}</button><h1>Learn offline</h1><span style="min-width:46px"></span></div><div class="scr"><div class="in">
 <section class="grp ofs">${h2('heart','Sound in the app',!lf.length?'All saved':lf.length===all.length?'':`${omb(all.filter(k=>okept.has(k)))} of ${omb(all)} MB`)}
 <p class="dim">${HOSTED?'Save the sound once. After that the whole app opens and plays without internet. Only AI talk and Claude’s corrections need a connection.':'Save the sound while you have internet, then leave the app open. Lessons, reviews and saved sound keep working when the connection drops. To open the app again after closing it, you need internet.'}</p>
 ${lf.length?OJ?.id==='all'?`${btn('Stop','ofs',{g:1,i:'stop'})}<div class="ofp" id="ofp" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>`:btn(`Save everything, ${omb(lf)} MB`,'ofg',{i:'dn',at:'data-id="all"',dis:!!OJ}):''}
 ${G.slice(tw-1,tw).map(row).join('')}<details class="gx"><summary>Choose what to save</summary>${G.filter((_,i)=>i!==tw-1).map(row).join('')}</details></section>
 <section class="grp">${h2('bag','Files for your phone')}<p class="dim">An MP3 to listen to and repeat, plus the text with Vietnamese meanings. Save both to Files, then use them anywhere without internet, even with the screen locked.</p>
 ${OLIST().map(([t,l],i)=>`<details class="gx"><summary>${t}</summary>${l.map(fr).join('')}</details>`).join('')}</section></div></div>`;
 $$('#over details').forEach((d,i)=>{if(op[i])d.open=true});if(y)$('#over .scr').scrollTop=y;obar()}
Object.assign(A,{
 off(){offline()},ofg({id}){osave(id)},ofs(){if(OJ)OJ.stop=1},
 async ofd({id}){const G=ogroups(),g=G.find(x=>x[0]===id),u=new Set(G.filter(x=>x!==g&&!oleft(x[2]).length).flatMap(x=>x[2]));/* gói dùng chung với nhóm khác đã lưu thì giữ lại */for(const k of g[2])if(!u.has(k))await odel(k);offline();toast('Removed from this device.')},
 async ofm({id}){if(Object.values(OM).some(m=>!m.b)){toast('One file at a time. The first one is almost ready.');return}for(const k in OM)delete OM[k];const m=OM[id]={p:0};offline();try{Object.assign(m,await omp3(id,p=>{m.p=p;const e=$('#om-'+id.replace(':',''));if(e)e.textContent=Math.round(p*100)+'%'}));if(view.set===2)offline();toast('The MP3 is ready. Tap Save MP3.')}catch{delete OM[id];if(view.set===2)offline();toast('Couldn’t load the sound. Check your connection and try again.')}},
 async ofw({id}){const m=OM[id];if(m?.b)await ofile(ofn(m.t)+'.mp3',m.b)},
 async oft({id}){await ofile(ofn(oset(id).t)+' text.html',osheet(id))}});
/* Bản cài riêng (không chạy trong Claude): tự lưu cả app để mở được khi không có mạng */
const HOSTED=!window.claude&&!!navigator.serviceWorker&&!!document.querySelector('link[rel=manifest]');
if(HOSTED)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('offline',()=>toast('No internet. Lessons and saved sound still work.'));
