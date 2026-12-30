/* Bài học: mỗi bước là một object thuần (lưu lại được), STEP[k] vẽ ra HTML, A.* xử lý khi bấm */
/* Đổi số này khi dạng bước học thay đổi, bài dở của bản cũ sẽ được mở lại từ đầu */
const LV=2;
const DAYBY={};DAYS.forEach(d=>DAYBY[d.d]=d);
const LAST=WEEKS.length*7,weekOf=d=>Math.ceil(d/7),isRev=d=>d%7===0;
/* ---------- Thẻ: w từ, i idiom, k từ công sở, s câu, p mẫu câu ---------- */
const nid=t=>(WX[t]?'k:':'i:')+t;
const starry=(e,t)=>{const i=e.toLowerCase().indexOf(t.toLowerCase());return i<0?e:e.slice(0,i)+'*'+e.slice(i,i+t.length)+'*'+e.slice(i+t.length)};
DAYS.forEach(d=>{d.w.forEach(w=>CARD['w:'+w[0]]={en:w[0],ipa:w[1],pos:w[2],vi:w[3],ex:w[4],df:w[5],fam:w[6],d:d.d});d.id.forEach(w=>CARD[nid(w[0])]={en:w[0],ipa:w[1],pos:'idiom',vi:w[3],ex:w[4],df:w[5],d:d.d})});
WORK.days.concat(WORK.more).forEach(b=>b.b.forEach(x=>{if(x.k==='voc')x.i.forEach(([t,m,e])=>{const X=WX[t]||[],s=t.replace(/\s*\(.*?\)/g,'').split(' / ')[0];CARD['k:'+t]??={en:t,ipa:X[0]||'',pos:'work',vi:m,df:X[1]||'',ex:e?[[starry(e.split(' · ')[0],s),X[2]||'']]:[],wk:1,say:s}});if(x.k==='core')x.i.forEach(([t,m])=>CARD['s:'+t]??={en:t,ipa:'',pos:'sentence',vi:m,ex:[],wk:1})}));
for(const t in WVI)CARD['s:'+t]??={en:t,ipa:'',pos:'sentence',vi:WVI[t],ex:[]};
PAT.forEach(g=>g.i.forEach(([p,v,e,x])=>CARD['p:'+e]={en:e,ipa:'',pos:'pattern',vi:x,ex:[],pt:p,pv:v}));
const isSent=id=>id[0]==='s'||id[0]==='p'||!!CARD[id]?.b;
const sayOf=c=>c.say||c.en;
const POS={n:'noun',v:'verb',adj:'adjective',adv:'adverb',phrase:'phrase',phr:'phrase',idiom:'idiom','phr v':'phrasal verb',prep:'preposition',interj:'interjection',pron:'pronoun',conj:'conjunction',det:'determiner'};
const posOf=p=>POS[p]||p;
/* Điểm ngữ pháp: "d12" là bài ngày 12, "g3" là điểm thêm số 3 */
const gob=k=>k[0]==='g'?GRX[+k.slice(1)-1]:DAYBY[+k.slice(1)].g;

/* ---------- Tạo câu hỏi ---------- */
const mc=o=>({k:'mc',p:null,re:0,...o,o:shuf(o.op.map((_,i)=>i))});
const uniq=(a,f)=>{const s=new Set;return a.filter(x=>{const k=f(x);return s.has(k)?false:s.add(k)})};
const nw=s=>s.split(' ').length,cap1=s=>s[0].toUpperCase()+s.slice(1);
function others(id,pool,n,f){const c=CARD[id],t=f(c),same=shuf(pool.filter(x=>x!==id&&CARD[x]&&f(CARD[x])));same.sort((a,b)=>(CARD[b].pos===c.pos)-(CARD[a].pos===c.pos));let l=uniq(same,x=>f(CARD[x])).filter(x=>f(CARD[x])!==t);if(l.length<n)l=l.concat(cut(Object.keys(CARD).filter(x=>x!==id&&!l.includes(x)&&x[0]===id[0]&&f(CARD[x])&&f(CARD[x])!==t),n));return uniq(l,x=>f(CARD[x])).slice(0,n).map(x=>f(CARD[x]))}
/* Thẻ từ chỉ hiện 2 ví dụ, chọn hai câu khác nhau nhất; các câu còn lại dành cho bài tập. Cụm có khung ngữ pháp thì tính cả ví dụ trong khung */
const exSim=(a,b)=>{const[A,B]=[a,b].map(x=>new Set(toks(bare(x))));let n=0;A.forEach(x=>B.has(x)&&n++);return n/Math.min(A.size,B.size)};
const ex2=c=>{const g=(PV[c.en]?.f||[]).map(x=>x[1]),l=c.ex;if(g.length>1)return[];if(g.length){const x=l.map(e=>[exSim(g[0],e[0]),e]).sort((a,b)=>a[0]-b[0])[0];return x&&x[0]<.95?[x[1]]:[]}
 let r=l.slice(0,1),m=.95;l.forEach((a,i)=>l.slice(i+1).forEach(b=>{const s=exSim(a[0],b[0]);if(s<m){m=s;r=[a,b]}}));return r};
