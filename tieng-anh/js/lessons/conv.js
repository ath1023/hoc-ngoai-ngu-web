/* Hội thoại hoàn chỉnh (data/conv.js), tình huống có nhiều cách trả lời (data/ways.js) và câu mới để nghe chép (data/fresh.js) */
/* Xoay vòng: cái chưa gặp trước, rồi tới cái gặp lâu nhất */
const rot=(key,ids,n)=>{const u=new Map((S.log[key]?.u||[]).map((x,i)=>[x,i+1])),p=shuf(ids).sort((a,b)=>(u.get(a)||0)-(u.get(b)||0)).slice(0,n);p.forEach(x=>u.delete(x));S.log[key]={t:Date.now(),u:[...u.keys(),...p].slice(-900)};return p};

/* ---------- Listen and write: chỉ dùng câu mới, có từ đã học ---------- */
/* FID: câu mới "d12.3" luyện thẻ từ nào. BYID: chiều ngược lại */
const FID={},BYID={};DAYS.forEach(d=>[...words(d.d),...idioms(d.d)].forEach((id,i)=>{FID[`d${d.d}.${i}`]=id;BYID[id]=`d${d.d}.${i}`}));
const fkeys=ks=>ks.flatMap(k=>(FRESH[k]||[]).map((_,i)=>k+'.'+i)),fline=x=>{const[k,i]=x.split('.');return FRESH[k][i]};
const fresh_=(ks,n)=>rot('fr',fkeys(ks),n);
const FK=()=>{const a=Object.keys(FRESH).filter(k=>S.done[k]);return a.length?a:['d1','d2']};
Object.assign(Q,{
 fd:x=>{const[t,v]=fline(x);return{...Q.dict(bare(t),v,FID[x]),ck:t}},
 fg:x=>{const[t,v]=fline(x),m=t.match(/\*([^*]+)\*/);return m?{k:'ti',h:'Listen and fill the gap',sub:v,aud:bare(t),q:bare(t.replace(m[0],'___')),ans:[m[1]],ph:'Type the missing part',v:'',ok:null,fb:{id:FID[x],e:-1,s:[t,v],say:bare(t)},fbs:bare(t),id:FID[x]}:null}});

