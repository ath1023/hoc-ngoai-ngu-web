/* Mục yêu thích: nút tim ở mọi mục (từ, câu, ngữ pháp, bài học, hội thoại, bài tập, âm) và trang danh sách mở ra để học.
   Mã một mục: w: i: k: thẻ có sẵn, f: từ khác, s: câu, G: ngữ pháp (g3, d12), L: bài học (h4, vt3 …), D: dạng bài tập, E: IELTS, O: hội thoại của bạn, Y: âm */
const FVK=KEY+'-fav',FMAX=800,FAV=new Map;let favDb=null;
/* ---------- Lưu: trên máy và trong tài khoản. Bỏ tim thì để lại dấu x để máy khác biết mà bỏ theo ---------- */
const favMix=l=>{const m=new Map;l.forEach(x=>{if(x?.k&&x.t>=S.reset&&!(m.get(x.k)?.t>=x.t))m.set(x.k,x)});let n=0,z=0;FAV.clear();[...m.values()].sort((a,b)=>b.t-a.t).forEach(x=>{if(x.x?z++<200:n++<FMAX)FAV.set(x.k,x)})};
const favSig=l=>l.map(x=>x.k+x.t).sort().join('\n'),favAll=()=>[...FAV.values()].filter(x=>x.t>=S.reset);
const favLs=()=>{try{localStorage.setItem(FVK,JSON.stringify(favAll()))}catch{}};
const isFav=k=>{const x=FAV.get(k);return!!x&&!x.x&&x.t>=S.reset},favs=()=>favAll().filter(x=>!x.x).sort((a,b)=>b.t-a.t);
/* Câu và từ không có thẻ sẵn thì tạo thẻ tạm để học và ôn được. Đang trong bài thì chưa gỡ thẻ, kẻo bước đang mở bị hỏng */
const favCard=()=>{FAV.forEach((x,k)=>{if(!x.x&&/^[sf]:/.test(k))CARD[k]??={en:k.slice(2),ipa:x.i||'',pos:x.p||(k[0]==='s'?'sentence':'word'),vi:x.v||'',ex:[],fv:1};else if(x.x&&CARD[k]?.fv&&!view.les)delete CARD[k]})};
let favT=0,favB=0;
const favPut=()=>{favLs();clearTimeout(favT);favT=setTimeout(favPush,900)};
async function favPush(){clearTimeout(favT);favT=0;if(!favDb||favB){if(favB)favT=setTimeout(favPush,900);return}favB=1;let ok=1;try{await favDb.set({l:JSON.parse(JSON.stringify(favAll()))})}catch{ok=0}favB=0;if(!ok&&!favT)favT=setTimeout(favPush,15e3)}
addEventListener('visibilitychange',()=>{if(document.hidden&&favT)favPush()});
const favIn=l=>{const o=favSig(favAll());favMix([...favAll(),...arr(l)]);if(favSig(favAll())===o)return;favLs();favCard();if(idle()&&(view.tab==='home'||onFav()))draw()};
try{favMix(arr(JSON.parse(localStorage.getItem(FVK)||'[]')))}catch{}favCard();
addEventListener('storage',e=>{if(e.key===FVK&&e.newValue)try{favIn(JSON.parse(e.newValue))}catch{}});
Promise.all([use('db'),use('user')]).then(async([db,user])=>{const id=db&&user&&await user.id();if(!id)return;const d=db.doc('data/users/'+id+'/fav');
 d.onSnapshot(s=>{if(s.metadata?.fromCache)return;favDb=d;const r=s.exists?arr(JSON.parse(JSON.stringify(s.data()))?.l):[];favIn(r);if(favSig(favAll())!==favSig(r)&&!favT)favT=setTimeout(favPush,300)},()=>{})}).catch(()=>{});

/* ---------- Mã của từng thứ ---------- */
let CID=null;const cid=en=>{if(!CID){CID={};for(const k in CARD)if(/^[wik]:/.test(k))CID[CARD[k].en]??=k}return CID[en]};
const sentK=en=>{en=bare(String(en??'')).trim().slice(0,600);return en?cid(en)||'s:'+en:''},wordK=en=>{en=String(en??'').trim();return!en||en.includes(' / ')?'':cid(en)||(nw(en)>3||/[.?!]$/.test(en)?'s:'+en:'f:'+en)};
const lesK=id=>id[0]==='q'?lesK(id.slice(1)):/^g\d/.test(id)?'G:'+id:LID.test(id)?'L:'+id:/^x/.test(id)&&DR[id.slice(1)]&&id!=='xfav'?'D:'+id.slice(1):'';