const exi=c=>c.ex.length?Math.random()*c.ex.length|0:-1;
const fbOf=(id,e)=>{const c=CARD[id];return{id,e:e??exi(c),say:wkey(sayOf(c))}};
const fill=(q,a)=>cap1(q.replace(/ ?___/,m=>/^['’]/.test(a)?a:m.replace('___',a)));
const Q={
 hear:(id,pool)=>mc({t:'hear',h:'Listen. What does it mean?',sub:'Tap play to hear it again',say:wkey(sayOf(CARD[id])),op:[CARD[id].vi,...others(id,pool,3,c=>c.vi)],fb:fbOf(id),id}),
 pick:(id,pool)=>mc({t:'pick',h:'Say it in English',sub:isSent(id)?'Choose the matching sentence':'Choose the right word',q:CARD[id].vi,op:[CARD[id].en,...others(id,pool,3,c=>c.en)],fb:fbOf(id),id}),
 def:(id,pool)=>{const c=CARD[id];return c.df?mc({t:'def',h:'Which word matches?',sub:'Read the English definition',q:c.df,op:[c.en,...others(id,pool,3,c=>c.en)],fb:fbOf(id),id}):Q.pick(id,pool)},
 cz:(id,pool,e)=>{const c=CARD[id],l=c.ex.map((x,i)=>i).filter(i=>c.ex[i][0].includes('*'));if(!l.length)return Q.def(id,pool);const j=e??cut(l,1)[0],x=c.ex[j];let n=0;return mc({t:'cz',h:'Fill in the blank',sub:'The options are in their base form',v:x[1],q:x[0].replace(/\*([^*]+)\*/g,()=>n++?'…':'___'),op:[c.en,...others(id,pool,3,c=>c.en)],fb:fbOf(id,j),id})},
 /* Từ liên quan: hỏi một từ trong ba nhóm. Từ cùng nhóm đồng nghĩa hay trái nghĩa gần như cùng nghĩa nên không làm đáp án nhiễu của nhau */
 fam:id=>{const c=CARD[id],f=c.fam?.length?cut(c.fam,1)[0]:null;if(!f)return null;const g=f[4]||'',in_=new Set([c.en,...c.fam.map(x=>x[0])]);
  let o=(g==='s'?[]:[[c.en,c.pos,c.vi]]).concat(c.fam.filter(x=>g?x[4]!==g:x[4]!=='s'||x[1]!==f[1])).filter(x=>x[0]!==f[0]&&x[2]!==f[2]);o=cut(uniq(o,x=>x[0]),3).map(x=>x[0]);
  if(o.length<3){const l=Object.values(CARD).filter(x=>x.fam?.length&&x!==c).flatMap(x=>x.fam).filter(x=>!in_.has(x[0])&&x[2]!==f[2]),p=l.filter(x=>x[1]===f[1]);o=o.concat(cut(uniq(p.length>9?p:l,x=>x[0]),3-o.length).map(x=>x[0]))}
  const[h,s]={s:['Synonym','Similar in meaning to'],a:['Opposite','The opposite of'],'':['Word form','Same family as']}[g];
  return mc({t:'fam',h,sub:`${s} “${gen(c.en)}”`,q:f[2],tag:posOf(f[1]),op:[f[0],...o],fb:{id,e:-1,fm:f[0],say:wkey(f[0])},id})},
 gq:(k,q)=>{const g=gob(k),s=fill(q[1],q[2]);return mc({t:'gq',h:'Choose the right form',sub:g.t,v:q[0],q:q[1],op:[q[2],q[3],q[4]],fb:{s:[s,q[0]],gr:k,say:s}})},
 /* Phrasal verb: chọn từ nối đúng */
 pv:id=>{const c=CARD[id],p=PV[c.en]?.q;if(!p)return null;const s=fill(p[0],p[1]);return mc({t:'pv',h:'Phrasal verb grammar',sub:'Choose the word that completes the pattern',v:p[4],q:p[0],op:p.slice(1,4),fb:{id,e:-1,s:[s,p[4]],say:s},id})},
 err:k=>{const g=gob(k);return mc({t:'err',h:'Which one is correct?',sub:'A common mistake',op:[g.w[1],g.w[0]],fb:{s:[g.w[1],WVI[g.w[1]]||''],n:g.w[2],gr:k,say:g.w[1]}})},
 dict:(en,vi='',id)=>({k:'dict',en,vi,id,v:'',ok:null}),
 say:(en,vi)=>({k:'sp',en,vi,r:null,ok:null}),
 /* Nghe từ rồi gõ */
 dw:id=>{const c=CARD[id];return{k:'ti',h:'Listen and type',sub:'Type the word or phrase you hear',aud:wkey(sayOf(c)),hint:c.df||c.vi,q:'___',ans:[sayOf(c)],ph:'Type what you hear',v:'',ok:null,fb:fbOf(id),id}},
 /* Nghe cả câu rồi gõ chỗ còn thiếu */
 dg:id=>{const c=CARD[id],l=c.ex.filter(x=>x[0].includes('*'));if(!l.length)return null;const x=cut(l,1)[0],m=x[0].match(/\*([^*]+)\*/);return{k:'ti',h:'Listen and fill the gap',sub:x[1],aud:bare(x[0]),q:x[0].replace(/\*([^*]+)\*/,'___').replace(/\*/g,''),ans:[m[1]],ph:'Type the missing part',v:'',ok:null,fb:fbOf(id,c.ex.indexOf(x)),fbs:bare(x[0]),id}},
 /* Gõ từ còn thiếu, không có tiếng */
 ty:id=>{const c=CARD[id],l=c.ex.filter(x=>x[0].includes('*'));if(!l.length)return null;const x=cut(l,1)[0],m=x[0].match(/\*([^*]+)\*/);return{k:'ti',h:'Type the missing word',sub:x[1],q:x[0].replace(/\*([^*]+)\*/,'___').replace(/\*/g,''),ans:[m[1]],ph:m[1].split(' ').map(w=>w[0]+'…').join(' '),hint:c.df,v:'',ok:null,fb:fbOf(id,c.ex.indexOf(x)),fbs:bare(x[0]),id}}};
const words=d=>DAYBY[d].w.map(w=>'w:'+w[0]),idioms=d=>DAYBY[d].id.map(w=>nid(w[0]));
/* Câu vừa sức để tự viết cả câu (js/hard.js) */
const hardOK=([e])=>nw(e)>=6&&nw(e)<=14&&!/[;"“”—…]|\.\.\./.test(e);
const hardFrom=d=>{const L=DAYBY[d];return shuf([...L.g.e,...L.w.concat(L.id).flatMap(w=>w[4].map(x=>[bare(x[0]),x[1]]))].filter(hardOK))};
/* Câu hỏi xoay vòng cho một câu trọn vẹn */
const sentQ=(id,pool,i)=>{const c=CARD[id],n=i%4;return n===0?Q.hear(id,pool):n===1?Q.pick(id,pool):n===2&&hardOK([c.en])?Q.hard(c.en,c.vi,id):nw(c.en)<=18?Q.prod(id):Q.pick(id,pool)};
/* Thẻ đã học, thẻ yếu đứng trước */
const learnt=(f=()=>1)=>shuf(Object.keys(S.srs).filter(k=>CARD[k]&&f(k))).sort((a,b)=>S.srs[a][0]-S.srs[b][0]);

/* ---------- Các loại bài ---------- */
/* Phần của bài: mỗi bước mang tên phần (sec). part(st, tên) gắn tên cho những bước chưa có */
const part_=(st,t)=>{st.forEach(s=>s.sec??=t);return st};
/* [tên, bước đầu tiên, số bước] của từng phần. Bài làm lại câu sai và bài tập lẻ thì không chia phần */
const partsOf=v=>{if(/^[qx]/.test(v.id))return[];const m=new Map;v.st.forEach((s,i)=>{if(s.sec){const x=m.get(s.sec);x?x[2]++:m.set(s.sec,[s.sec,i,1])}});return m.size>1?[...m.values()]:[]};
/* Bài theo ngày: học từ rồi nói ngay một câu với từ đó, sau đó cả hội thoại, ngữ pháp, nghe chép và bài nghe. Bước nói (use, you, mis …) vẫn soạn ở đây nhưng chỉ mở từ tab Speak, xem noSay */
function dayLesson(d){const L=DAYBY[d],w=words(d),im=idioms(d),pool=[...w,...(d>1?DAYS.filter(x=>x.d<d&&x.d>=d-7).flatMap(x=>words(x.d)):[])],ip=DAYS.flatMap(x=>idioms(x.d)),old=learnt(k=>!w.includes(k)&&!im.includes(k)).slice(0,12),st=[{k:'intro',d,sec:''}],G='d'+d;
 for(const g of[w.slice(0,4),w.slice(4)]){g.forEach(id=>st.push({k:'word',id}));const[a,b]=shuf(g);st.push(Q.hear(a,pool),Q.def(b,pool),...useSteps(g.map(id=>BYID[id]),2))}
 shuf(w).slice(0,3).forEach(id=>st.push(Q.cz(id,w)));cut(w,3).map(Q.fam).filter(Boolean).slice(0,2).forEach(x=>st.push(x));w.map(Q.pv).filter(Boolean).forEach(x=>st.push(x));
 im.forEach(id=>st.push({k:'word',id}));st.push(Q.cz(im[0],ip),Q.def(im[1],ip),...useSteps(im.map(id=>BYID[id]),1));
 /* Hội thoại hoàn chỉnh dùng từ hôm nay: nghe, đọc, rồi tự nói về mình */
 part_(st,'Words');st.push(...cvSteps('d'+d));part_(st,'Conversation');
 st.push({k:'gt',g:G},...L.g.q.map(q=>Q.gq(G,q)),Q.err(G),...hardFrom(d).slice(0,1).map(x=>Q.hard(x[0],x[1])));part_(st,'Grammar');
 /* Listen and write: câu mới có từ hôm nay, thêm một câu có từ đã học trước đó */
 const fr=fresh_(['d'+d],4),of=old.map(k=>BYID[k]).filter(Boolean);
 st.push(...[Q.dw(cut(w,1)[0]),Q.fg(fr[0]),...fr.slice(1).map(Q.fd),of.length&&Q.fd(of[0])].filter(Boolean));part_(st,'Listen and write');
 st.push({k:'dia',d,on:-1,vi:0},{k:'lis',d,sp:1,q:L.lis.q.map(q=>({o:shuf([0,1,2]),p:null}))},{k:'mis',m:L.m,v:'',r:null});const[ls,sd]=stSteps(d);if(ls)st.push(ls);part_(st,'Listen');if(sd)st.push(sd);st.push({k:'sum',d});part_(st,sd?'Dictation':'Listen');st.push({k:'end',d});return st}
function reviewLesson(d){const ds=DAYS.filter(x=>weekOf(x.d)===weekOf(d)),w=ds.flatMap(x=>words(x.d)),im=ds.flatMap(x=>idioms(x.d)),st=[{k:'intro',d,sec:''}];
 const g=cut(ds,6);g.slice(0,4).forEach(x=>st.push(Q.gq('d'+x.d,cut(x.g.q,1)[0])));g.slice(2).forEach(x=>st.push(Q.err('d'+x.d)));part_(st,'Grammar');
 shuf(w).slice(0,12).forEach((id,i)=>st.push([Q.cz,Q.hear,Q.def][i%3](id,w)));st.push(...useSteps([...w,...im].map(id=>BYID[id]),5,1));
 cut(im,4).forEach((id,i)=>st.push([Q.cz,Q.def][i%2](id,im)));cut(w,6).map(Q.fam).filter(Boolean).slice(0,3).forEach(x=>st.push(x));shuf(w).map(Q.pv).filter(Boolean).slice(0,4).forEach(x=>st.push(x));part_(st,'Words');
 cut(ds,3).forEach(x=>{const j=hardFrom(x.d)[0];if(j)st.push(Q.hard(j[0],j[1]))});
 const fr=fresh_(ds.map(x=>'d'+x.d),8);st.push(...[...cut(w,3).map(Q.dw),...fr.slice(0,2).map(Q.fg),...fr.slice(2).map(Q.fd)].filter(Boolean));part_(st,'Listen and write');
 const r=cut(ds,1)[0],sc=(weekOf(d)*2-2)%FSC.length;st.push(...cvSteps('d'+r.d),fsQ(sc),{k:'ft',n:sc,on:-1,vi:1});part_(st,'Conversation');st.push({k:'mis',m:'Weekly review: talk for 1 to 2 minutes about something that really happened to you. Use at least 4 new words from this week. Some ideas: '+cut(w,8).map(x=>gen(x.slice(2))).join(', ')+'.',v:'',r:null});part_(st,'Speak');const[ls,sd]=stSteps(d);if(ls){st.push(ls);part_(st,'Listen');st.push(sd);part_(st,'Dictation')}st.push({k:'end',d});return st}
function gramLesson(n){const k='g'+n,g=GRX[n-1],e=g.e.filter(hardOK);return[{k:'gt',g:k},...g.q.map(q=>Q.gq(k,q)),Q.err(k),...e.slice(0,2).map(x=>Q.hard(x[0],x[1])),...fresh_(['g'+n],2).map(Q.fd),Q.say(...g.e[0]),{k:'end',d:0}]}
function patLesson(n){const t=PAT[n-1],ids=t.i.map(x=>'p:'+x[2]),pool=PAT.flatMap(g=>g.i.map(x=>'p:'+x[2])),st=[{k:'pi',n}];for(let i=0;i<ids.length;i+=3){const g=ids.slice(i,i+3);g.forEach(id=>st.push({k:'word',id}));shuf(g).forEach((id,j)=>st.push(sentQ(id,pool,j)))}
 fresh_(['p'+n],3).forEach(x=>st.push(Q.fd(x)));cut(ids,2).forEach(id=>st.push(Q.say(CARD[id].en,CARD[id].vi)));st.push(...cvSteps('p'+n),{k:'end',d:0});return[st,ids]}

/* ---------- Bước nói ---------- */
/* Bước nói không nằm trong bài học, chỉ mở từ tab Speak (js/pages/speak.js) với mã bài thêm chữ k: "kd12" là phần nói của "d12".
   Muốn bỏ hẳn phần nói: bỏ tab Speak, giữ nguyên noSay */
const isSay=s=>['sp','use','sit','you','lt'].includes(s.k)||s.k==='way'&&!s.rd||s.k==='mis'&&!s.wr;
/* Bài và bài tập được giữ bước nói */
const SAYD=['shad','use','say','ways','boss','long'];
const sayLes=id=>/^(k|l\d|xmis$)/.test(id)||id[0]==='x'&&SAYD.includes(id.slice(1));
/* Trong bài học: tình huống có câu mẫu thì chỉ đọc và nghe, câu cần nhớ thì chuyển thành chọn đáp án, còn lại thì bỏ */
const noSay=s=>!isSay(s)?[s]:s.k==='way'?[{...s,sh:1,rd:1}]:s.k==='sit'&&s.id?[{k:'blk',id:s.id,n:s.n,sec:s.sec}]:s.k==='sp'&&CARD[s.sid]?[{...Q.pick(s.sid,[]),sec:s.sec}]:[];
/* Bài đang dở lưu từ bản cũ còn bước nói: bỏ các bước đó, giữ đúng chỗ đang học */
const sayOut=v=>{if(!v?.st||sayLes(v.id)||!v.st.some(isSay))return v;let i=0;const st=[];v.st.forEach((s,j)=>{if(j===v.i)i=st.length;st.push(...noSay(s))});return{...v,st,i:Math.min(i,st.length-1)}};
/* Phần nói đang dở nhớ riêng, không chen vào nút "học tiếp" ở trang Today */
const hkey=id=>/^[kl]/.test(id)?'halfk':'half';
let saying=0;

/* ---------- Mở, đóng, chuyển bước ---------- */
function open(id,title,st){if(saying){id='k'+id;st=[...st.filter(isSay).map(({sec,all,...s})=>s),{k:'end',d:0}]}else if(!sayLes(id))st=st.flatMap(noSay);hush();S.start||=Date.now();view.les={v:LV,id,title,i:0,st,at:Date.now()};save();les(true)}
function les(fresh){const v=view.les,o=$('#over');if(!v){shut();return}
 const s=v.st[v.i];let r;
 /* Một bước hỏng thì bỏ qua bước đó, không để kẹt cả bài */
 try{r=STEP[s.k](s,v)}catch(e){console.error(e);if(s.k==='end'||v.st.length<3){view.les=null;toast('This lesson couldn’t be opened. Please try another one.');shut();return}v.st.splice(v.i,1);if(v.st[v.i].k==='end')finish();return les(true)}
 const n=v.st.length,P=s.sec?partsOf(v):[],top=$('.scr',o)?.scrollTop||0,star=v.st.filter(x=>x.k==='mc'?x.p===0&&!x.re:x.ok===true).length;
 const f=r.f,cl=(v.i?'':'nb ')+(f?.skip?'':'ns'),W=Math.max(6,v.i/(n-1||1)*100);
 o.innerHTML=`<div class="top"><button class="xb" data-a="lx" aria-label="Exit lesson">${ic('x')}</button><div class="bar go" role="progressbar" aria-label="Lesson progress" aria-valuenow="${Math.round(v.i/n*100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${v.w||W}%"></i><span class="wk" style="left:${v.w||W}%">${duckling}</span></div><span class="stc" aria-label="${star} stars">${ic('star')}${star}</span>${!v.i||s.k==='end'?ht(lesK(v.id)):''}</div>${P.length?partBar(P,s.sec)+subBar(v):''}<div class="scr"><div class="in s-${s.k}">${r.b}</div></div>${f?.raw?`<div class="foot"><div class="one">${f.raw}</div></div>`:f?`<div class="foot"><div class="${cl}">${v.i?`<button class="btn g q" data-a="lb" aria-label="Back">${ic('back')}</button>`:''}${btn(f.t||'Continue',f.a||'ln',{i:f.i??'next',dis:f.dis})}${f.skip?`<button class="btn g q" data-a="skip" aria-label="Skip this exercise" title="Skip this exercise">${ic('next')}</button>`:''}</div></div>`:''}`;
 if(v.w&&v.w!==W)requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$('.bar.go i',o),k=$('.bar.go .wk',o);if(b){b.style.width=W+'%';k.style.left=W+'%';k.classList.add('mv')}}));v.w=W;
 show();const sb=$('.sbt',o),so=$('.sbt .on',o);if(so)sb.scrollLeft=so.offsetLeft-(sb.clientWidth-so.offsetWidth)/2;const q=$('.scr',o),qi=q.firstElementChild;
 /* Màn ít chữ: vịt, nút và ô gõ to hơn một chút để lấp chỗ trống, phần dư còn lại mới chia lên trên. Tính một lần khi mở bước để nút không nhảy chỗ */
 const put=([g,r,t])=>{qi.style.setProperty('--gr',g+'px');qi.style.setProperty('--ro',r+'px');qi.style.setProperty('--pt',t+'px')},room=()=>q.clientHeight-qi.offsetHeight;
 if(fresh){const z=room();v.rm=0;if(z>70&&s.k!=='intro'){v.rm=[Math.min(innerWidth<700?30:50,z*.15)|0,Math.min(18,z*.07)|0,0];put(v.rm);v.rm[2]=Math.max(0,Math.min(['ti','dict','wr','rp','sit','mis'].includes(s.k)?40:110,room()*.36))|0}}
 if(v.rm)put(v.rm);
 if(fresh){$$('.scr>.in>*',o).slice(0,8).forEach((e,i)=>{e.style.setProperty('--i',i);e.classList.add('ent')});r.go?.()}else{$('.scr',o).scrollTop=top;const fb=$('.fb',o);if(fb&&r.see)fb.scrollIntoView({block:'end',behavior:calm()?'auto':'smooth'});resnd()}const fk=f?.raw?'raw':(f?.a||'ln')+!!f?.dis;if(fresh||fk!==footK){stepAt=Date.now();footK=fk}if(fresh){ahead(v.st.slice(v.i+1,v.i+4).map(aud).filter(Boolean))}keep()}
/* Thanh các phần: phần đang học hiện tên, các phần khác hiện số, phần đã qua có dấu xong */
const partBar=(P,now)=>{const c=P.findIndex(p=>p[0]===now);return`<div class="pts" role="group" aria-label="Parts of this lesson">${P.map((p,i)=>`<button data-a="part" data-n="${i}" class="${i===c?'on':i<c?'d':''}" ${i===c?'aria-current="step"':''} aria-label="Part ${i+1} of ${P.length}: ${p[0]}" title="${p[0]}">${i<c?ic('check'):i===c?`${i+1}. ${p[0]}`:i+1}</button>`).join('')}</div>`};
/* Tab con trong mỗi phần. SUBS[tên phần]: các bộ tên tab, và hàm cho biết một bước thuộc tab số mấy (không trả gì: theo bước đứng trước).
   Tính từ chính các bước, nên bài dở từ bản cũ cũng có. Số tab chỉ tăng: câu hỏi lại chen giữa chừng thì thuộc tab đang học */
const isIdm=s=>!!s.id&&s.id.slice(0,2)!=='w:',SUBS={
 Words:l=>l.some(s=>s.k==='word')?[['Set 1','Set 2','Practice','Idioms'],(s,m)=>s.k==='word'?isIdm(s)?3:+(++m.w>4):['cz','fam','pv'].includes(s.t)?2:null]
  :[['Words','Idioms','Related','Phrasal verbs'],s=>s.t==='pv'?3:s.t==='fam'?2:+isIdm(s)],
 Conversation:()=>[['Listen','Read','Real speed'],s=>({cl:0,cv:1,fl:2,ft:2})[s.k]],
 Grammar:l=>l.some(s=>s.k==='gt')?[['Rule','Practice','Write'],s=>({gt:0,mc:1,wr:2})[s.k]]:[['Forms','Mistakes'],s=>+(s.t==='err')],
 'Listen and write':()=>[['Translate','Fill in','Full sentences'],s=>({wr:0,ti:1,dict:2})[s.k]],
 Listen:()=>[['Phrases','Dialogue','Short talk','Real story'],s=>({hi:0,dia:1,lis:2,ls:3})[s.k]],
 Dictation:()=>[['Dictation','Today’s words'],s=>+(s.k==='sum')],
 Practice:()=>[['Set 1','Set 2','Set 3'],(s,m)=>s.k==='hs'?m.h++:null],
 'Use it':()=>[['Reply','Choose','Dictation'],s=>s.k==='dict'?2:s.t==='rep'?0:1],
 'Key lines':()=>[['Conversation','Phrases'],s=>+(s.k!=='cv')],
 'Write it':()=>[['Sentences','Your turn'],s=>+(s.k==='rp'||s.k==='mis')]};
/* [tên, bước đầu tiên] của các tab trong phần đang học */
const subsOf=v=>{const c=v.st[v.i].sec,l=v.st.map((s,i)=>[s,i]).filter(x=>x[0].sec===c);if(!Object.hasOwn(SUBS,c))return[];const[N,f]=SUBS[c](l.map(x=>x[0])),m={w:0,h:0},r=[];let at=-1;
 for(const[s,i]of l){const n=Math.max(at,f(s,m)??0);if(n!==at){r.push([N[n],i]);at=n}}return r};
const subBar=v=>{const l=subsOf(v);if(l.length<2)return'';const c=l.findLastIndex(x=>x[1]<=v.i);return`<div class="sbt" role="group" aria-label="Steps in this part">${l.map(([t,i],k)=>`<button data-a="part" data-i="${i}" class="${k===c?'on':''}" ${k===c?'aria-current="step"':''}>${k<c?ic('check'):''}${t}</button>`).join('')}</div>`};
/* Mục lục đầu bài: tên phần, nội dung, số bước. Bấm để vào thẳng phần đó */
const partList=(v,w)=>{const P=partsOf(v);return P.length?`<div class="tip ptl"><h3>${P.length} parts. Tap one to jump in</h3>${P.map((p,i)=>`<button data-a="part" data-n="${i}"><i>${i+1}</i><span><b>${p[0]}</b><small>${w[p[0]]||''}</small></span><em>${p[2]} step${p[2]===1?'':'s'}</em></button>`).join('')}</div>`:''};
let stepAt=0,footK='';
/* Tiếng sẽ phát đầu tiên ở một bước */
const aud=s=>s.ak||s.say||s.aud||s.lk||s.ln||(s.c?ckey(CONV[s.c],CONV[s.c].l[0]):s.k==='way'?(w=>w.b||w.w[0])(wys(s.x))[0]:['dict','sp','wr'].includes(s.k)?s.en:s.k==='word'||s.k==='card'?(c=>c.pt?c.en:wkey(sayOf(c)))(CARD[s.id]):s.k==='sit'?s.b.q:s.k==='use'?bare(sitOf(s.x)[1]):'');
const cur=()=>view.les.st[view.les.i];
/* Mã bài: d ngày, c và m công sở, g ngữ pháp, h chủ đề hằng ngày, p mẫu câu, f cách nói nhanh, n cảnh nói thật, l nói dài, v hội thoại (vh11, vc5 …), s bài nghe đời sống của ngày đó */
const LID=/^([dcmgphfnls]|v[thcpd])\d+$/;
function finish(){const v=view.les,m=v.id.match(/^d(\d+)$/);if(v.fin)return;v.fin=1;if(LID.test(v.id))S.done[v.id]=Date.now();if(v.id[0]==='k')S.log['sk '+v.id.slice(1)]={t:Date.now()};if(m&&DAYBY[m[1]])words(+m[1]).concat(idioms(+m[1])).forEach(addCard);if(v.cards)v.cards.forEach(addCard);save(5)}
const QUIZ=['mc','wr','dict','ti'];
/* Câu đã bấm → bỏ qua mà chưa làm */
const isSk=x=>!!x.sk&&(x.k==='mc'?x.p==null:x.ok==null&&!x.r);
const wrongs=v=>uniq(v.st.filter(x=>(x.k==='mc'?x.p>0:x.ok===false)||isSk(x)&&[...QUIZ,'sp'].includes(x.k)),x=>JSON.stringify([x.id,x.h,x.q||x.en||x.op]));
/* Làm mới một câu hỏi cũ để làm lại */
const anew=x=>x.k==='mc'?{...x,sk:0,p:null,re:0,o:shuf(x.op.map((_,i)=>i))}:{...x,sk:0,sh:0,pl:0,m:null,e:'',v:'',r:null,ok:null};
/* Câu nói nhanh có hai cách viết, lấy cách khớp hơn */
const score2=(s,x)=>{const a=score(s.en,x),b=s.alt&&score(s.alt,x);return b&&b.pct>a.pct?b:a};
function reading(f){if(f?.seq)(async()=>{if(await say(f.seq[0])){const n=sayN;await new Promise(r=>setTimeout(r,320));if(n===sayN)say(f.seq[1])}})();else if(f?.say)say(f.say)}
Object.assign(A,{
 ln(){hush();noMic();const v=view.les;if(v.i<v.st.length-1){v.i++;if(v.st[v.i].k==='end'){finish();party()}les(true)}else A.lx()},
 skip(){cur().sk=1;A.ln()},
 /* Nhảy tới một phần. Câu bị nhảy qua mà chưa làm thì tính là bỏ qua, để cuối bài còn làm lại được */
 part({n,i}){const v=view.les,to=i?+i:partsOf(v)[n]?.[1];if(to===undefined||to===v.i)return;hush();noMic();v.st.slice(v.i,to).forEach(s=>{if([...QUIZ,'sp'].includes(s.k)&&(s.k==='mc'?s.p==null:s.ok==null&&!s.r))s.sk=1});v.i=to;les(true)},
 lb(){hush();noMic();if(view.les.i){view.les.i--;les(true)}},
 lx(){noMic();const v=view.les,h=v&&hkey(v.id);if(v&&!v.fin&&v.i>1&&!v.ex)S.log[h]={t:Date.now(),id:v.id,title:v.title,i:v.i,n:v.st.length};else if(v?.fin&&S.log[h]?.id===v.id)S.log[h]={t:Date.now(),id:''};if(v&&!v.fin&&!v.ex)try{localStorage.setItem(KEY+'-'+h,JSON.stringify(v))}catch{}view.les=null;save();les();draw()},
 half({n}={}){const k=n||'half';try{let v=JSON.parse(localStorage.getItem(KEY+'-'+k));if(v?.st)v.st=v.st.map(oldStep);v=sayOut(v);if(v?.v===LV&&v.id===S.log[k]?.id&&v.st.every(s=>STEP[s.k])){view.les=v;les(true);return}}catch{}const h=S.log[k];startId(h.id.replace(/^q/,''))},
 /* Học lại: cả bài với câu hỏi mới, chỉ câu hỏi, hoặc chỉ câu vừa sai */
 again({id}){const i=id||view.les?.id;if(!i)return;view.les=null;/^x/.test(i)?i==='xrv'?startReview():runDrill(i.slice(1)):startId(i.replace(/^q/,''))},
 quick({id}){startId(id);const v=view.les,st=v.st.filter(x=>QUIZ.includes(x.k));open('q'+id,v.title,[...st,{k:'end',d:0}]);view.les.ex=1;keep()},
 wrong(){const v=view.les,w=wrongs(v).map(anew);if(!w.length)return;open('xmis','My mistakes',[...w,{k:'end',d:0}]);view.les.ex=1;keep()},
 opt({n},el){const v=view.les,s=cur();if(s.p!=null)return;s.p=+n;const ok=s.p===0,at=el?.getBoundingClientRect();save(1);if(!ok){if(s.id)lapse(s.id);if((s.re||0)<2){const c={...s,p:null,re:(s.re||0)+1,o:shuf(s.o)};const end=v.st.findIndex((x,i)=>i>v.i&&(x.sec!==s.sec||!['mc','word','wr','dict','ti','use'].includes(x.k)));v.st.splice(Math.min(v.i+4,end<0?v.st.length:Math.max(end,v.i+1)),0,c)}}les();if(ok)burst(at);reading(s.fb)},
 dchk(_,el){const s=cur();s.v=$('#dv')?.value||s.v;if(!s.v.trim())return;const at=el?.getBoundingClientRect();s.r=score2(s,s.v);s.ok=s.r.pct>=90;if(!s.ok&&s.id&&s.r.pct<60)lapse(s.id);save(1);les();if(s.ok)burst(at);say(s.en)},
 dre(){const s=cur();s.ok=null;s.r=null;les();$('#dv')?.focus()},
 dvi(){const s=cur();s.vi^=1;les()},
 async dplay(){const s=cur(),L=dlg(s);if(s.on>=0){hush();s.on=-1;les();return}await saySeq(L.map(x=>x[1]),i=>{if(cur()!==s)return;s.on=i;les();if(i>=0)$$('#over .ln')[i]?.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})});if(view.les&&cur()===s&&s.on!==-1){s.on=-1;les()}},
 rhint(){const s=cur();s.sh=1;les()},
 lplay(){const s=cur();if(!au.paused&&s.pl){hush();s.pl=0;les();return}s.pl=1;s.hd=1;les();playTrack('L'+String(s.d).padStart(2,'0'),Math.max(1,s.sp),(i,f)=>{const b=$('#lp i');if(b)b.style.width=f*100+'%';$$('.rd [data-i]').forEach(e=>e.classList.toggle('on',+e.dataset.i===i))},()=>{s.pl=0;if(view.les&&cur()===s)les()})},
 lsp({n}){const s=cur();s.sp=+n;if(!au.paused)au.playbackRate=s.sp;les()},
 lq({q,n}){const s=cur();if(s.q[q].p!=null)return;s.q[q].p=+n;save(1);les()},
 mic2(_,el){const id=el.dataset.for,ta=$('#'+id),base=ta.value.trim();if(rec){rec.stop();return}listen({long:1,start:()=>{el.classList.add('on');const x=$('span',el);if(x)x.textContent='Tap to stop'},part:x=>{ta.value=(base?base+' ':'')+x;ta.dispatchEvent(new Event('input',{bubbles:true}))},done:x=>{ta.value=(base?base+' ':'')+x;ta.dispatchEvent(new Event('input',{bubbles:true}));reset()},fail:()=>reset()});const reset=()=>{el.classList.remove('on');const x=$('span',el);if(x)x.textContent='Speak'}},
 async mchk(){const s=cur();s.v=$('#mv').value;if(s.v.trim().split(/\s+/).length<8){toast('Say or write a bit more, at least a few sentences.');return}s.w=1;s.e='';les();try{s.r=await ask(`${COACH}\nTask given to the learner: ${s.m}\nLearner's answer (may be a speech transcript, so ignore missing punctuation):\n"""${s.v.slice(0,4000)}"""\nReturn JSON only: {"level":"CEFR level of this answer, e.g. B2+","good":"one specific thing done well, in simple English","fix":[{"bad":"exact words from the answer","good":"corrected or more natural version","why":"short reason in simple English"${FIXVI}}] (up to 5, most important first, empty if none),"better":"the learner's own answer, improved to natural C1 English: same ideas in the same order, their correct sentences kept, weak or wrong parts repaired, thin ideas developed a little","up":[{"en":"advanced word or phrase used in the better version","vi":"meaning in Vietnamese"}] (3 to 5)}`);s.r.sv=keepFix(s.r.fix);save(5)}catch(e){s.e=e.message}s.w=0;if(view.les&&cur()===s){les();$('#ai')?.scrollIntoView({block:'start',behavior:'smooth'})}},
 wd({w},el){const k=w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/gi,''),c=Object.values(CARD).find(c=>c.en.toLowerCase()===k);if(c){toast(`${c.en} ${c.ipa?'/'+c.ipa+'/ ':''}· ${c.vi}`);say(wkey(c.en));return}
  const p=el.closest('p,.ln')?.textContent||k,m=S.log['w '+k];if(m){toast(`${k} · ${m.x}`);say(wkey(k));return}toast(`${k} · asking Claude…`);say(wkey(k));ask(`Give the Vietnamese meaning of the English word or phrase "${k}" as used in this sentence: "${p.slice(0,400)}". Return JSON only: {"vi":"meaning in Vietnamese, at most 12 words, add part of speech"}`).then(r=>{const x=String(r.vi||'').slice(0,120);S.log['w '+k]={t:Date.now(),x};save();toast(`${k} · ${x}`)}).catch(e=>toast(e.message))}});