/* ---------- Hội thoại ---------- */
const cvT=k=>{const n=+k.slice(1)-1;if(k[0]==='d')return DAYBY[n+1].t;return({t:ENT,h:EVD,c:ENC,p:PAT}[k[0]][n]?.t)??{t:ENT,c:ENC}[k[0]][n]};
const cvD=c=>c.exd||CONV[c.cv||c.c],cvMe=d=>d.me||'B',ckey=(d,x)=>d.v?`${d.v[x[0]==='A'?0:1]}:${x[1]}`:x[1];
/* Tô sáng từ của ngày trong hội thoại (d.h là các cụm cần tô) */
const HRE=new WeakMap,mkT=(t,d,w=esc)=>{if(!d?.h?.length)return w(t);let r=HRE.get(d);if(!r)HRE.set(d,r=new RegExp(`\\b(${[...d.h].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})(?![A-Za-z])`));return t.split(r).map((x,i)=>i%2?`<mark>${w(x)}</mark>`:x&&w(x)).join('')};
const altRow=([e,v],d)=>`<div class="eg"><p>${mkT(e,d)}</p><p>${esc(v)}</p>${ps(e,v)}</div>`;
const alts=(l,d)=>l?.length?`<div class="alt"><b>Other things you could say</b>${l.map(x=>altRow(x,d)).join('')}</div>`:'';
/* Các câu của một hội thoại. s giữ câu đang đọc, ẩn hiện nghĩa, và những câu đang mở cách nói khác */
const cvLines=(d,s)=>d.l.map((x,i)=>{const mine_=x[0]===cvMe(d),op=s.op.includes(i);return`<div class="ln ${mine_?'me':''} ${s.on===i?'on':''}">${x[4]?.s?`<small class="who">${esc(x[4].s)}</small>`:''}<div class="row"><p class="grow">${mkT(x[1],d,wrapw)}</p>${ps(x[1],x[2],ckey(d,x))}</div>${s.vi?`<p class="dim sm">${esc(x[2])}</p>`:''}${x[4]?.b?`<div class="fix"><p class="${kp(x[4].b,x[1])<40?'bad':'was'}">${kp(x[4].b,x[1])<40?esc(x[4].b):dif(x[4].b,x[1],'s')}</p>${x[4].w?`<p>${esc(x[4].w)}</p>`:''}</div>`:''}${x[3]?.length?`<button class="sv oth" data-a="cvo" data-n="${i}" aria-expanded="${op}">${ic(op?'x':'bulb')}<span>${op?'Hide':`${x[3].length} other ways`}</span></button>${op?`<div class="alt">${x[3].map(y=>altRow(y,d)).join('')}</div>`:''}`:mine_?'':sameBox(x[1])}</div>`}).join('');
/* Câu hỏi của người đối thoại: ba cách hỏi khác mà vẫn dùng được cùng một câu trả lời. Chưa có thì nhờ Claude viết lúc người học mở ra, rồi nhớ trong máy (120 câu gần nhất) */
const SK=KEY+'-same',sOpen=new Set,sBusy=new Set,sErr={};let SAME={};try{SAME=JSON.parse(localStorage.getItem(SK))||{}}catch{}
const sRows=l=>arr(l).filter(h=>h.en).slice(0,3).map(h=>[String(h.en),String(h.vi||'')]);
const sBody=(t,rows)=>rows?.length||SAME[t]?(rows?.length?rows:SAME[t]).map(y=>altRow(y)).join(''):sErr[t]?`<p class="sm">${esc(sErr[t])}</p>${sv('Try again','same',{i:'retry',at:`data-q="${esc(t)}"`})}`:sBusy.has(t)?loading:'';
const sameBox=(t,rows)=>{t=bare(t);if(!t.includes('?')||!rows?.length&&!SAME[t]&&sampleKnown&&!sample)return'';return`<details class="gx" data-same="${esc(t)}" ${sOpen.has(t)?'open':''}><summary>3 other ways to ask this</summary><div class="alt">${sBody(t,rows)}</div></details>`};
const sameTap=d=>{const t=d.dataset.same;if(d.open){sOpen.delete(t);return}sOpen.add(t);if(!d.lastElementChild.innerHTML)sameGet(t)};
async function sameGet(t){if(sBusy.has(t))return;const paint=()=>$$('[data-same]').forEach(d=>{if(d.dataset.same===t)d.lastElementChild.innerHTML=sBody(t)});sBusy.add(t);delete sErr[t];paint();
 try{const l=sRows((await ask(`${COACH}\nIn a conversation${view.chat?.title?` called "${view.chat.title}"`:''}, someone says to the learner: "${t}"\n${SAMER}\nReturn JSON only: {"same":${SAME3}}`)).same);if(!l.length)throw Error('Claude’s answer was empty. Please try again.');
  SAME[t]=l;const k=Object.keys(SAME);k.slice(0,Math.max(0,k.length-120)).forEach(x=>delete SAME[x]);try{localStorage.setItem(SK,JSON.stringify(SAME))}catch{}}
 catch(e){sErr[t]=e.message}sBusy.delete(t);paint()}