/* ---------- Nút tim ---------- */
/* d: những gì cần nhớ để vẽ lại mục này. v nghĩa, i phiên âm, p loại từ, a mã tiếng riêng */
const ht=(k,d={})=>k?`<button class="ht" data-a="fav" data-k="${esc(k)}"${['v','i','p','a'].map(n=>d[n]?` data-f${n}="${esc(d[n])}"`:'').join('')} aria-pressed="${isFav(k)}" aria-label="Favorite${CARD[k]||/^[sf]/.test(k)?': '+esc((CARD[k]?.en||k.slice(2)).slice(0,80)):''}">${ic('heart')}</button>`:'';
/* Tim đứng cạnh nút nghe. up: tim nằm dưới nút nghe, cho những hàng đã có thêm nút khác */
const ax=(h,p,up='')=>`<span class="ax ${up}">${h}${p}</span>`;
const ps=(en,vi='',k='',up='')=>ax(ht(sentK(en),{v:vi}),pl(k||bare(en),'s'),up);
/* Hàng là cả một nút (bài học, tình huống) thì tim đứng bên phải hàng; nhóm gập thì tim nằm trên dòng tiêu đề */
const hrow=(h,k,d)=>k?`<div class="hrw">${h}${ht(k,d)}</div>`:h,hgd=(h,k)=>k?`<div class="hgd">${h}${ht(k)}</div>`:h;
const favN=()=>favs().filter(favHas).length,favOff=k=>{if(isFav(k)){FAV.set(k,{k,t:Date.now(),x:1});favPut()}};
Object.assign(A,{
 fav({k,fv,fi,fp,fa},el){const on=!isFav(k),n=favs().length;if(on&&n>=FMAX){toast(`You have ${FMAX} favorites. Remove a few to add new ones.`);return}
  const o={k,t:Date.now()};if(on){const s=(n_,x,m)=>{if(x)o[n_]=String(x).slice(0,m)};s('v',fv,400);s('i',fi,60);s('p',fp,30);s('a',fa,300)}else o.x=1;
  FAV.set(k,o);favCard();favPut();$$('[data-a=fav]').forEach(b=>{if(b.dataset.k===k)b.setAttribute('aria-pressed',on)});el.classList.toggle('pop',on);$$('.fvn').forEach(e=>e.textContent=favN()||'');
  if(on){burst(el.getBoundingClientRect(),5);if(!n)toast('Saved. Find your favorites in Review, or tap the heart at the top of any page.')}},
 favs(){hush();view.tab='rv';view.rvp='f';view.ff='a';view.fall=0;view.fq='';draw(1)},
 rvp({n}){hush();view.rvp=n;view.fq='';draw(1)},ffl({n}){hush();view.ff=n;view.fall=0;draw(1)},fvall(){view.fall=1;draw()},fvi(){view.fhd=!view.fhd;draw()},
 async fvplay(){if(fvOn){hush();return}const l=$$('#fvl [data-fk]');if(!l.length)return;fvOn=1;fvBtn();
  await saySeq(l.map(e=>e.dataset.fk),i=>{l.forEach((e,j)=>e.classList.toggle('on',i===j));if(i>=0)l[i].scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})});l.forEach(e=>e.classList.remove('on'));fvOn=0;fvBtn()},
 fvgo(){const l=favs().filter(x=>favG(x)==='l');if((view.ff||'a')==='l'||l.length===favN()){const g=rot('fvl',l.map(x=>x.k),1)[0];if(g)favOpen(g);return}runDrill('fav')},
 fvopen({k}){favOpen(k)}});
let fvOn=0;const fvBtn=()=>{const b=$('[data-a=fvplay]');if(b)b.innerHTML=`${ic(fvOn?'stop':'head')}<span>${fvOn?'Stop':'Play all'}</span>`};

/* ---------- Mở lại đúng bài đã thả tim ---------- */
const IEB={l:['head',n=>`Listening: ${IEL.l[n]?.t}`],r:['book',n=>`Reading: ${IEL.r[n]?.t}`],w:['pen',n=>`Writing: ${IEL.w[n]?.vi}`],p:['mic',n=>`Speaking: ${IEL.s.p2[n]?.[1]}`],1:['chat',n=>`Speaking Part 1: ${IEL.s.p1[n]?.[0]}`],xl:['head',n=>`Test ${n+1}: Listening`],xr:['book',n=>`Test ${n+1}: Reading`],xw:['pen',n=>`Test ${n+1}: Writing`],xs:['mic',n=>`Test ${n+1}: Speaking`]};
const LIC={d:'book',c:'bag',m:'bag',h:'cup',p:'heart',f:'flame',n:'head',l:'mic',v:'chat'};
function favOpen(k){const t=k[0],id=k.slice(2);if(t==='D')return runDrill(id);if(t==='O')return A.owno({id});if(t==='E'){const[a,n]=id.split(':');return a==='1'?A.iep1({n}):A.ieo({k:a,n})}startId(id)}
/* Một bài trong danh sách: [biểu tượng, tên, dòng phụ]. Trả về null nếu bài đó không còn */
function favLes(k){const t=k[0],id=k.slice(2);try{
 if(t==='D'){const d=DR[id];return d&&[d[0],d[1],d[2]]}
 if(t==='O'){const o=owns().find(x=>x.id===+id);return o&&['chat',o.t||'My conversation',o.l[0][1].slice(0,70)]}
 if(t==='E'){const[a,n]=id.split(':'),b=IEB[a],s=b?.[1](+n);return s&&!/undefined/.test(s)&&[b[0],s,'IELTS']}
 const[a,...b]=ltitle(id).split(': ');if(/undefined/.test(ltitle(id)))return null;return[LIC[id[0]]||'book',b.join(': ')||a,b.length?a:'']}catch{return null}}