/* Hội thoại của một bước: s.c là hội thoại hoàn chỉnh, s.h là chủ đề hằng ngày, s.d là bài theo ngày. mineOf: vai của người học, sw là đổi vai */
const dlg=s=>s.c?CONV[s.c].l:s.h?EVD[s.h-1].d:DAYBY[s.d].l,mineOf=s=>s.c?(cvMe(CONV[s.c])==='B')===!s.sw?'B':'A':s.h?EVD[s.h-1].me:'B';
/* Mỗi lượt của người học: [câu trước đó, câu mẫu, nghĩa, cách nói khác, mã tiếng câu trước, mã tiếng câu mẫu] */
const wrapw=t=>esc(t).replace(/[A-Za-z][A-Za-z'’-]*(?:&#39;[a-z]+)?/g,(w,i,s)=>s[i-1]==='&'?w:`<span class="wtap" data-a="wd" data-w="${w}">${w}</span>`);

/* ---------- Mảnh vẽ chung của bài ---------- */
/* Một dòng từ: chữ, loại từ, phiên âm, nghĩa Anh, nghĩa Việt, nút nghe */
const trow=(en,ipa,pos,df,vi,say_,c='',p=pos)=>`<div class="w ${c}"><div><b class="t">${ttl(en)}</b>${pos?` <span class="pos">${esc(pos)}</span>`:''}${ipa?`<div class="ipa">/${esc(ipa)}/</div>`:''}${df?`<p class="df">${esc(df)}</p>`:''}${vi?`<p class="vn">${esc(vi)}</p>`:''}</div>${ax(ht(wordK(en),{v:vi,i:ipa,p}),pl(say_))}</div>`;
/* Từ liên quan (c.fam: [từ, loại từ, nghĩa, phiên âm, nhóm]) chia ba nhóm: 's' đồng nghĩa, 'a' trái nghĩa, không ghi là dạng từ khác */
const RELG=[['s','Synonyms'],['a','Opposites'],['','Word forms']];
const famSets=(c,cl='',on='')=>`<div class="fam3">${RELG.map(([g,h])=>{const l=(c.fam||[]).filter(f=>(f[4]||'')===g);return l.length?`<div class="${cl} fam fg${g}"><h3>${h}</h3>${l.map(f=>trow(f[0],f[3],posOf(f[1]),'',f[2],wkey(f[0]),f[0]===on?'on':'')).join('')}</div>`:''}).join('')}</div>`;
const famMore=c=>c.fam?.length?`<details class="gx"><summary>Synonyms, opposites, word forms (${c.fam.length})</summary>${famSets(c)}</details>`:'';
const sen=(en,vi)=>`<div class="sen"><p class="t">${hl(en)}</p>${vi?`<p class="vn">${esc(vi)}</p>`:''}${ax(ht(sentK(en),{v:vi}),pl(bare(en),'s','Play sentence'))}</div>`;
const fb=(ok,f)=>{const c=f.id&&CARD[f.id],x=c?.ex?.[f.e],st=f.id&&isSent(f.id);let b='';
 if(f.two)b=`<div class="two2">${f.two.map(([w,g],i)=>trow(w,PM[w]?.[1]||'',i?'the other word':'you heard this','',PM[w]?.[0]||'','us:'+w,i?'':'on','')).join('')}</div><p class="sm dim">The difference is /${esc(f.two[0][1])}/ and /${esc(f.two[1][1])}/. Tap each one to compare.</p>`;
 else if(c)b=(st?`${c.pt?`<p class="fmx">${esc(c.pt)}</p>`:''}${sen(c.ck||c.en,c.vi)}`:`<div class="mem">${trow(c.en,c.ipa,posOf(c.pos),c.df,c.vi,wkey(sayOf(c)))}${pvl(c)}</div>${f.fm?famSets(c,'',f.fm):''}${x?sen(x[0],x[1]):f.s?sen(...f.s):''}`);
 else if(f.s)b=sen(f.s[0],f.s[1]);
 else if(f.t)b=sen(f.t,f.vi||f.xv||'');
 if(f.fs)b+=fsLine(f.fs);
 return`<div class="fb ${ok?'y':'n'}"><div class="fh">${bird(ok?'right':'wrong')}<b>${ok?cheer():'Not quite'}</b></div>${b}${f.n?`<p class="sm">${esc(f.n)}</p>`:''}${f.gr?`<details class="gx"><summary>Show the full formula</summary><div class="row"><b class="grow">${esc(gob(f.gr).t)}</b>${ht('G:'+f.gr)}</div>${fmla(gob(f.gr).f)}${VLEG}</details>`:''}</div>`};
/* Chấm một câu tự viết: số phần trăm đúng, từ nào sai, câu đúng kèm nghĩa */
const dictFb=s=>{const c=s.id&&CARD[s.id];return`<div class="fb ${s.ok?'y':'n'}"><div class="fh">${bird(s.ok?'right':'wrong')}<b>${s.r.pct}% correct</b></div>${s.r.pct<100?`${marks(s.r)}<p class="sm dim">The underlined words are the ones you missed or typed differently.</p>`:''}${sen(s.ck||s.en,s.vi)}${s.fs?fsLine(s.fs):''}${c&&!isSent(s.id)?`<div class="mem">${trow(c.en,c.ipa,posOf(c.pos),c.df,c.vi,wkey(sayOf(c)))}</div>`:c?.pt?`<p class="fmx">${esc(c.pt)}</p>`:''}</div>`};
const CH=['Perfect!','You got it!','Nice one!','Spot on!','Quack-tastic!'];const cheer=()=>CH[view.les?.i%CH.length||0];
const blankq=q=>esc(q).replace('___','<span class="gap">&nbsp;</span>');
const opts=(s,a='opt',at='')=>`<div class="opt">${s.o.map(i=>`<button data-a="${a}" data-n="${i}" ${at} ${s.p!=null?'disabled':''} class="${s.p==null?'':i===0?'ok':i===s.p?'no':''}">${ttl(s.op[i])}</button>`).join('')}</div>`;
const box=(id,v,ph,wr)=>`<label class="vh" for="${id}">${ph}</label><textarea id="${id}" placeholder="${ph}">${esc(v)}</textarea>${wr||micBad?'':`<button class="sv" data-a="mic2" data-for="${id}">${ic('mic')}<span>Speak</span></button>`}`;
const review=r=>`<div class="tip" id="ai"><div class="row"><h3>Claude’s feedback</h3><span class="pos">Level ${esc(r.level||'')}</span></div>${r.good?`<p>${esc(r.good)}</p>`:''}${arr(r.fix).map(fixPair).join('')}${kept(r.sv)}${r.next?`<div class="note"><b>Next try:</b> ${esc(r.next)}</div>`:''}${r.better?`<div class="mem"><b>Your answer, improved</b><p>${wrapw(String(r.better))}</p>${ax(ht(sentK(r.better)),pl(String(r.better).slice(0,900)))}</div>`:''}${arr(r.up).length?`<h3>Phrases worth saving</h3>${arr(r.up).map(ups).join('')}`:''}</div>`;
const ups=u=>`<div class="w up"><div><b>${esc(u.en)}</b><p class="dim sm">${esc(u.vi)}</p></div>${ax(ht(wordK(u.en),{v:u.vi}),`<button class="pl s" data-a="kw" data-en="${esc(u.en)}" data-vi="${esc(u.vi)}" aria-label="Save to my cards">${ic(S.my[u.en]&&!S.my[u.en].x?'check':'mark')}</button>`)}</div>`;
const micbox=(a,heard='')=>`<div class="stage"><span class="eq l" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i style="--n:${n}"></i>`).join('')}</span><button class="mic" id="mic" data-a="${a}" aria-label="Tap and speak">${ic('mic')}</button><span class="eq" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i style="--n:${n}"></i>`).join('')}</span></div><p class="c dim sm" id="heard" aria-live="polite">${heard}</p>`;
/* Phrasal verb học như ngữ pháp (data/pv.js): dòng công thức ngắn, và bản có câu ví dụ nằm ngay trên thẻ từ */
const PSYM={N:'noun',Adj:'adjective',sb:'somebody','wh- clause':'what / how / why …'};
const ptok=s=>vtok(s).replace(/(^|[ (])(N|Adj|sb|wh- clause|clause)(?=$|[ )])/g,'$1<i class="v vx">$2</i>');
const pvl=c=>PV[c.en]?`<div class="pvl">${PV[c.en].f.map(x=>`<b>${ptok(x[0])}</b>`).join('')}</div>`:'';
const pvc=c=>{const p=PV[c.en];if(!p)return'';const t=p.f.map(x=>x[0]).join(' '),k=Object.keys(PSYM).filter(x=>new RegExp(`(^|[ (])${x}($|[ )])`).test(t));return`<div class="vcg"><h3>Grammar</h3>${p.f.map(([f,e,v])=>`<div class="vgr"><b>${ptok(f)}</b>${eg(e,v)}</div>`).join('')}${k.length?`<p class="vleg">${k.map(x=>`<span><i class="v vx">${x}</i> ${PSYM[x]}</span>`).join('')}</p>`:''}</div>`};
/* Công thức: tô màu dạng động từ. V0 nguyên mẫu, V-ing, V2 quá khứ, V3 phân từ */
const vtok=s=>esc(s).replace(/\b(V0|V-ing|V-s\/es|V2|V3|V)\b/g,m=>`<i class="v v${{V0:0,'V-s/es':0,'V-ing':1,V2:2,V3:3,V:9}[m]}">${m}</i>`);
const fmla=f=>`<div class="fms">${f.map(([a,b])=>`<div class="fr"><div>${a.split(/\s+;\s+/).map(x=>`<b>${vtok(x)}</b>`).join('')}</div><p class="sm">${esc(b)}</p></div>`).join('')}</div>`;
const VLEG=`<p class="vleg"><span><i class="v v0">V0</i> base form: go</span><span><i class="v v1">V-ing</i> going</span><span><i class="v v2">V2</i> past: went</span><span><i class="v v3">V3</i> past participle: gone</span></p>`;
const gbox=(g,k)=>`<div class="tip">${k?`<div class="row"><p class="grow">${esc(g.x)}</p>${ht('G:'+k)}</div>`:`<p>${esc(g.x)}</p>`}<h3>Full formula</h3>${fmla(g.f)}${VLEG}</div><div class="lst"><div class="tip exs"><h3>Examples</h3>${g.e.map(e=>eg(...e)).join('')}</div><div class="tip"><h3>Common mistake</h3><p class="bad">${esc(g.w[0])}</p><div class="row"><p class="good grow">${esc(g.w[1])}</p>${ps(g.w[1],WVI[g.w[1]]||'')}</div>${WVI[g.w[1]]?`<p class="dim sm">${esc(WVI[g.w[1]])}</p>`:''}<p class="dim">${esc(g.w[2])}</p></div></div>`;
const redo=id=>S.done[id]?`<div class="note row"><span class="grow">You finished this lesson before. Learn it again with new questions, or just take the quiz.</span>${sv('Quiz only','quick',{i:'pen',at:`data-id="${id}"`})}</div>`:'';