A.same=({q})=>{sameGet(q)};
const cvBtns=s=>`<div class="acc"><button class="pl wide" data-a="cvp">${ic(s.on>=0?'stop':'head')}<span>${s.on>=0?'Stop':'Play all'}</span></button>`;
/* Một câu do Claude viết: thêm tên người nói, câu gốc bị sai và lý do ở ô thứ 5 */
const cvRow=x=>[x.r==='A'?'A':'B',String(x.en),String(x.vi||''),arr(x.alt).filter(y=>y.en).slice(0,3).map(y=>[String(y.en),String(y.vi||'')]),{s:String(x.s||'').slice(0,30),...(x.bad&&toks(String(x.bad)).join(' ')!==toks(String(x.en)).join(' ')?{b:String(x.bad),w:String(x.why||'')}:{})}];
/* Bước học và tab Example trong AI talk dùng chung các nút này */
const cvS=()=>view.les?cur():view.chat?.ex,cvDraw=()=>view.les?les():chat(),cvd=()=>cvD(view.les?cur():view.chat);
const cvBody=k=>{const d=CONV[k];return`<div class="exs">${d.l.map(x=>`<div class="eg"><p>${x[0]}: ${mkT(x[1],d)}</p><p>${esc(x[2])}</p>${ps(x[1],x[2],ckey(d,x))}</div>${x[3]?`<div class="alt">${x[3].map(y=>altRow(y,d)).join('')}</div>`:''}`).join('')}</div>${btn('Practice','go',{i:'next',g:1,at:`data-id="v${k}"`})}`};
const cvMine=d=>d.l.map((x,i)=>[x,i]).filter(([x,i])=>i&&x[0]===cvMe(d)),CKEY=Object.keys(CONV);
const bareP=s=>s.replace(/^[^\w']+|[^\w']+$/g,'');
Object.assign(Q,{
 /* Nghe câu trong hội thoại, gõ 2 từ còn thiếu */
 cg:(k,i)=>{const d=CONV[k],x=d.l[i],w=x[1].split(' '),c=shuf(w.map((_,j)=>j)).find(j=>j>0&&j<w.length-1&&/^[a-z']+$/i.test(w[j])&&/^[a-z']+[.,?!]?$/i.test(w[j+1])&&(w[j]+w[j+1]).length>=7);if(c===undefined)return null;const a=bareP(w[c]+' '+w[c+1]);return{k:'ti',h:'Listen and fill the gap',sub:x[2],aud:ckey(d,x),q:x[1].replace(a,'___'),ans:[a],ph:'Type the 2 missing words',v:'',ok:null,fb:{s:[x[1],x[2]],say:ckey(d,x)},fbs:ckey(d,x)}}});
/* Nghe trước, đọc sau, rồi tự nói về mình */
/* Một hội thoại có 1 hoặc nhiều câu hỏi nghe hiểu */
const cvQs=d=>Array.isArray(d.q[0])?d.q:[d.q],cvQ0=d=>cvQs(d).map(()=>({o:shuf([0,1,2]),p:null}));
const cvSteps=k=>[{k:'cl',c:k,on:-1,q:cvQ0(CONV[k])},{k:'cv',c:k,on:-1,vi:1,op:[]},{k:'you',c:k,v:'',r:null,ok:null}];
function convLesson(k){const d=CONV[k],[a,b,y]=cvSteps(k),all=shuf(d.l.map((_,i)=>i)),j=cvMine(d).map(x=>x[0]).find(x=>hardOK([x[1]]));
 return[a,b,...all.map(i=>Q.cg(k,i)).filter(Boolean).slice(0,2),...(j?[Q.hard(j[1],j[2])]:[]),y,{k:'end',d:0}]}
const nextV=()=>{const seen=k=>S.done['v'+k],l=CKEY.filter(k=>S.done[k]);return cut(l.filter(k=>!seen(k)),1)[0]||cut(CKEY.filter(k=>!seen(k)&&/^[th]/.test(k)),1)[0]||cut(CKEY,1)[0]};
Object.assign(STEP,{
 cl(s){const d=CONV[s.c],qs=cvQs(d);if(s.q?.length!==qs.length)s.q=cvQ0(d);/* bài học dở từ bản cũ */const dn=s.q.every(q=>q.p!=null);return{b:`${say2('listen',esc(cvT(s.c)),dn?'Next, read it and see other ways to say each line':'Listen to the whole conversation first, then answer')}<div class="tip cvq">${cvBtns(s)}</div><div class="cvd" aria-hidden="true">${d.l.map((x,i)=>`<i class="${x[0]===cvMe(d)?'me':''} ${s.on===i?'on':''}"></i>`).join('')}</div></div>${qs.map((q,j)=>`<h3>${esc(q[0])}</h3>${opts({op:q.slice(1),o:s.q[j].o,p:s.q[j].p},'cvq',`data-q="${j}"`)}`).join('')}`,f:{t:dn?'Read the conversation':qs.length>1?`Answer all ${qs.length} questions`:'Answer to continue',dis:!dn,skip:!dn}}},
 cv(s){return{b:`${say2('read',esc(cvT(s.c)),'Tap a line to hear it. The yellow lines are yours')}${cvBtns(s)}${sv(s.vi?'Hide meaning':'Show meaning','dvi',{i:'eye'})}</div>${cvLines(CONV[s.c],s)}`,f:{}}}});