/* ---------- Trang danh sách ---------- */
const favG=x=>/^[wikf]/.test(x.k)?'w':x.k[0]==='s'?'s':/^[GY]/.test(x.k)?'g':'l';
const onFav=()=>view.tab==='rv'&&view.rvp==='f';
const favHas=x=>{const t=x.k[0];return'wik'.includes(t)?!!CARD[x.k]:t==='G'?!!gob2(x.k.slice(2)):t==='Y'?!!sndOf(x.k.slice(2)):t==='s'||t==='f'?true:!!favLes(x.k)};
const gob2=k=>{try{return gob(k)}catch{return null}};
/* Chữ để tìm trong một mục */
const favTx=x=>{const t=x.k[0],id=x.k.slice(2),c=CARD[x.k];return c?[c.en,c.vi,c.df]:t==='G'?[gob2(id)?.t,gob2(id)?.x]:t==='Y'?[sndOf(id)?.[0]]:t==='s'||t==='f'?[id,x.v]:favLes(x.k)||[]};
const favSen=x=>{const en=x.k.slice(2),p=CARD['p:'+en],vi=x.v||CARD[x.k]?.vi||p?.vi||'',k=x.a?.startsWith('f:')?en:x.a||en;return`<div class="eg" data-fk="${esc(k)}"><p>${esc(en)}</p>${vi&&!view.fhd?`<p>${esc(vi)}</p>`:''}${p?.pt?`<p class="fmx sm">${esc(p.pt)}</p>`:''}${x.a?.startsWith('f:')?`<p>${wbtn(x.a,'Fast')}</p>`:''}${ax(ht(x.k,{v:vi,a:x.a}),pl(k,'s'))}</div>`};
const favWord=x=>{const c=CARD[x.k],k=wkey(sayOf(c));return`<div class="fvw" data-fk="${esc(k)}">${trow(c.en,c.ipa,c.fv?x.p||'':posOf(c.pos),view.fhd?'':c.df,view.fhd?'':c.vi,k)}${pvl(c)}</div>`};
const favGram=x=>{const id=x.k.slice(2);if(x.k[0]==='Y'){const s=sndOf(id);return hgd(lz(s[0],'',s[1]),x.k)}const g=gob2(id);return hgd(lz(esc(g.t),'',()=>`${gbox(g)}${btn(S.done[id]?'Learn again':'Learn this','go',{i:S.done[id]?'retry':'next',g:1,at:`data-id="${id}"`})}`),x.k)};
const favRow=x=>{const[i,t,s]=favLes(x.k),v=x.k.startsWith('L:v')&&x.k.slice(3),id=x.k.slice(2);return`<div class="hrw">${scene(ICON[i]?i:'book',esc(t),esc(s),'fvopen',`data-k="${esc(x.k)}"`,S.done[id]?1:0)}${v?`<button class="pl s mc" data-a="cvr" data-id="${v}" aria-label="Role-play with Claude">${ic('chat')}</button>`:''}${ht(x.k)}</div>`};
const FGR=[['w','book','Words and idioms',favWord],['s','cup','Sentences',favSen],['g','star','Grammar and sounds',favGram],['l','egg','Lessons and talks',favRow]];
function favList(){const f=view.ff||'a',q=fold((view.fq||'').trim()),all=favs().filter(favHas),l=all.filter(x=>(f==='a'||favG(x)===f)&&(!q||favTx(x).some(y=>fold(y).includes(q)))),M=view.fall?1e9:f==='a'?20:60;
 if(!all.length)return`<div class="tip fve"><h3>Nothing saved yet</h3><p>Tap the heart next to any word, sentence, grammar point, conversation or lesson. It will wait for you here, on every device where you use this app.</p><div class="acc l">${sv('Browse words','fvto',{i:'look',at:'data-n="w"'})}${sv('Browse sentences','fvto',{i:'chat',at:'data-n="m"'})}</div></div>`;
 if(!l.length)return`<div class="note">${q?'Nothing found in your favorites. Try another word.':'Nothing here yet. Tap a heart to add something.'}</div>`;
 let more=0;const G=FGR.map(([g,i,t,r])=>{const a=l.filter(x=>favG(x)===g);if(a.length>M)more+=a.length-M;return a.length?[a.length,grp(i,t,`${a.length} saved`,a.slice(0,M).map(r).join(''),'fvg-'+g)]:null}).filter(Boolean);
 return(G.length>1?cols(G,2):G[0][1])+(more?`<div class="ctr">${sv(`Show ${more} more`,'fvall',{i:'list'})}</div>`:'')}
