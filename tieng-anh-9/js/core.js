/* Lõi: trạng thái học, tiện ích, tiếng, nhận giọng nói. Mọi thứ lưu trong máy, và theo tài khoản nếu mở trên Claude */
const KEY='tieng-anh-9',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* *chữ* thành đánh dấu, _chữ_ thành gạch chân */
const md=s=>esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>'),un=s=>esc(s).replace(/_([^_]+)_/g,'<span class="nun">$1</span>'),tron=s=>String(s).replace(/[*_]/g,'');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const ngay=(d=0)=>{const t=new Date;t.setDate(t.getDate()+d);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
const rnd=n=>Math.floor(Math.random()*n),xao=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},lay=(a,n)=>xao(a).slice(0,n);

/* ---------- Trạng thái ---------- */
const TRONG=()=>({v:1,done:{},half:{},srs:{},bad:{},fav:{},day:{},wr:{},test:{},set:{rate:1,auto:1,vi:1,per:20},t:0,xoa:0});
let S=TRONG();
const gop=o=>{const t=TRONG();if(!o||typeof o!=='object')return t;for(const k in t)if(o[k]!==undefined&&typeof o[k]===typeof t[k])t[k]=k==='set'?{...t.set,...o.set}:o[k];return t};
try{S=gop(JSON.parse(localStorage.getItem(KEY)))}catch{}
let luuT;const luu=()=>{S.t=Date.now();clearTimeout(luuT);luuT=setTimeout(luuNgay,250)};
function luuNgay(){clearTimeout(luuT);try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}typeof dongBo==='function'&&dongBo()}
addEventListener('pagehide',luuNgay);addEventListener('visibilitychange',()=>{if(document.hidden){luuNgay();im()}});
/* Gộp hai bản tiến độ (hai máy): giữ bản học nhiều hơn ở từng mục, không làm mất gì */
function tron2(a,b){const[m,n]=(a.t||0)>=(b.t||0)?[a,b]:[b,a],r=gop(m);
 for(const k in n.done){const x=r.done[k],y=n.done[k];if(!x||y.s>x.s)r.done[k]=y}
 for(const k in n.srs){const x=r.srs[k],y=n.srs[k];if(!x||(y.l||'')>(x.l||''))r.srs[k]=y}
 for(const k in n.day){const x=r.day[k],y=n.day[k];if(!x||y.q>x.q)r.day[k]=y}
 for(const k of['fav','wr','test'])for(const q in n[k])if(r[k][q]===undefined)r[k][q]=n[k][q];
 for(const k in n.half)if(!r.half[k]&&!r.done[k])r.half[k]=n.half[k];return r}

/* ---------- Ngày học, chuỗi ngày ---------- */
const ghi=ok=>{const d=S.day[ngay()]=S.day[ngay()]||{q:0,r:0};d.q++;if(ok)d.r++;luu()};
const chuoi=()=>{let n=0,i=S.day[ngay()]?0:-1;while(S.day[ngay(i)]){n++;i--}return n};
const sao=()=>Object.values(S.done).reduce((a,x)=>a+(x.s||0),0);

/* ---------- Thẻ ôn cách quãng ---------- */
const CHO=[0,1,3,7,16,35,75,150];
const themThe=k=>{if(!S.srs[k])S.srs[k]={b:1,d:ngay(1),l:ngay()}};
const denHan=()=>Object.keys(S.srs).filter(k=>S.srs[k].d<=ngay()&&REF(k)).sort((a,b)=>S.srs[a].d<S.srs[b].d?-1:1);
const chamThe=(k,g)=>{const c=S.srs[k]||{b:0};c.b=g===0?0:g===1?Math.max(1,c.b):Math.min(CHO.length-1,c.b+1);c.l=ngay();c.d=ngay(g===0?0:g===1?1:CHO[c.b]);S.srs[k]=c;luu()};