Object.assign(A,{
 async cvp(){const s=cvS(),d=cvd();if(s.on>=0){hush();s.on=-1;cvDraw();return}const st=()=>cvS()===s;await saySeq(d.l.map(x=>ckey(d,x)),i=>{if(!st())return;s.on=i;cvDraw();if(i>=0)$$('#over .ln')[i]?.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})});if(st()&&s.on!==-1){s.on=-1;cvDraw()}},
 cvo({n}){const s=cvS(),i=+n;s.op=s.op.includes(i)?s.op.filter(x=>x!==i):[...s.op,i];cvDraw()},
 cvq({q,n},el){const s=cur().q[q];if(s.p!=null)return;s.p=+n;const at=el.getBoundingClientRect();save(1);les();if(s.p===0)burst(at)},
 /* Đóng vai với Claude theo đúng hội thoại này */
 cvr({id}){const k=id,n=+k.slice(1);if(k[0]==='t')return A.sc({n:n-1});if(k[0]==='h')return A.hrp({n});if(k[0]==='c'&&wk(k).rp)return A.rp({id:k});const tab=exTab();if(view.les)A.lx();startChat(cvT(k),`the person who opens a conversation like this one: "${CONV[k].l[0][1]}" Stay in that setting`,CONV[k].l[0][1],{cv:k,tab,...(k[0]==='p'?{use:PAT[n-1].i.map(x=>x[0])}:k[0]==='d'?{use:[...words(n),...idioms(n)].map(x=>gen(CARD[x].en))}:{})})}});
/* Vừa học xong bài thì vào thẳng phần tự nói, còn lại thì mở phần mẫu trước */
const exTab=()=>view.les?.fin?'me':'ex';
/* Nhóm hội thoại trong Look up */
const CVG=[['d','Daily lessons','book'],['c','At work','bag'],['h','Everyday topics','cup'],['p','Sentence patterns','heart'],['t','Stories, problems and debates','star']];

/* ---------- Now about you: câu hỏi mới cùng chủ đề, người học tự trả lời về chính mình ---------- */
const youP=d=>(d.h||[]).slice(0,4);
STEP.you=s=>{const d=CONV[s.c],[q,qv,a,av]=d.y,ty=s.ty||micBad;
 const ask_=`<div class="ln"><div class="row"><p class="grow">${wrapw(q)}</p>${ps(q,qv)}</div>${s.sh||s.vi?`<p class="dim sm">${esc(qv)}</p>`:sv('Show meaning','yvi',{i:'eye'})}</div>`;
 const tips=youP(d).length?`<p class="dim sm c">Try to use: ${youP(d).map(x=>`<b>${esc(x)}</b>`).join(', ')}</p>`:'';
 if(!s.sh)return{b:`${say2('speak','Now about you','Answer in your own words, two or three sentences')}${ask_}${tips}${ty?`${micBad?`<div class="note">${MICNO}</div>`:''}<label class="vh" for="uv">Your answer</label><textarea id="uv" class="uv" placeholder="Type your answer">${esc(s.v)}</textarea>`:`${micbox('ymic')}<div class="ctr">${sv('Type instead','utype',{i:'pen'})}</div>`}`,go:()=>auto(q),f:ty?{t:'Done',a:'ychk',i:'check',skip:1}:{t:'Show an example',a:'ysh',i:'eye',skip:1}};
 return{b:`${say2(s.v?'cheer':'right','Now about you',s.v?'Compare yours with this example':'Listen to one answer, then try your own')}${ask_}${s.v?`<div class="ln me"><p>${esc(s.v)}</p></div>`:''}<div class="tip wys"><div class="wy"><div><small class="dim">One possible answer</small><p><b>${mkT(a,d,wrapw)}</b></p><p class="dim sm">${esc(av)}</p></div>${ps(a,av,'','up')}</div></div><div class="acc l">${sv(s.v?'Try again':'Answer now','yagain',{i:'retry'})}${s.v&&!s.r&&!s.w?sv('Check mine with Claude','yai',{i:'chat'}):''}</div>${s.w?grading:s.r?review(s.r):''}${s.e?`<div class="note">${esc(s.e)}</div>`:''}`,f:{}}};