function favPage(){const n=favs().filter(favHas).length,f=view.ff||'a',play=favs().some(x=>'ws'.includes(favG(x))&&(f==='a'||favG(x)===f));fvOn=0;
 return`${hero(n?'win':'hatch','Favorites',n?`${n} saved. Study them, or just listen`:'Tap a heart anywhere and it is saved here',`${rvSeg()}${n?btn(f==='l'?'Open one of these':'Study my favorites','fvgo',{i:'next'}):''}`)}<div class="in">${n?`${segm('ffl',f,[['a','All'],['w','Words'],['s','Sentences'],['g','Grammar'],['l','Lessons']],'soft ffl')}${n>8?`<label class="vh" for="fq">Search your favorites</label><input type="search" id="fq" placeholder="Search your favorites" autocomplete="off" autocapitalize="off" enterkeyhint="search" value="${esc(view.fq||'')}">`:''}${play?`<div class="acc"><button class="pl wide" data-a="fvplay">${ic('head')}<span>Play all</span></button>${sv(view.fhd?'Show meaning':'Hide meaning','fvi',{i:'eye'})}</div>`:''}`:''}<div id="fvl" class="lst">${favList()}</div></div>`}
const rvSeg=()=>segm('rvp',view.rvp==='f'?'f':'c',[['c','Review cards'],['f',`Favorites <span class="fvn">${favN()||''}</span>`]]);
A.fvto=({n})=>{view.tab='look';view.lk=n;view.q='';draw(1)};
let fqT=0;document.addEventListener('input',e=>{if(e.target.id!=='fq')return;view.fq=e.target.value;clearTimeout(fqT);fqT=setTimeout(()=>{const r=$('#fvl');if(!r)return;if(fvOn)hush();LZ=[];r.innerHTML=favList();keep()},140)});

/* ---------- Học các mục yêu thích ---------- */
/* Mỗi lượt lấy những mục lâu chưa gặp: từ thì xem thẻ, nghe, đoán, gõ; câu thì nói theo, hiểu, viết, tự nói; ngữ pháp thì xem công thức rồi làm bài */
const rotF=(key,l,n)=>{const m=new Map(l.map(k=>[h36(k),k]));return rot(key,[...m.keys()],n).map(h=>m.get(h))};
let favC=[];
DR.fav=['heart','My favorites','Everything you marked with a heart',()=>{const f=view.ff||'a',l=favs().filter(x=>f==='a'||f==='l'||favG(x)===f),W=l.filter(x=>favG(x)==='w'&&CARD[x.k]?.vi).map(x=>x.k),X=l.filter(x=>favG(x)==='s').map(x=>x.k),G=l.filter(x=>x.k[0]==='G'&&gob2(x.k.slice(2))).map(x=>x.k.slice(2)),st=[];
 const w=rotF('fvw',W,X.length||G.length?6:9),s=rotF('fvs',X,W.length||G.length?5:8),g=rotF('fvg',G,W.length||X.length?1:3),pw=[...W,...cut(wpool(),12)];
 for(let i=0;i<w.length;i+=3){const c=w.slice(i,i+3);c.forEach(id=>st.push({k:'word',id}));shuf(c).forEach((id,j)=>st.push([Q.hear,Q.def,(a,b)=>Q.ty(a)||Q.dw(a)][(j+i/3)%3](id,pw)))}
 st.push(...useSteps(w.map(id=>BYID[id]).filter(Boolean),2),...w.map(Q.pv).filter(Boolean).slice(0,2));
 s.forEach((id,i)=>{const{en,vi}=CARD[id];st.push(Q.say(en,vi));if(nw(en)>30)return;st.push(vi?sentQ(id,X.filter(k=>CARD[k].vi),i):Q.dict(en))});
 s.filter(id=>CARD[id].vi&&nw(CARD[id].en)<=18).slice(0,2).forEach(id=>st.push(Q.prod(id)));
 g.forEach(k=>st.push({k:'gt',g:k},...cut(gob(k).q,2).map(q=>Q.gq(k,q)),Q.err(k)));
 favC=[...w,...s.filter(id=>CARD[id].vi&&nw(CARD[id].en)<=30)];return st.length?st:mine(8,k=>!isSent(k)).map(Q.dw)},()=>favC];