/* ---------- Tiếng ---------- */
const au=new Audio,GOI=new Map,URLS=new Map;let luot=0,xongCau=null;au.preload='auto';
const XONG=new Set;
/* Mạng chậm: tải riêng đoạn tiếng của một câu trong lúc cả tệp còn đang tải */
const napCau=async(p,o,n)=>{const c=new AbortController,r=await fetch(`a/${p}.mp3?v=${MATIENG[p]||0}`,{headers:{Range:`bytes=${o}-${o+n-1}`},signal:c.signal});if(r.status!==206){c.abort();throw Error('range')}const b=await r.arrayBuffer();if(b.byteLength!==n)throw Error('size');return b};
const nap=p=>{if(!GOI.has(p))GOI.set(p,fetch(`a/${p}.mp3?v=${MATIENG[p]||0}`).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>{XONG.add(p);return b}).catch(e=>{GOI.delete(p);throw e}));return GOI.get(p)};
const napTruoc=p=>{if(typeof MATIENG!=='undefined'&&MATIENG[p])nap(p).catch(()=>{})};
async function duong(t,v){const k=khoa(t,v);if(URLS.has(k))return URLS.get(k);const x=TIENG[k]||TIENG[khoa(t,0)]||TIENG[khoa(t,1)]||TIENG[khoa(t,2)];if(!x)return'';
 const ca=nap(x[0]).then(b=>b.slice(x[1],x[1]+x[2])),b=XONG.has(x[0])?await ca:await Promise.any([ca,napCau(x[0],x[1],x[2])]),u=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));URLS.set(k,u);return u}
function im(){luot++;try{au.pause()}catch{}try{speechSynthesis.cancel()}catch{}const f=xongCau;xongCau=null;f&&f(false);$$('.pl.on').forEach(x=>x.classList.remove('on'))}
/* Đọc một câu. Trả về true khi đọc hết, false khi bị ngắt */
async function doc(t,v=0,rate=S.set.rate){im();const n=luot;let u='';try{u=await duong(t,v)}catch{}if(n!==luot)return false;
 return new Promise(ok=>{xongCau=ok;const het=()=>{if(n===luot){xongCau=null;ok(true)}};
  if(u){au.onended=het;au.onerror=()=>may(t,v,rate,het);au.src=u;au.playbackRate=au.defaultPlaybackRate=rate;au.preservesPitch=true;au.play().catch(e=>{if(n!==luot)return;e.name==='NotAllowedError'?het():may(t,v,rate,het)})}else may(t,v,rate,het)})}
/* Không có bản thu thì nhờ giọng của máy */
function may(t,v,rate,het){try{const s=speechSynthesis,m=new SpeechSynthesisUtterance(sach(t)),V=s.getVoices().filter(x=>/^en/.test(x.lang));m.lang='en-GB';m.voice=V.find(x=>/en.GB/.test(x.lang)&&(v%2?/male|daniel|george/i:/female|kate|sonia|serena/i).test(x.name))||V.find(x=>/en.GB/.test(x.lang))||V[0]||null;m.rate=.95*rate;m.onend=m.onerror=het;s.speak(m);setTimeout(()=>{if(!s.speaking)het()},1500)}catch{het()}}
async function docHet(L,khi,rate){/* L: [[câu, giọng]] */for(let i=0;i<L.length;i++){khi(i);if(!await doc(L[i][0],L[i][1],rate))return false}khi(-1);return true}

/* ---------- Nghe em nói ---------- */
const NGHE=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
function noi({lang='en-GB',onText,onEnd,onErr}){im();if(rec)return dungNoi();let loi='';try{rec=new NGHE}catch{onErr('no');return}
 rec.lang=lang;rec.interimResults=true;rec.maxAlternatives=3;rec.continuous=false;let cuoi=[];
 rec.onresult=e=>{let s='';cuoi=[];for(const r of e.results){s+=r[0].transcript+' ';[...r].forEach((a,i)=>cuoi[i]=(cuoi[i]||'')+a.transcript+' ')}onText&&onText(s.trim())};
 rec.onerror=e=>{loi=e.error};rec.onend=()=>{rec=null;if(loi&&!cuoi.length)onErr(loi);else onEnd(cuoi.map(x=>x.trim()).filter(Boolean))};
 try{rec.start()}catch{rec=null;onErr('no')}}