const yDone=(s,x)=>{s.v=x.trim();s.ok=s.v?true:null;s.sh=1;save(1);les(true)};
Object.assign(A,{
 yvi(){cur().vi=1;les()},ysh(){noMic();yDone(cur(),'')},ychk(){noMic();yDone(cur(),$('#uv')?.value||'')},
 ymic(){const s=cur();listen({long:1,start:()=>$('.mic')?.classList.add('on'),part:x=>{const h=$('#heard');if(h)h.textContent=x},done:x=>{if(view.les&&cur()===s)yDone(s,x)},fail:()=>les()})},
 yagain(){hush();Object.assign(cur(),{sh:0,v:'',r:null,e:'',ok:null});les(true)},
 async yai(){const s=cur(),[q]=CONV[s.c].y;s.w=1;s.e='';les();try{s.r=await ask(`${COACH}\nSpeaking practice. The learner was asked a personal question: "${q}"\nThe learner said (speech transcript, ignore punctuation): """${s.v.slice(0,1500)}"""\nJudge grammar, word choice and naturalness, and whether it answers the question. Return JSON only: {"level":"CEFR level of the answer","good":"one specific strength, in simple English","fix":[{"bad":"exact words","good":"better version","why":"short reason in simple English"${FIXVI}}] (up to 4),"better":"the learner's own answer, corrected: keep their idea and their words where they are right, 2-3 sentences","up":[{"en":"useful phrase from it","vi":"meaning in Vietnamese"}] (2 to 3)}`);s.r.sv=keepFix(s.r.fix)}catch(e){s.e=e.message}s.w=0;if(view.les&&cur()===s)les()}});

/* ---------- Một tình huống, nhiều cách nói ---------- */
for(const k in WAYS)WAYS[k].forEach(s=>s.w.forEach(([e,v])=>CARD['s:'+e]??={en:e,ipa:'',pos:'sentence',vi:v,ex:[]}));
const wys=x=>{const i=x.lastIndexOf('.');return WAYS[x.slice(0,i)][+x.slice(i+1)]},WKEY=Object.keys(WAYS).filter(k=>!WREP.includes(k)).flatMap(k=>WAYS[k].map((_,i)=>k+'.'+i));
const wyOther=(x,n)=>{const b=x.slice(0,x.lastIndexOf('.')+1);return cut(WKEY.filter(y=>!y.startsWith(b)).flatMap(y=>wys(y).w.map(w=>w[0])).filter(t=>nw(t)>=5&&nw(t)<=22&&!GENR.test(t)),n)};
const wyBody=(l,rep)=>l.map(s=>`<div class="wyb"><b>${esc(s.t)}</b>${s.n?`<p class="dim sm">${esc(s.n)}</p>`:''}${s.b?`<div class="ln"><div class="row"><p class="grow">${esc(s.b[0])}</p>${ps(s.b[0],s.b[1])}</div><p class="dim sm">${esc(s.b[1])}</p></div>`:''}${s.x?`<p class="bad sm">${esc(s.x)}</p>`:''}<div class="exs">${s.w.map(x=>altRow(x)).join('')}</div></div>`).join('');
Object.assign(Q,{
 wr:x=>{const s=wys(x),a=cut(s.w,1)[0];return mc({t:'rep',h:s.b?'How would you answer?':'What would you say?',sub:s.b?s.t:'Choose the sentence that fits this situation',...(s.b?{ln:s.b[0],lv:s.b[1]}:{q:s.t}),op:[a[0],...wyOther(x,3)],fb:{s:a,say:a[0]}})},
 wx:x=>{const s=wys(x),a=cut(s.w,1)[0];return mc({t:'lvl',h:'Which one sounds better?',sub:s.t,op:[a[0],s.x,...wyOther(x,1)],fb:{s:a,say:a[0]}})}});