/* ---------- Vẽ từng loại bước ---------- */
const STEP={
 intro(s,v){const d=s.d,L=DAYBY[d];if(!L)return{b:`${say2('wave',`Day ${d}: review of week ${weekOf(d)}`,'No new words today. Let’s bring the week together.')}${redo('d'+d)}${partList(v,{Grammar:'Formulas and common mistakes',Words:'Mixed words, idioms, synonyms, and real situations','Listen and write':'Sentence building and dictation',Conversation:'A full conversation, then a scene at real American speed',...stSec(d)})}`,f:{t:'Start review'}};
  return{b:`${say2(d%7===1?'hatch':'wave',esc(L.t),esc(L.vi))}${redo('d'+d)}<div class="tip"><h3>After this lesson you can</h3><p>${esc(L.m)}</p></div>${partList(v,{Words:`8 words: ${L.w.map(w=>esc(w[0])).join(', ')}. 2 idioms: ${L.id.map(w=>esc(w[0])).join(', ')}`,Conversation:'Listen, then read',Grammar:esc(L.g.t),'Listen and write':'Dictation with new sentences',Listen:'A dialogue, then a listening with questions',...stSec(d)})}`,f:{t:S.done['d'+d]?'Learn again':'Start'}}},
 pi(s){const g=PAT[s.n-1];return{b:`${say2('wave',esc(g.t),esc(g.s))}${redo('p'+s.n)}<div class="tip"><h3>${g.i.length} patterns</h3>${g.i.map(x=>`<div class="li"><b>${esc(x[0])}</b><p class="dim sm">${esc(x[1])}</p></div>`).join('')}</div>`,f:{t:S.done['p'+s.n]?'Learn again':'Start'}}},
 word(s,v){const c=CARD[s.id],k=wkey(sayOf(c));if(c.pt)return{b:vcard({pos:'pattern',en:c.pt,k:c.en,r:'.75',vi:c.pv,n:v.i,h:ht(sentK(c.en),{v:c.vi}),more:`<div class="vcx"><p>${esc(c.en)}</p><p class="dim">${esc(c.vi)}</p></div>`}),go:()=>auto(c.en),f:{t:'Got it'}};
  return{b:`${vcard({pos:posOf(c.pos),en:c.en,ipa:c.ipa,k,df:c.df,vi:c.vi,c:c.pos==='idiom'?'idm':'',n:v.i,more:pvc(c)})}${(l=>l.length?`<div class="lst"><div class="tip exs"><h3>${l.length>1?'Examples':PV[c.en]?'One more example':'Example'}</h3>${l.map(e=>eg(e[0],e[1])).join('')}</div></div>`:'')(ex2(c))}${c.fam?.length?famSets(c,'tip'):''}`,go:()=>auto(k),f:{t:'Got it'}}},
 mc(s){const big=s.t==='hear',f=s.p==null?null:fb(s.p===0,s.fb);return{b:`${say2(s.p==null?(big?'listen':'think'):s.p===0?'cheer':'sad',esc(s.h),esc(s.sub||''))}${s.say&&big?`<div class="acc"><button class="pl big" data-a="say" data-t="${esc(s.say)}" aria-label="Listen again">${ic('play')}</button><button class="pl s" data-a="say" data-r=".7" data-t="${esc(s.say)}" aria-label="Slow">${ic('slow')}</button></div>`:''}${s.v||s.q?`<div class="tip">${s.tag?`<span class="pos" style="justify-self:start">${esc(s.tag)}</span>`:''}${s.v?`<p class="dim">${esc(s.v)}</p>`:''}${s.q?`<p class="good" style="font-size:20px;line-height:1.5">${blankq(s.q)}</p>`:''}</div>`:''}${s.ln?`<div class="ln"><div class="row"><p class="grow">${esc(s.ln)}</p>${ps(s.ln,s.lv||'',s.lk)}</div></div>`:''}${opts(s)}${f||''}`,see:1,go:()=>{if(s.p==null&&(big||s.ln))auto(big?s.say:s.lk||s.ln)},f:{t:s.p==null?'Choose one':'Continue',dis:s.p==null,skip:s.p==null}}},
 gt(s,v){const g=gob(s.g);return{b:`${say2('read',esc(g.t),'Grammar')}${v.i?'':redo(s.g)}${gbox(g,s.g)}`,f:{t:'Practice it'}}},
 dict(s){const dn=s.ok!==null;return{b:`${say2(dn?s.ok?'cheer':'think':'listen',s.ak?'Write what they really said':'Listen and write',s.ak?'Full words or short forms, both are right':'Play it as many times as you like')}<div class="acc"><button class="pl big" data-a="say" data-t="${esc(s.ak||s.en)}" aria-label="Listen">${ic('play')}</button><button class="pl big s" data-a="say" data-r=".75" data-t="${esc(s.ak||s.en)}" aria-label="Slow">${ic('slow')}</button></div><label class="vh" for="dv">What you hear</label><textarea id="dv" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type what you hear" ${dn?'disabled':''}>${esc(s.v)}</textarea>${dn?`${dictFb(s)}${s.ok?'':sv('Write it again','dre',{i:'retry'})}`:''}`,see:1,go:()=>auto(s.ak||s.en),f:dn?{}:{t:'Check',a:'dchk',i:'check',skip:1}}},
 dia(s){const L=dlg(s),w=mineOf(s);return{b:`${say2('listen','Dialogue','Tap a line to hear it. Hold a word to see its meaning')}<div class="acc"><button class="pl wide" data-a="dplay">${ic(s.on>=0?'stop':'head')}<span>${s.on>=0?'Stop':'Play all'}</span></button>${sv(s.vi?'Hide meaning':'Show meaning','dvi',{i:'eye'})}</div>${L.map((l,i)=>`<div class="ln ${l[0]===w?'me':''} ${s.on===i?'on':''}"><div class="row"><p class="grow">${wrapw(l[1])}</p>${ps(l[1],l[2])}</div>${s.vi?`<p class="dim sm">${esc(l[2])}</p>`:''}</div>`).join('')}`,f:{}}},
 lis(s){const L=DAYBY[s.d].lis,all=s.q.every(q=>q.p!=null);return{b:`${say2('listen',esc(L.t),all?'Now read the script. Tap any word to see its meaning':'Listen first, answer two questions, then read the script')}<div class="tip"><div class="row"><button class="pl big" data-a="lplay" aria-label="${s.pl?'Stop':'Play the audio'}">${ic(s.pl?'stop':'play')}</button><div class="grow lst"><div class="bar" id="lp" style="border-color:var(--soft);background:var(--soft)"><i style="width:0"></i></div><div class="seg" style="background:var(--soft)">${[[1,'Normal'],[1.2,'Fast']].map(([n,x])=>`<button data-a="lsp" data-n="${n}" aria-pressed="${Math.max(1,s.sp)===n}">${x}</button>`).join('')}</div></div></div></div>${L.q.map((q,j)=>`<h3>${esc(q[0])}</h3>${opts({op:q.slice(1),o:s.q[j].o,p:s.q[j].p},'lq',`data-q="${j}"`)}`).join('')}${all?`<div class="tip rd">${L.s.map((x,i)=>`<p data-i="${i}">${wrapw(x)}</p>`).join('')}</div>`:''}`,f:{dis:!all,t:all?'Continue':'Answer both questions first',skip:!all}}},
 mis(s){return{b:`${say2(s.r?'right':s.wr?'write':'speak',s.wr?'Your turn: write':'Your turn: speak',esc(s.m))}${box('mv',s.v,s.wr?'Write your answer in English':'Speak or type your answer in English',s.wr)}${s.w?grading:btn(s.r?'Check again':'Check with Claude','mchk',{i:'chat',g:!!s.r})}${s.e?`<div class="note">${esc(s.e)}</div>`:''}${s.r?review(s.r):''}`,f:{t:s.r?'Continue':'Skip this time'}}},
 sum(s){const L=DAYBY[s.d];return{b:`${say2('read','Today’s words','They go into your review cards and come back tomorrow')}<div class="tip">${words(s.d).map(id=>wrow(id)).join('')}</div><div class="lst"><div class="tip"><h3>Idioms</h3>${idioms(s.d).map(id=>wrow(id)).join('')}</div><div class="tip"><h3>${esc(L.g.t)}</h3>${fmla(L.g.f)}</div></div>`,f:{t:'Finish lesson'}}},
 end(s,v){const q=v.st.filter(x=>x.k==='mc'&&!x.re&&!isSk(x)),ok=q.filter(x=>x.p===0).length,w=wrongs(v),nk=w.filter(isSk).length;return{b:`${say2(streak()>1&&!v.ex?'fire':'win','All done!',`${q.length?`${ok} of ${q.length} right the first time`:'You reached the end'}${nk?`, ${nk} skipped`:''}`)}<div class="won">${ic('star')}${(n=>`<b>${n}</b> star${n===1?'':'s'} earned`)(v.st.filter(x=>x.k==='mc'?x.p===0&&!x.re:x.ok===true).length)}</div>
  <div class="x2">${btn('Learn again','again',{i:'retry',g:1})}${btn(w.length?`${nk?'Missed or skipped':'My mistakes'} (${w.length})`:nk?'Nothing to redo':'No mistakes!','wrong',{i:w.length?'pen':'heart',g:1,dis:!w.length})}</div>
  ${w.length?`<div class="tip"><h3>Look at these again</h3>${uniq(w,x=>x.id&&CARD[x.id]?CARD[x.id].en:x.fb?.two?x.fb.two[0][0]:bare(x.fb?.s?.[0]||x.en||x.q||x.h)).slice(0,8).map(x=>x.id&&CARD[x.id]?wrow(x.id):(t=>t?trow(t[0],'','','',t[1],t[2]||t[0]):'')(x.fb?.two?[x.fb.two.map(y=>y[0]).join(' / '),x.fb.two.map(y=>PM[y[0]]?.[0]).join(' / '),'us:'+x.fb.two[0][0]]:x.fb?.s||(x.en?[x.en,x.vi]:null))).join('')}</div>`:''}${sayTip(v.id)}<div class="note">${streak()>1?`${streak()}-day streak! `:''}${v.ex?'Every round brings new questions.':sayLes(v.id)?'Say it again tomorrow. It gets easier every time.':'Tomorrow, open Review before the next lesson.'}</div>`,f:{t:'Back to home',a:'lx',i:'check'}}}};
