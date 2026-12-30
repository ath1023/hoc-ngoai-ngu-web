/* Trang Course: 12 tuần (bài chính và bài thêm cùng chủ đề), và các mục tiêu riêng: Everyday, Work, Grammar, IELTS */
/* XWK: bài thêm thuộc tuần nào */
/* Bài nói dài (l) nằm ở tab Speak, nên không tính là bài thêm của tuần */
const XTRA=EXTRA.map(l=>l.filter(id=>id[0]!=='l'));
const XWK={};XTRA.forEach((l,w)=>l.forEach(id=>XWK[id]=w+1));
/* Bài thêm chia theo loại: [tên, mã, biểu tượng] */
const XKIND=[['Everyday English',/^h/,'chat'],['Grammar',/^g/,'gram'],['Real-life listening',/^[fn]/,'head'],['Sentence patterns',/^p/,'list'],['Conversations',/^vt/,'chat'],['At work',/^[cm]/,'bag']];
/* Bài thêm kế tiếp: đổi loại luân phiên trong tuần đang học, hết thì lấy ở tuần khác */
const xOrder=l=>{const q=XKIND.map(k=>l.filter(id=>k[1].test(id))),o=[];while(q.some(x=>x.length))q.forEach(x=>x.length&&o.push(x.shift()));return o};
const nextX=w=>{for(const l of[XTRA[w-1],...XTRA]){const id=xOrder(l).find(x=>!S.done[x]);if(id)return id}return''};
const xName=id=>ltitle(id).replace(/^(Grammar|Everyday|Conversation|Fast speech|Real scene|Long talk): /,'');
const folder=(op,t,s,b,c='')=>`<details class="gd ${c}" ${op?'open':''}><summary><b>${t}</b><small>${s}</small></summary><div>${b}</div></details>`;
const nDone=l=>l.filter(x=>S.done[x]).length;
/* Một tuần: bài chính đi theo thứ tự, rồi bài thêm cùng chủ đề, không bắt buộc */
function weekBox(w,d){const ds=Array.from({length:7},(_,i)=>(w-1)*7+i+1),ids=ds.map(x=>'d'+x),X=XTRA[w-1],n=nDone(ids);
 return folder(weekOf(d||1)===w,`${n===7?ic('check'):''}Week ${w}: ${esc(ENW[w-1])}`,`${n}/7 days. ${esc(WEEKS[w-1].sub)}`,
  `<h3 class="gh">Main lessons</h3>${ds.map(x=>stop('d'+x,x,dname(x),isRev(x)?'Grammar, words, listening':DAYBY[x].vi,x===d,chips('d'+x))).join('')}
  ${folder(0,'Extra for this week',`Optional. ${nDone(X)}/${X.length} done, same theme`,XKIND.map(([t,re,i])=>{const l=X.filter(id=>re.test(id));return l.length?`<h3 class="gh">${t}</h3>${l.map(id=>stop(id,ic(i),xName(id),'')).join('')}`:''}).join(''),'xtr')}`,'wk')}
T.path=()=>{const k=view.sub_p||'w',d=nextD(),c=nextC();let b='';const seq=(p,n)=>Array.from({length:n},(_,i)=>p+(i+1)),of=(p,n)=>`${nDone(seq(p,n))}/${n} done`;
 const H={w:['wave','Course','12 weeks, one lesson a day'],h:['speak','Everyday English',`${EVD.length} topics. Listen, then practice`],c:['boss','Talk to your boss','30 days with audio and exercises'],x:['read','Grammar','Grammar points and sentence patterns'],i:['card','IELTS Academic','Practice by skill, or take a full test']}[k];
 if(k==='w')b=STG.map((s,si)=>{const ws=[1,2,3,4].map(j=>si*4+j),ids=ws.flatMap(w=>seq('d',LAST).slice((w-1)*7,w*7)),on=ws.includes(weekOf(d||1));return folder(on,`${s[0]}: weeks ${ws[0]} to ${ws[3]}`,`${s[1]}. ${nDone(ids)}/28 days`,ws.map(w=>weekBox(w,d)).join(''),'stg')}).join('');
 if(k==='h')b=dayPath();
 if(k==='c')b=`<div class="cols two2c"><div>${grp('bag','30 days',of('c',30),['1','2','3','4'].map(w=>{const l=WORK.days.filter(x=>x.w===w);return folder(WORK.days[(c||1)-1].w===w,`Week ${w}`,`${l.filter(x=>S.done['c'+x.d]).length}/${l.length} days. ${esc(l[0].goal)}`,l.map(x=>stop('c'+x.d,x.d,ENC[x.d-1],x.b[0]?.k==='core'?x.b[0].i[0][0]:x.rp||'Review the week so far',x.d===c,chips('c'+x.d))).join(''))}).join(''))}</div><div>${grp('star','Extra work topics',of('m',WORK.more.length),WORK.more.map((m,i)=>stop('m'+(i+1),i+1,ENM[i],m.s)).join(''))}</div></div>`;
 if(k==='x')b=`<div class="cols two2c"><div>${grp('book','Grammar points',of('g',GRX.length),uniq(GRX.map(g=>g.c),x=>x).map(g=>{const l=GRX.map((x,i)=>[x,i+1]).filter(x=>x[0].c===g);return folder(0,esc(g),`${l.filter(x=>S.done['g'+x[1]]).length}/${l.length} done`,l.map(([x,n])=>stop('g'+n,n,x.t,x.x)).join(''))}).join(''))}</div><div>${grp('heart','Sentence patterns',of('p',PAT.length),PAT.map((p,i)=>stop('p'+(i+1),i+1,p.t,p.s,0,chips('p'+(i+1)))).join(''))}</div></div>`;
 if(k==='i')b=iePath();
 return`${hero(...H,segm('subp',k,[['w','Weeks'],['h','Everyday'],['c','Work'],['x','Grammar'],['i','IELTS']]))}<div class="in">${b}</div>`};