/* Mỗi 3 tình huống thì hỏi lại. Bảng dài chỉ lấy 6 tình huống một lượt (4 nếu bài có từ 3 bảng), học lại sẽ gặp phần còn lại */
function waySteps(key,cards){const rep=WREP.includes(key),all=WAYS[key].map((_,i)=>key+'.'+i),many=Object.keys(WAYS).filter(k=>k.startsWith(key.split('.')[0]+'.')).length>2,l=rep?all:rot('wy',all,many?4:6).sort((a,b)=>all.indexOf(a)-all.indexOf(b)),st=[];
 l.forEach((x,i)=>{const s=wys(x);st.push({k:'way',x,v:'',r:null,m:{},...(rep?{sh:1}:{}),...(i===l.length-1&&!rep?{all:1}:{})});if(rep){st.push(Q.say(...cut(s.w,1)[0]));return}cards.push('s:'+s.w[0][0]);
  if(i%3===2||i===l.length-1){const g=shuf(l.slice(i-i%3,i+1)),px=g.find(y=>wys(y).x);st.push(px?Q.wx(px):Q.wr(g[0]));if(g[1]){const w=cut(wys(g[1]).w.filter(w=>nw(w[0])<=18),1)[0];if(w)st.push(i%2?Q.prod('s:'+w[0]):Q.hear('s:'+w[0],l.flatMap(y=>wys(y).w.map(z=>'s:'+z[0]))))}if(g[2])st.push(Q.wr(g[2]))}});
 return st}
STEP.way=s=>{const w=wys(s.x),key=s.x.slice(0,s.x.lastIndexOf('.')),rep=WREP.includes(key),n=WAYS[key].length;
 return{b:`${s.rd?say2('read',esc(w.t),w.w.length>1?`${w.w.length} good ways to say it. Tap one to hear it`:'Tap it to hear it'):rep?say2('listen',esc(w.t),'Listen, then tap the mic and copy the speaker'):say2(s.sh?'right':w.b?'boss':'speak',esc(w.t),s.sh?`${w.w.length} good ways. Listen, then say each one`:w.b?'They say this. Answer out loud before you look':'What would you say? Try it out loud before you look')}${w.n?`<div class="note">${esc(w.n)}</div>`:''}${w.b?`<div class="ln"><div class="row"><p class="grow">${esc(w.b[0])}</p>${ps(w.b[0],w.b[1])}</div>${s.sh?`<p class="dim sm">${esc(w.b[1])}</p>`:''}</div>`:''}${w.x?`<div class="tip"><p class="dim sm">${s.sh?'Too direct':'Too direct. How can you say it better?'}</p><p class="bad">${esc(w.x)}</p></div>`:''}${s.sh?`${s.v?`<div class="ln me"><p>${esc(s.v)}</p></div>`:''}<div class="tip wys">${w.w.map(([e,v],i)=>`<div class="wy ${s.best===i?'on':''}"><div><p><b>${esc(e)}</b></p><p class="dim sm">${esc(v)}</p>${s.m[i]!=null?`<small class="pct ${s.m[i]>=70?'y':''}">${s.m[i]}% match</small>`:s.best===i?'<small class="pct y">Closest to yours</small>':''}</div>${ps(e,v,'','up')}${s.rd||micBad?'':`<button class="pl s mc" data-a="wm" data-n="${i}" aria-label="Say this one">${ic('mic')}</button>`}</div>`).join('')}</div>${s.v?s.w?grading:s.r?review(s.r):sv('Check mine with Claude','wai',{i:'chat'}):''}${s.e?`<div class="note">${esc(s.e)}</div>`:''}${s.all&&n>1?`<details class="gx"><summary>See all ${n} situations</summary>${wyBody(WAYS[key])}</details>`:''}`:micBad?`<div class="note">${MICNO} Say your answer out loud, then tap the button below.</div>`:micbox('wmic')}`,
 go:()=>{const t=s.sh?w.w[0][0]:w.b?.[0];if(t)auto(t)},f:s.sh?{}:{t:'Show answers',a:'wsh',i:'eye',skip:1}}};
