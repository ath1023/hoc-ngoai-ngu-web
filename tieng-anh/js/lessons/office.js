/* Bài học công sở (c1 đến c30, m1 đến m9): mỗi bài là một tình huống. Nghe trước, nhặt câu, chọn cách đáp, tự viết, rồi nghe chép.
   Không có bước nói. Phần nói của các bài này mở từ tab Speak và vẫn dựng ở work.js */
/* Phần câu, từ của bài: bảng dài chia nhỏ. Bỏ bảng đã có tình huống (WAYS) và loại có bước riêng (core, sit, fix, tpl) */
const officeParts=id=>wk(id).b.flatMap((b,n)=>{if(!['voc','tbl','list','grp','frm'].includes(b.k)||WAYS[`${id}.${n}`])return[];
 const L=b[BKEY[b.k]],z=PART[b.k],pn=Math.ceil(L.length/z);return Array.from({length:pn},(_,p)=>({key:`${id}.${n}.${p}`,n,...(pn>1?{a:p*z,z:(p+1)*z,p:p+1,pn}:{})}))});
/* Phần chưa gặp trước, đúng thứ tự trong bài; gặp hết rồi thì tới phần gặp lâu nhất */
const inTurn=(key,ids,n)=>{const u=new Map((S.log[key]?.u||[]).map((x,i)=>[x,i+1])),p=[...ids].sort((a,b)=>(u.get(a)||0)-(u.get(b)||0)).slice(0,n);p.forEach(x=>u.delete(x));S.log[key]={t:Date.now(),u:[...u.keys(),...p].slice(-900)};return p.sort((a,b)=>ids.indexOf(a)-ids.indexOf(b))};
const viOf=t=>WVI[t]||WVN[t]||CARD['s:'+t]?.vi||'';
const sitsOf=w=>w.b.filter(b=>b.k==='sit'),fixOf=w=>w.b.filter(b=>b.k==='fix').flatMap(b=>b.i.map(r=>[b,r]));
const waysOf=id=>Object.keys(WAYS).filter(k=>k.startsWith(id+'.')),wayIds=k=>WAYS[k].map((_,i)=>k+'.'+i);
/* Câu của người học trong các hội thoại công sở khác, để làm đáp án sai */
const turnPool=k=>Object.keys(CONV).filter(x=>x[0]==='c'&&x!==k).flatMap(x=>cvMine(CONV[x]).map(([l])=>l[1])).filter(t=>nw(t)>=5&&nw(t)<=22&&!GENR.test(t));
Object.assign(Q,{
 /* Sếp nói một câu trong hội thoại, chọn câu đáp */
 turn:(k,i)=>{const d=CONV[k],p=d.l[i-1],x=d.l[i];return mc({t:'rep',h:'What would you say?',sub:'Choose the reply that fits',ln:p[1],lv:p[2],lk:ckey(d,p),op:[x[1],...cut(turnPool(k),2)],fb:{s:[x[1],x[2]],say:ckey(d,x)}})},
 lineHear:(k,i)=>{const d=CONV[k],x=d.l[i];return mc({t:'hear',h:'Listen. What does it mean?',sub:'Tap play to hear it again',say:ckey(d,x),op:[x[2],...cut(d.l.filter(y=>y!==x),2).map(y=>y[2])],fb:{s:[x[1],x[2]],say:ckey(d,x)}})},
 /* Đoán nghĩa cụm từ trong câu trước khi học */
 guess:(id,pool)=>{const c=CARD[id],x=c.ex?.[0];return x?mc({t:'gs',h:'What does it mean here?',sub:`Guess the meaning of “${sayOf(c)}”`,ln:bare(x[0]),lv:x[1],op:[c.vi,...others(id,pool,2,y=>y.vi)],fb:{id,e:0,say:bare(x[0])},id}):Q.hear(id,pool)}});