const dungNoi=()=>{try{rec&&rec.stop()}catch{}};
const loiMic=e=>({'not-allowed':'Máy chưa cho app dùng micro. Em bật quyền micro trong trình duyệt, hoặc đọc theo rồi bấm tiếp.','service-not-allowed':'Máy chưa cho app dùng micro. Em đọc theo rồi bấm tiếp nhé.','no-speech':'Chưa nghe thấy gì. Em nói to hơn một chút nhé.','network':'Phần nghe giọng cần có mạng. Em thử lại sau nhé.'}[e]||'Máy này chưa nghe được giọng nói. Em đọc theo rồi bấm tiếp nhé.');

/* ---------- So câu trả lời ---------- */
const SO='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const chuan=s=>String(s).toLowerCase().replace(/(^|[^\d.,:])(1?\d|20)(?![\d.,:]*\d|[a-z%])/g,(_,t,n)=>t+SO[n]).replace(/[’‘`´]/g,"'").replace(/\b(do|does|did|is|are|was|were|has|have|had|would|could|should|must|ca|wo)nt\b/g,"$1n't").replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/\bcan not\b/g,'cannot').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/\b(it|he|she|that|there|what|who|where)'s\b/g,'$1 is').replace(/\blet's\b/g,'let us').replace(/[.,!?;:"“”()…]/g,' ').replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
const cach=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 9;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[n]};
/* 2 đúng, 1 gần đúng (sai chính tả nhẹ), 0 sai. dau: phần đầu câu cho sẵn, em gõ lại cả câu vẫn tính */
function cham(x,A,dau=''){let u=chuan(x);if(!u)return 0;const d=chuan(dau);if(d&&u.startsWith(d+' '))u=u.slice(d.length+1);const L=A.map(chuan);if(L.includes(u))return 2;return L.some(a=>a.length>5&&cach(a,u)<=(a.length>24?2:1)&&!gan(a,u))?1:0}
/* Khác nhau đúng ở đuôi ngữ pháp (s, ed, ing, to…) là sai ngữ pháp, không phải gõ nhầm */
const gan=(a,b)=>{const A=a.split(' '),B=b.split(' ');if(A.length!==B.length)return true;return A.some((w,i)=>{const z=B[i];if(w===z)return false;if(w.length<4||z.length<3)return true;const[s,l]=w.length<z.length?[w,z]:[z,w];return l.startsWith(s)||/^(was|were|has|have|had|does|did)$/.test(w)||(w.slice(0,-1)===z.slice(0,-1))})};
/* Xếp câu: trạng ngữ cuối câu đưa lên đầu, hoặc đổi chỗ hai trạng ngữ cuối, vẫn là câu đúng */
const DAUTN=/^(in|on|at|for|during|before|after|when|while|every|once|twice|three|this|last|next|yesterday|today|tomorrow|now|by)$/;
function xepDuoc(c,a){const u=chuan(c),w=chuan(a).split(' ');if(u===w.join(' '))return true;const V=[...w.keys()].filter(i=>i>1&&DAUTN.test(w[i])),j=(...L)=>L.flat().join(' ');
 for(const i of V){if(u===j(w.slice(i),w.slice(0,i)))return true;for(const k of V)if(k>i&&(u===j(w.slice(0,i),w.slice(k),w.slice(i,k))||u===j(w.slice(k),w.slice(0,k))))return true}return false}