Object.assign(A,{
 wsh(){const s=cur();noMic();s.sh=1;save(1);les(true)},
 wmic(){const s=cur(),w=wys(s.x).w;listen({long:1,start:()=>$('.mic')?.classList.add('on'),part:x=>{const h=$('#heard');if(h)h.textContent=x},done:x=>{s.v=x;s.ok=true;const p=w.map(y=>score(y[0],x).pct),b=Math.max(...p);if(b>=50)s.best=p.indexOf(b);s.sh=1;save(1);les(true)},fail:()=>les()})},
 wm({n},el){const s=cur(),t=wys(s.x).w[+n][0];if(rec){rec.stop();return}listen({start:()=>el.classList.add('snd'),done:x=>{s.m[n]=score(t,x).pct;s.ok=true;save(1);if(view.les&&cur()===s)les()},fail:()=>el.classList.remove('snd')})},
 async wai(){const s=cur(),w=wys(s.x);s.w=1;s.e='';les();try{s.r=await ask(`${COACH}\nWorkplace speaking practice. The learner is a QA engineer in an international team. Situation: ${w.t}. ${w.b?`The other person said: "${w.b[0]}"`:''}\nThe learner said (speech transcript, ignore punctuation): """${s.v.slice(0,1500)}"""\nJudge grammar, naturalness, politeness and completeness for this situation. Return JSON only: {"level":"CEFR level of the reply","good":"one specific strength, in simple English","fix":[{"bad":"exact words","good":"better version","why":"short reason in simple English"${FIXVI}}] (up to 4),"better":"the learner's own reply, corrected and completed: keep their idea and their words where they are right, and add only what is missing for this situation, 1-3 sentences","up":[{"en":"useful phrase from it","vi":"meaning in Vietnamese"}] (2 to 3)}`);s.r.sv=keepFix(s.r.fix)}catch(e){s.e=e.message}s.w=0;if(view.les&&cur()===s)les()}});

/* ---------- Bài tập thêm ---------- */
Object.assign(DR,{
 conv:['chat','Full conversation','Listen, answer, then read it',()=>convLesson(nextV()).slice(0,-1)],
 ways:['duo','Many ways to answer','One situation, several natural replies',()=>{const d=WKEY.filter(x=>S.done[x.split('.')[0]]),l=rot('wd',d.length>5?d:WKEY,5);return[...l.map(x=>({k:'way',x,v:'',r:null,m:{}})),...cut(l,4).map(x=>wys(x).x?Q.wx(x):Q.wr(x))]}],
 dict:['pen','Listen and write','New sentences with words you know',()=>{const l=rot('fr',fkeys(FK()),10);return l.map(Q.fd)}],
 dgap:['head','Listen and fill the gap','New sentences, type the missing part',()=>rot('fg',fkeys(FK()),10).map(Q.fg)],
 idm:['flame','Idioms','Meanings, blanks and dictation',()=>{const p=ipool(),l=mine(10,k=>CARD[k].pos==='idiom');return l.map((id,i)=>i%4===3&&BYID[id]?Q.fd(BYID[id]):[Q.cz,Q.def,Q.hear][i%3](id,p))}]});