const turnIds=k=>cvMine(CONV[k]).map(([,i])=>[k,i]);
/* Tự viết câu trả lời rồi so với câu mẫu. ln: câu người kia nói; bad: câu cộc cần viết lại; w: [câu mẫu, nghĩa, nhãn] */
const rp=o=>({k:'rp',v:'',ok:null,sh:0,r:null,...o});
const rpSit=b=>rp({t:b.t,ln:b.q,lv:viOf(b.q),pre:b.y||'',w:b.r.map(([l,e])=>[e,viOf(e),l])});
const rpWay=x=>{const s=wys(x);return rp({t:s.t,...(s.b?{ln:s.b[0],lv:s.b[1]}:{}),...(s.x?{bad:s.x}:{}),why:s.n||'',w:s.w.map(w=>[w[0],w[1]])})};
const rpFix=r=>rp({t:'Make it polite',bad:r[0],why:r[1],w:segs(r[2]).map(t=>[t,viOf(t)])});
const rpTurn=(k,i)=>{const d=CONV[k],p=d.l[i-1],x=d.l[i];return rp({t:cvT(k),ln:p[1],lv:p[2],lk:ckey(d,p),w:[[x[1],x[2]],...(x[3]||[])]})};
STEP.rp=s=>({b:`${say2(s.sh?'right':s.ln?'boss':'write',esc(s.t),s.sh?s.v?'Compare your reply with these':'Read the answers, then try it next time':s.bad&&!s.ln?'This sounds too direct. Write a better version':s.ln?'Read the message and write your reply':'What would you write?')}${s.pre?`<div class="ln me"><p>${esc(s.pre)}</p></div>`:''}${s.ln?`<div class="ln"><div class="row"><p class="grow">${esc(s.ln)}</p>${ps(s.ln,s.lv,s.lk)}</div>${s.sh&&s.lv?`<p class="dim sm">${esc(s.lv)}</p>`:''}</div>`:''}${s.bad?`<div class="tip"><p class="dim sm">Too direct</p><p class="bad">${esc(s.bad)}</p>${s.why?`<p class="dim sm">${esc(s.why)}</p>`:''}</div>`:s.sh&&s.why?`<div class="note">${esc(s.why)}</div>`:''}${s.sh?`${s.v?`<div class="ln me"><p>${esc(s.v)}</p></div>`:''}<div class="tip wys">${s.w.map(([e,v,l])=>`<div class="wy"><div>${l?`<small class="dim">${esc(l)}</small>`:''}<p><b>${esc(e)}</b></p>${v?`<p class="dim sm">${esc(v)}</p>`:''}</div>${ps(e,v,'','up')}</div>`).join('')}</div>${s.v?s.w8?grading:s.r?review(s.r):sv('Check mine with Claude','rpai',{i:'chat'}):''}${s.e?`<div class="note">${esc(s.e)}</div>`:''}`:box('rv',s.v,'Write your reply in English',1)}`,
 go:()=>{if(!s.sh&&s.ln)auto(s.lk||s.ln)},f:s.sh?{}:{t:'Compare',a:'rpsh',i:'eye',skip:1}});
Object.assign(A,{
 rpsh(){const s=cur();s.v=$('#rv')?.value.trim()||'';s.sh=1;if(s.v)s.ok=true;save(1);les(true)},
 async rpai(){const s=cur();s.w8=1;s.e='';les();try{s.r=await ask(`${COACH}\nWorkplace writing practice. The learner is a QA engineer in an international team. Situation: ${s.t}. ${s.ln?`The other person wrote: "${s.ln}"`:''}${s.bad?` The learner had to rewrite this blunt line politely: "${s.bad}"`:''}\nThe learner wrote: """${s.v.slice(0,1500)}"""\nJudge grammar, naturalness, politeness and completeness for this situation. Return JSON only: {"level":"CEFR level of the reply","good":"one specific strength, in simple English","fix":[{"bad":"exact words","good":"better version","why":"short reason in simple English"${FIXVI}}] (up to 4),"better":"the learner's own reply, corrected and completed: keep their idea and their words where they are right, and add only what is missing for this situation, 1-3 sentences","up":[{"en":"useful phrase from it","vi":"meaning in Vietnamese"}] (2 to 3)}`);s.r.sv=keepFix(s.r.fix)}catch(e){s.e=e.message}s.w8=0;if(view.les&&cur()===s)les()}});