/* So từng từ cho chép chính tả và luyện nói */
function soTu(mau,em){const M=mau.split(/\s+/),a=M.map(w=>chuan(w)),b=chuan(em).split(' ').filter(Boolean),F=[];a.forEach((w,i)=>w.split(' ').forEach(z=>z&&F.push([z,i])));
 const m=F.length,n=b.length,T=Array.from({length:m+1},()=>new Uint16Array(n+1));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)T[i][j]=F[i][0]===b[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
 const sai=new Set;let i=0,j=0,k=0;while(i<m){if(j<n&&F[i][0]===b[j]){i++;j++;k++}else if(j<n&&T[i][j+1]>=T[i+1][j])j++;else sai.add(F[i++][1])}
 return{ok:M.map((_,i)=>!sai.has(i)),ti:m?k/m:0,du:n-k,html:M.map((w,i)=>`<span class="${sai.has(i)?'o':'y'}">${esc(w)}</span>`).join(' ')}}

/* ---------- Mảnh giao diện dùng chung ---------- */
const btn=(t,a,{i='',c='',at='',dis=0}={})=>`<button class="btn ${c}" data-a="${a}" ${at} ${dis?'disabled':''}>${i&&i!=='next'?ic(i):''}<span>${t}</span>${i==='next'?ic(i):''}</button>`;
const loa=(t,v=0,c='')=>`<button class="pl ${c}" data-a="doc" data-t="${esc(tron(t))}" data-v="${v}" aria-label="Nghe: ${esc(tron(t))}">${ic('spk')}</button>`;
const loaCham=(t,v=0,c='lo')=>`<button class="pl ${c}" data-a="doc" data-t="${esc(tron(t))}" data-v="${v}" data-r=".7" aria-label="Nghe chậm">${ic('slow')}</button>`;
const tim=k=>`<button class="hv" data-a="tim" data-k="${esc(k)}" aria-pressed="${!!S.fav[k]}" aria-label="Lưu vào Yêu thích">${ic('heart')}</button>`;
const h2=(k,t,s='')=>`<h2>${stk(k)}<span>${t}${s?`<small>${s}</small>`:''}</span></h2>`;
const grp=(k,t,s,b)=>`<section class="grp">${h2(k,t,s)}${b}</section>`;
const seg=(a,L,on,c='')=>`<div class="seg ${c}" role="group">${L.map(([k,t])=>`<button data-a="${a}" data-k="${k}" aria-pressed="${k===on}">${t}</button>`).join('')}</div>`;
const saos=n=>`<span class="won" role="img" aria-label="${n} trên 3 sao">${[1,2,3].map(i=>ic('star',i<=n?'y':'')).join('')}</span>`;
let toT;const bao=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(toT);toT=setTimeout(()=>e.hidden=true,3600)};
function party(){if(calm()||$('.party'))return;const p=document.createElement('div');p.className='party';p.setAttribute('aria-hidden','true');const R=(a,b)=>a+Math.random()*(b-a),C=['#8ec5f5','#ffd84d','#5aa9e6','#ffb08a','#9fdcb7'];p.innerHTML=Array.from({length:44},(_,i)=>`<i style="--x:${R(-46,46).toFixed(1)}vw;--yy:${R(-62,-18).toFixed(1)}vh;--r:${R(-540,540)|0}deg;--d:${R(0,.25).toFixed(2)}s;--t:${R(2,3.2).toFixed(2)}s;background:${C[i%5]};border-radius:${i%3?'3px':'50%'}"></i>`).join('');document.body.append(p);setTimeout(()=>p.remove(),3800)}
/* Hộp nhỏ từ dưới lên */
let popCu=null;function pop(h,nhan='Hộp thông tin'){dongPop();popCu=document.activeElement;const e=document.createElement('div');e.className='pop';e.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${nhan}" tabindex="-1">${h}</div>`;e.addEventListener('click',x=>{if(x.target===e)dongPop()});document.body.append(e);e.firstChild.focus()}
const dongPop=()=>{const e=$('.pop');if(e){e.remove();try{popCu&&popCu.focus()}catch{}}};