const wrow=(id,more='')=>{const c=CARD[id];return trow(c.en,c.ipa,posOf(c.pos),c.df,c.vi,wkey(sayOf(c)))+pvl(c)+more};
function startId(id){if(id[0]==='k'){/* phần nói của một bài: dựng cả bài rồi chỉ giữ bước nói, không tính là đã gặp câu nghe chép và không thêm thẻ */const fr=S.log.fr;saying=1;try{startId(id.slice(1))}finally{saying=0}if(view.les)delete view.les.cards;if(fr)S.log.fr=fr;else delete S.log.fr;return}const n=+id.slice(1);if(id[0]==='f')return open(id,ltitle(id),fastLesson(n-1));if(id[0]==='n')return open(id,FSC[n-1].t,[...sceneSteps(n-1),{k:'end',d:0}]);if(id[0]==='l')return open(id,LONG[n-1].t,longLesson(n-1));if(id[0]==='s')return open(id,STORY[n].t,[...stSteps(n),{k:'end',d:0}]);if(id[0]==='d')open(id,`Day ${n}`,isRev(n)?reviewLesson(n):dayLesson(n));else if(id[0]==='g')open(id,GRX[n-1].t,gramLesson(n));else if(id[0]==='v')open(id,cvT(id.slice(1)),convLesson(id.slice(1)));else if(id[0]==='h'){const[st,c]=topicLesson(n);open(id,EVD[n-1].t,st);view.les.cards=c}else if(id[0]==='p'){const[st,c]=patLesson(n);open(id,PAT[n-1].t,st);view.les.cards=c}else startWork(id)}