/* ---------- Tab Example trong AI talk ---------- */
function chatEx(fresh){const c=view.chat;if(c.own)return ownEx(fresh);const s=c.ex,d=cvD(c),o=$('#over'),top=$('.scr',o)?.scrollTop||0;
 o.innerHTML=`${chatTop(c)}<div class="scr"><div class="in lst">${d?`${say2('listen',cvMe(d)==='A'?'You start this one':'Listen, then borrow the lines you like','The yellow lines are yours. Open “other ways” for more answers')}${cvBtns(s)}${sv(s.vi?'Hide meaning':'Show meaning','cvi',{i:'eye'})}</div>${cvLines(d,s)}${s.w?loading:s.e?`<div class="note">${esc(s.e)}</div>${btn('Write it again','exgen',{i:'retry',g:1})}`:''}${c.cv?sv('Practice it as a lesson','go2',{i:'pen',at:`data-id="v${c.cv}"`}):''}`:`${say2('read','See an example first','Claude can write a model conversation for this situation, with other ways to say each line')}${s.w?loading:btn('Write an example','exgen',{i:'pen',g:1})}${s.e?`<div class="note">${esc(s.e)}</div>`:''}`}</div></div><div class="foot"><div class="nb ns">${btn('My turn to speak','ctab',{i:'mic',at:'data-n="me"'})}</div></div>`;
 show();if(!fresh)$('.scr',o).scrollTop=top;resnd();keep()}
const chatTop=c=>`<div class="top"><button class="xb" data-a="cx" aria-label="Leave the chat">${ic('x')}</button><h1>${esc(c.title)}</h1><button class="xb" data-a="cvi" aria-pressed="${!!(c.tab==='ex'?c.ex.vi:c.vi)}" aria-label="Show or hide Vietnamese meaning">${ic('eye')}</button>${ht(c.cv?'L:v'+c.cv:c.own&&owns().some(o=>o.id===c.own.id)?'O:'+c.own.id:'')}</div>${c.ex&&!c.fin?`<div class="ctb">${segm('ctab',c.tab,[['ex',c.own?'Conversation':'Example'],['me','Your turn']])}</div>`:''}`;
Object.assign(A,{
 ctab({n}){const c=view.chat;if(c.tab===n&&n==='ex')return;noMic();hush();c.ex.on=-1;c.tab=n;if(n==='me'&&c.own&&!c.log.length)ownOpen(c);chat(true);if(n==='me'&&!c.sd){c.sd=1;auto(c.log[0].en)}},
 go2({id}){view.chat=null;startId(id)},
 async exgen(){const c=view.chat,s=c.ex;if(s.w)return;s.w=1;s.e='';c.exd=null;s.op=[];chat();const lv=LVL[S.set.lv]||LVL.c1;
  try{const r=await askRows(`${COACH}\nWrite a model conversation for a learner to study before trying it alone. The partner (A) is ${c.role}. ${c.rule||''}\nA opens with: "${c.log[0].en}"\nB is the learner. 10 lines, strictly alternating A and B, natural spoken American English, ${lv[1]}, 1 to 2 sentences a line. For each B line add 3 other ways to say it. ${ALTR}\nReply with JSON only, one object per line, no array and no other text. Each object is one line of the conversation: {"r":"A or B","en":"the line","vi":"natural Vietnamese meaning","alt":${ALT3} (B lines only)}`,l=>{const m=l.filter(x=>x.en).map(cvRow);if(m.length){c.exd={l:m};if(view.chat===c&&c.tab==='ex')chat()}});if((c.exd?.l.length||0)<4)throw Error('Claude’s example was empty. Please try again.');if(r.truncated)throw Error('Claude stopped early, so the end is missing.');save(1)}catch(e){s.e=e.message}s.w=0;if(view.chat===c)chat()}});