/* Một phần câu, từ: đọc và nghe, rồi luyện ngay 2 đến 4 câu */
function partSteps(id,p,cards){const b=wk(id).b[p.n],L=b[BKEY[b.k]],l=p.a==null?L:L.slice(p.a,p.z),st=[{k:'blk',id,...p}];
 if(b.k==='voc'){const ids=l.map(x=>'k:'+x[0]),all=L.map(x=>'k:'+x[0]);cards.push(...ids);const s=shuf(ids);
  st.push(...[Q.cz,Q.hear,Q.ty].map((f,i)=>s[i]&&(f(s[i],all)||Q.pick(s[i],all))),...(CONV[id]?[]:cut(ids.map(Q.pv).filter(Boolean),1)))}
 else{const ids=cut(phrases(l),2).map(t=>'s:'+t);cards.push(...ids);ids.forEach((x,i)=>st.push((i?Q.pick:Q.hear)(x,allp??=ALLP())))}
 return st.filter(Boolean)}
/* Tình huống có nhiều cách nói: chọn trước, rồi xem các cách nói khác */
const wayTry=(x,cards)=>{const s=wys(x);cards.push('s:'+s.w[0][0]);const q=s.x?Q.wx(x):Q.wr(x);q.fb.n=[s.x&&`Too direct: “${s.x}”`,s.n].filter(Boolean).join(' ');return[q,{k:'way',x,v:'',r:null,m:{},sh:1,rd:1,all:1}]};
/* Câu ngắn trong thẻ của bài để nghe chép, khi chưa có câu mới nào hợp */
const cardDict=(cards,n)=>cut(uniq(cards,x=>x).map(id=>{const c=CARD[id],x=isSent(id)?[c.en,c.vi]:c?.ex?.[0];return x&&!/[…\[]/.test(x[0])&&nw(bare(x[0]))<=14?Q.dict(bare(x[0]),x[1],id):null}).filter(Boolean),n);

function officeSteps(id,cards){const w=wk(id),n=+id.slice(1),day=id[0]==='c',st=[{k:'wi',id,sec:''}],put=(sec,...l)=>st.push(...part_(l.filter(Boolean),sec)),W=WORK.days;
 const heard=k=>{const ks=FRESH[id]?[id]:Object.keys(FRESH).filter(x=>x[0]==='c'&&(day?+x.slice(1)<n:S.done[x])),l=fresh_(ks,k).map(Q.fd);return[...l,...cardDict(cards,k-l.length)]};
 /* Ôn tuần và bài kiểm tra: một loạt tin nhắn của sếp */
 if(day&&(n%7===0||n===29)){const ds=W.slice(n>28?0:n-7,n-1),ks=ds.map(d=>'c'+d.d).filter(k=>CONV[k]),core=ds.flatMap(d=>d.b.filter(b=>b.k==='core').flatMap(b=>b.i)),voc=ds.flatMap(d=>d.b.filter(b=>b.k==='voc').flatMap(b=>b.i.map(x=>'k:'+x[0]))),tk=cut(ks.flatMap(turnIds),n===29?6:5),ss=cut(ds.flatMap(sitsOf),n===29?3:2);
  ss.forEach(b=>cards.push(...phrases([b.r]).slice(0,1).map(t=>'s:'+t)));
  if(n===29)put('Listen',...cut(ks,3).map(k=>Q.lineHear(k,cut(CONV[k].l.map((_,i)=>i),1)[0])),...cut(ks,2).map(k=>Q.cg(k,cut(CONV[k].l.map((_,i)=>i),1)[0])));
  put('Messages from your boss',...tk.slice(0,-1).map(x=>Q.turn(...x)),...ss.map(rpSit),...(ss.length<2?[rpTurn(...tk.at(-1))]:[]));
  if(n!==29)put('Key lines',...cut(core,3).map(coreQ),...cut(voc,3).map((x,i)=>[Q.cz,Q.def,Q.hear][i](x,voc)),...cut(ds.flatMap(fixOf),2).map(x=>politeQ(...x)),...waysOf(id).flatMap(k=>rot('wy',wayIds(k),1).flatMap(x=>wayTry(x,cards))));
  put('Wrap up',...heard(3));return st}
 if(id==='c30'){const core=cut(W.flatMap(d=>d.b.filter(b=>b.k==='core').flatMap(b=>b.i)),4);
  put('Key lines',...core.map(coreQ));put('Write it',...cut(W.flatMap(sitsOf),1).map(rpSit),{k:'mis',wr:1,m:'Write down the 10 English sentences you’ll use most with your boss, one per line. Claude will make them sound more natural.',v:'',r:null});put('Wrap up',...heard(3));return st}
 const conv=CONV[id],core=w.b.filter(b=>b.k==='core').flatMap(b=>b.i),wk_=waysOf(id),rep=wk_.filter(k=>WREP.includes(k)),ways=rot('wy',wk_.filter(k=>!WREP.includes(k)).flatMap(wayIds),3),tpl=w.b.findIndex(b=>b.k==='tpl');
 const parts=officeParts(id),pick=inTurn('wp',parts.map(p=>p.key),conv?wk_.length?1:2:wk_.length?1:3).map(k=>parts.find(p=>p.key===k)),learn=pick.flatMap(p=>partSteps(id,p,cards));
 core.forEach(x=>cards.push('s:'+x[0]));
 /* 1. Tình huống: nghe hội thoại. Bài không có hội thoại thì mở bằng một tình huống, hoặc đoán nghĩa trong câu */
 const [cl,cv]=conv?cvSteps(id):[],tried=conv?[]:ways.splice(0,1);
 if(conv)put('Situation',cl);
 else if(tried.length)put('Situation',...tried.flatMap(x=>wayTry(x,cards)));
 else if(cards.length&&!rep.length){const pool=cards.slice();put('Situation',...cut(pool,2).map(x=>isSent(x)?Q.hear(x,allp??=ALLP()):Q.guess(x,pool)))}
 /* 2. Câu đáng nhớ */
 const ci=w.b.findIndex(b=>b.k==='core');
 put('Key lines',cv,ci>=0?{k:'blk',id,n:ci}:null,...cut(core,2).map(coreQ),...learn,...rep.flatMap(k=>inTurn('wp',wayIds(k),1).flatMap(x=>{const s=wys(x),t=cut(s.w.filter(y=>nw(y[0])<=16),1)[0];return[{k:'way',x,v:'',r:null,m:{},sh:1,rd:1,all:1},t&&Q.dict(t[0],t[1])]})),...(id==='m9'?Array.from({length:5},mpQ):[]));
 /* 3. Chọn cách đáp. Một tình huống để dành cho phần tự viết */
 const fx=cut(fixOf(w),3),own=ways.length>1||ways.length&&!sitsOf(w).length?ways.pop():null;
 put('Pick a reply',...(conv?cut(turnIds(id),2).map(x=>Q.turn(...x)):[]),...ways.flatMap(x=>wayTry(x,cards)),...fx.slice(0,2).map(x=>politeQ(...x)),...cut(w.b.flatMap(meanQ),2));
 /* 4. Tự viết */
 const wr=[...sitsOf(w).slice(0,1).map(rpSit),...(own?[rpWay(own)]:[]),...(fx[2]?[rpFix(fx[2][1])]:[])].slice(0,2);if(!wr.length&&conv)wr.push(rpTurn(...cut(turnIds(id),1)[0]));
 const gap=conv?shuf(conv.l.map((_,i)=>i)).map(i=>Q.cg(id,i)).find(Boolean):null,sen=conv?null:cut(cards.map(x=>CARD[x]).map(c=>c.ex?.[0]?[bare(c.ex[0][0]),c.ex[0][1]]:[c.en,c.vi]).filter(hardOK),1)[0];
 put('Write it',gap,sen&&Q.hard(...sen),...wr,...(tpl>=0?[{k:'blk',id,n:tpl},{k:'mis',wr:1,m:`Write your own version of "${w.b[tpl].t}". Replace the words in brackets with your real work.`,v:'',r:null}]:[]));
 /* 5. Chốt bài */
 put('Wrap up',...heard(2));return st}
/* Dòng giải thích từng phần ở màn đầu bài */
const OFSEC={Situation:'See what is going on first',Listen:'Lines from the last four weeks','Key lines':'The few sentences worth keeping','Messages from your boss':'Reply to one message after another','Pick a reply':'Choose what fits, and see why','Write it':'Write your own answer, then compare','Wrap up':'Listen and write'};
