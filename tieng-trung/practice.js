/* Ra đề cho tab Bài tập. Mỗi bài 30 câu: 18 câu nghe âm và thanh, 6 câu nghe hiểu, 6 câu nói.
   Chỉ dùng từ và câu đã có giọng đọc ghi sẵn. Phần hiển thị nằm trong index.html, mục "Bài tập theo bài".
   Các loại câu:
     pq  m=tone|pair|type  một âm tiết (dùng chung với phần Pinyin)
     xq  m=wt  nghe từ, chọn thanh        o = các cách đọc, mỗi cách là mảng khoá âm như ['xie4','xie5']
         m=ws  nghe từ, chọn âm           o như trên, tp = nhóm âm dễ nhầm của từng lựa chọn
         m=st  nghe câu, chọn thanh của từ ở vị trí i
         m=lc  nghe câu, chọn nghĩa       o = câu tiếng Việt
         m=rp  nghe câu, chọn câu đáp     o = {t,vi}
     role  nói đuổi và phản xạ (dùng chung với phần đóng vai)
     sit   nói tự do theo tình huống
   Trong xq, y là vị trí của đáp án đúng trong o. */
const PARTS=[{n:'Âm và thanh',c:18,m:'Nghe chọn thanh, chọn âm, gõ lại âm'},{n:'Nghe hiểu',c:6,m:'Nghe chọn nghĩa, chọn câu đáp'},{n:'Nói',c:6,m:'Nói đuổi, đáp nhanh, nói theo tình huống'}];
function makePractice({AT,SYB,PBY,PSETS,ppairs,qpair,rt,syl1,weak,shuf,byDay,daysOf,LVS,lvi}){
const raw=t=>t.map(x=>x[0]).join(''),han=t=>raw(t).replace(/[^\p{Script=Han}]/gu,''),uniq=a=>[...new Set(a)];
const key=x=>x.b+x.t+(x.r?'r':'');
const pack=(k,m,right,wrong,more)=>{const a=shuf([right,...wrong]);return{k,m,...more,o:a,y:a.indexOf(right)}};

/* ---------- Kho câu và từ của bài ---------- */
const sents=ds=>{const seen=new Set(),o=[],add=(x,src)=>{const h=han(x.t),w=raw(x.t);if(h.length<2||/[→…]/.test(w)||!AT[w]||seen.has(h))return;seen.add(h);o.push({t:x.t,vi:x.vi,h,src})};
 for(const d of ds)for(const l of byDay[d].lines)add(l,0);
 for(const d of ds)for(const w of byDay[d].words)for(const x of EXAMPLES[w]||[])add(x,1);
 for(const d of ds)for(const x of[...GRAMMAR[d]?.e||[],...LIS[d]?.j.e||[],...SAY[d]||[]])add(x,2);
 return o};
// Các bài trước trong cùng cấp, để bù khi bài quá ít từ
const before=d=>{const l=LVS[lvi(d)];return DAYS.filter(x=>x.day>=l.a&&x.day<=Math.max(d,l.a+5)).map(x=>x.day)};
const word=h=>{const w=WORDS[h]||EXTRA[h];if(!w||!AT[h])return null;const s=w.p.split(/[ ’']/).map(syl1);return s.every(x=>SYB[x.b]?.[x.t])?{h,s}:null};
const words=(ds,ss)=>uniq([...shuf(ds.flatMap(d=>byDay[d].words)),...shuf(ss.flatMap(x=>x.t.filter(y=>y[1]).map(y=>y[0]))),...shuf(before(ds.at(-1)).flatMap(d=>byDay[d].words))]).map(word).filter(Boolean);

/* ---------- Thanh và âm ---------- */
// Hai thanh 3 liền nhau thì âm trước đọc thành thanh 2; nx là thanh của âm đứng ngay sau
const surf=(ts,nx=0)=>ts.map((t,i)=>t===3&&(i<ts.length-1?ts[i+1]:nx)===3?2:t);
// Cặp thanh người Việt hay nhầm: 1 với 4, 2 với 3
const CONF={1:4,4:1,2:3,3:2};
const toneOpts=(sy,nx)=>{const ts=sy.map(x=>x.t),full=ts.flatMap((t,i)=>t<5?[i]:[]),put=(a,i,t)=>a.map((x,j)=>j===i?t:x),c=shuf(full).map(i=>put(ts,i,CONF[ts[i]]));
 if(full.length>1){const[i,j]=full;c.push(put(put(ts,i,ts[j]),j,ts[i]),ts.map(t=>CONF[t]||t))}
 c.push(...shuf(full.flatMap(i=>[1,2,3,4].map(t=>put(ts,i,t)))));
 // Hai lựa chọn nghe y như nhau thì chỉ giữ một
 const id=a=>surf(a,nx).join(''),seen=new Set([id(ts)]),o=[];for(const a of c)if(o.length<3&&!seen.has(id(a))){seen.add(id(a));o.push(a)}
 return o.length===3?o.map(a=>sy.map((x,i)=>key({...x,t:a[i]}))):null};
const CF={};for(const s of PSETS)for(const[a,b]of ppairs(s)){(CF[a]??=[]).push([b,s.id]);(CF[b]??=[]).push([a,s.id])}
const soundOpts=sy=>{const o=[],seen=new Set();for(const[i,b,id]of shuf(sy.flatMap((x,i)=>(CF[x.b]||[]).filter(([b])=>x.t>4||rt(b).includes(x.t)).map(([b,id])=>[i,b,id])))){const a=sy.map((x,j)=>key(j===i?{...x,b}:x)),k=a.join(' ');if(o.length<3&&!seen.has(k)){seen.add(k);o.push([a,id])}}return o.length>1?o:null};
const fixed=h=>/[一不]/.test(h); // 一, 不 tự đổi thanh nên không hỏi thanh
const qwt=w=>{if(fixed(w.h)||w.s.length<2||w.s.length>3)return null;const o=toneOpts(w.s,0);return o&&pack('xq','wt',w.s.map(key),o,{say:w.h,h:w.h})};
const qws=w=>{if(w.s.length<2||w.s.length>3)return null;const r=soundOpts(w.s);if(!r)return null;const right=w.s.map(key),q=pack('xq','ws',right,r.map(x=>x[0]),{say:w.h,h:w.h});q.tp=q.o.map(o=>r.find(x=>x[0]===o)?.[1]||'');return q};
// Nghe câu: bỏ từ mà thanh bị đổi vì âm đứng sau, để tai nghe đúng như chữ ghi
const qst=(x,own)=>{const c=x.t.flatMap(([h,p],i)=>{if(!p||fixed(h)||x.t.filter(y=>y[0]===h).length>1)return[];const s=p.split(/[ ’']/).map(syl1);if(s.length>3||!s.every(y=>SYB[y.b])||s.every(y=>y.t>4)||s.length<2&&!own.has(h))return[];
  const n=x.t[i+1],nx=n?.[1]?syl1(n[1].split(' ')[0]).t:0,ts=s.map(y=>y.t);if(surf(ts,nx).join()!==ts.join())return[];const o=toneOpts(s,nx);return o?[{i,s,o,r:own.has(h)?0:1}]:[]}).sort((a,b)=>a.r-b.r)[0];
 return c?pack('xq','st',c.s.map(key),c.o,{say:raw(x.t),t:x.t,vi:x.vi,i:c.i}):null};
const sylls=ws=>uniq(ws.flatMap(w=>w.s).filter(x=>x.t<5&&!x.r&&PBY[x.b]&&rt(x.b).includes(x.t)).map(x=>x.b+x.t));
const take=(n,src,f,id)=>{const o=[],seen=new Set();for(const x of src){if(o.length>=n)break;const i=id(x);if(seen.has(i))continue;const q=f(x);if(q){seen.add(i);o.push(q)}}return o};

function sound(ds,ss){
 const own=new Set(ds.flatMap(d=>byDay[d].words)),ws=words(ds,ss),bad=weak(),ks=sylls(ws),re=shuf(ks.filter(k=>bad.includes(k))).slice(0,3),k1=[...re,...ks.filter(k=>!re.includes(k))],b=k=>k.slice(0,-1),t=k=>+k.slice(-1);
 const tone=take(4,k1.filter(k=>rt(b(k)).length>2),k=>({k:'pq',m:'tone',y:k}),b),used=new Set(tone.map(q=>q.y)),rest=k1.filter(k=>!used.has(k));
 const pair=take(3,rest,k=>{for(const s of shuf(PSETS))if(ppairs(s).some(p=>p.includes(b(k)))){const q=qpair(s,b(k),t(k));if(q)return q}return null},b);for(const q of pair)used.add(q.y);
 const type=take(1,rest.filter(k=>!used.has(k)),k=>({k:'pq',m:'type',y:k}),b);
 const wt=take(4,ws,qwt,w=>w.h),uw=new Set(wt.map(q=>q.h)),wn=take(3,[...ws.filter(w=>!uw.has(w.h)),...ws],qws,w=>w.h);
 const st=take(3,[...shuf(ss.filter(x=>x.src<2&&x.h.length>3)),...ss],x=>qst(x,own),x=>x.h);
 return[...tone,...pair,...wt,...wn,...st,...type]}

/* ---------- Nghe hiểu ---------- */
const flat=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// Hai câu quá giống nhau thì không đặt chung một đề
const alike=(a,b)=>{const x=new Set(a),y=new Set(b),n=[...x].filter(c=>y.has(c)).length;return n/(x.size+y.size-n)};
const near=(a,b)=>a.h.includes(b.h)||b.h.includes(a.h)||alike(a.h,b.h)>=.55||alike(flat(a.vi).split(' '),flat(b.vi).split(' '))>=.5;
const qlc=(x,pool)=>{const o=[];for(const y of[...pool].sort((a,b)=>Math.abs(a.h.length-x.h.length)-Math.abs(b.h.length-x.h.length))){if(o.length>2)break;if(![x,...o].some(z=>near(z,y)))o.push(y)}return o.length>2?pack('xq','lc',x.vi,o.map(y=>y.vi),{say:raw(x.t),t:x.t,vi:x.vi,src:Object.fromEntries([x,...o].map(y=>[y.vi,y.t]))}):null};
// Loại câu hỏi: câu nhiễu lấy từ lời đáp của loại câu hỏi khác nên không thể đáp hợp
const QT=[['tien',/多少钱/],['gio',/几点|什么时候|哪天|几月|星期几|几号|哪年/],['lau',/多长|多久|几个小时|几天|几年|几个月/],['so',/多少|几|多大|多高|多远|多重/],['ai',/谁/],['dau',/哪儿|哪里|怎么走/],['sao',/为什么|怎么了|怎么回事/],['the',/怎么/],['nao',/哪/],['gi',/什么/],['co',/[吗吧]|还是|没有？|不/]];
const qtype=t=>{const q=raw(t).split(/[。！]/).filter(x=>x.endsWith('？')).at(-1);return q?QT.find(x=>x[1].test(q))?.[0]||'co':''};
const LOOSE=/^(好|可以|不|没|是|对|行|谢|当然|嗯|哪里|知道|放心|太|真|那|有|会|能|想|要|请|您|你|别|没问题)/,FUNC=new Set([...'我你他她您它是的了不很在有也都吗呢吧就还这那个一去来要想会能可给对和跟说看做到好太真没请把被从上下里得着过两三几多大小人们啊']);
const cont=t=>new Set([...han(t)].filter(c=>!FUNC.has(c))),share=(a,b)=>[...a].some(c=>b.has(c));
const NUM=/^[零一二三四五六七八九十百]+$/; // bài đếm số: không phải hỏi đáp
const chats=ds=>ds.flatMap(d=>byDay[d].lines.flatMap((l,i,a)=>{const n=a[i+1];return n&&n.who!==l.who&&!(NUM.test(han(l.t))&&NUM.test(han(n.t)))&&AT[raw(l.t)]&&AT[raw(n.t)]?[{q:l,a:n,d,ty:qtype(l.t)}]:[]}));
let REP=null;const replies=l=>{REP??=LVS.map(v=>chats(DAYS.filter(d=>d.day>=v.a&&d.day<=v.b).map(d=>d.day)).filter(c=>c.ty&&c.ty!=='co'&&han(c.a.t).length>3&&han(c.a.t).length<16&&!LOOSE.test(han(c.a.t))));return REP[l]};
const qrp=c=>{const cq=new Set([...cont(c.q.t),...cont(c.a.t)]),n=han(c.a.t).length,o=[],ty=new Set([c.ty]),w=x=>Math.ceil(x/7),gap=x=>Math.min(2,Math.abs(han(x.a.t).length-n)>>2);
 for(const r of shuf(replies(lvi(c.d))).sort((x,y)=>gap(x)-gap(y))){if(o.length>1)break;if(ty.has(r.ty)||w(r.d)===w(c.d)||r.d>c.d+21||share(cont(r.a.t),cq)||o.some(y=>share(cont(y.t),cont(r.a.t))))continue;ty.add(r.ty);o.push(r.a)}
 return o.length>1?pack('xq','rp',c.a,o,{say:raw(c.q.t),t:c.q.t,vi:c.q.vi}):null};
const slim=q=>({...q,o:q.o.map(x=>({t:x.t,vi:x.vi}))});
function hearing(ds,ss,cs){
 const first=[...shuf(ss.filter(x=>x.src===0&&x.h.length>3)),...shuf(ss.filter(x=>x.src===1&&x.h.length>3)),...ss],wide=[...ss,...sents(before(ds.at(-1)).slice(-6))];
 const rp=take(3,[...shuf(cs.filter(c=>c.ty)),...shuf(cs.filter(c=>!c.ty&&han(c.a.t).length>2))],qrp,c=>han(c.q.t)).map(slim),heard=new Set(rp.map(q=>han(q.t)));
 return[...take(6-rp.length,[...first.filter(x=>!heard.has(x.h)),...first],x=>qlc(x,shuf(wide)),x=>x.h),...rp]}

/* ---------- Nói ---------- */
function speaking(ds,ss,cs){
 const len=c=>han(c.a.t).length,ok=c=>len(c)>1&&len(c)<17,rx=take(3,[...shuf(cs.filter(c=>c.ty&&ok(c))),...shuf(cs.filter(c=>!c.ty&&ok(c))),...cs],c=>c,c=>han(c.a.t)),said=new Set(rx.map(c=>han(c.a.t)));
 const fit=x=>x.h.length>3&&x.h.length<13&&!said.has(x.h),n=5-rx.length,sh=take(n,[...shuf(ss.filter(x=>x.src===0&&fit(x))).slice(0,1),...shuf(ss.filter(x=>x.src&&fit(x))),...ss],x=>x,x=>x.h);
 const line=(x,who)=>({who,t:x.t,vi:x.vi});
 return[...sh.map(x=>({k:'role',sh:1,say:raw(x.t),ls:[line(x,'B')],me:'B',i:0,log:[],solo:true,show:true})),
  ...rx.map(c=>({k:'role',ear:1,ls:[line(c.q,'A'),line(c.a,'B')],me:'B',i:0,log:[]})),{k:'sit',d:shuf(ds)[0]}]}

// pt: 0, 1, 2 là một phần; bỏ trống là cả bài
function build(d,pt){const ds=daysOf(d),ss=sents(ds),cs=chats(ds),P=[()=>sound(ds,ss),()=>hearing(ds,ss,cs),()=>speaking(ds,ss,cs)];return P.flatMap((f,i)=>pt==null||pt===i?f().map(q=>({...q,pt:i})):[])}
return{build,surf,word,qwt,qst:(x,own)=>qst(x,own),sents}}
