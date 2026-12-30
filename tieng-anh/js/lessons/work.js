/* Lộ trình "Giao tiếp với sếp 30 ngày" và các chuyên đề, lấy từ tài liệu người học đã soạn (data/work.js). Bảng nào có trong WAYS thì học bằng tình huống và nhiều cách trả lời (conv.js) thay vì chỉ đọc */
const WLAB={core:'Key sentences',voc:'Vocabulary',fix:'Blunt to polite',tbl:'Phrase table',sit:'Situation',frm:'Speaking frame',list:'Remember',grp:'Ready-to-use lines',tpl:'Model text'};
const wk=id=>id[0]==='c'?WORK.days[+id.slice(1)-1]:WORK.more[+id.slice(1)-1];
const segs=t=>t.split(/\s+·\s+|\s*→\s*/).map(x=>x.trim()).filter(Boolean);
/* Câu tiếng Anh có bản đọc thì bấm vào là nghe */
const ens=t=>{const p=t.replace(/^— /,'');const m=WVI[p]||WVN[p],v=m?`<small>${esc(m)}</small>`:'';return AT.has(h36(p))?`<div class="enr"><button class="ens" data-a="say" data-t="${esc(p)}"><span>${esc(t)}${v}</span></button>${ht(sentK(p),{v:m})}</div>`:`<p>${esc(t).replace('[V]','V0 (base form)').replace('[V-ed]','V2 (past)')}</p>${m?`<p class="dim sm">${esc(m)}</p>`:''}`};
/* "nhãn‖câu": nhãn là lời dặn, phần sau là câu tiếng Anh để nghe */
const lab=t=>{const m=t.match(/^([^‖]*‖|\([^)]*\)) ?"?(.+?)"?$/);return m?[m[1].replace('‖',':'),m[2]]:['',t]};
const lines=t=>{const[l,e]=lab(t);return(l?`<p class="dim sm">${esc(l)}</p>`:'')+segs(e).map(ens).join('')};
const BLK={
 core:b=>`<div class="tip exs">${b.i.map(([e,v])=>eg(e,v)).join('')}</div>`,
 voc:b=>`<div class="tip">${b.i.map(([w])=>{const c=CARD['k:'+w],x=c.ex[0];return trow(w,c.ipa,'',c.df,c.vi,wkey(sayOf(c)))+pvl(c)+(x?`<div class="x">${ens(bare(x[0]))}${x[1]&&!WVI[bare(x[0])]?`<p class="dim sm xv">${esc(x[1])}</p>`:''}</div>`:'')}).join('')}</div>`,
 fix:b=>b.i.map(([a,w,g])=>`<div class="tip"><p class="bad">${esc(a)}</p><p class="dim sm">${esc(w)}</p>${lines(g)}</div>`).join(''),
 tbl:b=>b.r.map(r=>{const n=b.h[0]==='#'?1:0;return`<div class="tip"><h3>${esc(r[n])}</h3><div class="lvl">${r.slice(n+1).map((c,i)=>`<div><span>${esc(b.h[i+n+1].replace(/^\d\. /,''))}</span><div>${lines(c)}</div></div>`).join('')}</div></div>`}).join(''),
 frm:b=>`<div class="tip stp">${b.i.map(([n,e])=>`<div><div><small>${esc(n)}</small>${lines(e)}</div></div>`).join('')}</div>${b.x?`<div class="tip"><h3>All together</h3>${ens(b.x)}</div>`:''}`,
 list:b=>`<div class="tip lst">${b.i.map(x=>`<div class="li">${lines(x)}</div>`).join('')}</div>`,
 grp:b=>b.g.map(([h,l])=>`<div class="tip"><h3>${esc(h)}</h3>${l.map(lines).join('')}</div>`).join('')+(b.e?`<div class="note">${esc(b.e)}</div>`:''),
 tpl:b=>`<div class="tip lst">${b.x.map(p=>`<p>${esc(p).replace(/\[[^\]]+\]/g,m=>`<mark>${m}</mark>`)}</p>${WVN[p]?`<p class="dim sm">${esc(WVN[p])}</p>`:''}`).join('')}</div>`,
 sit:b=>`<div class="tip">${b.y?ens(b.y):''}<p class="dim sm">Your boss says</p>${ens(b.q)}</div><div class="tip lst"><p class="dim sm">You can answer</p>${b.r.map(([l,e])=>`<div>${l?`<h3>${esc(l)}</h3>`:''}${ens(e)}</div>`).join('')}</div>`};
Object.assign(STEP,{
 wi(s,v){const w=wk(s.id),d=s.id[0]==='c',all=officeParts(s.id).length,now=v.st.filter(x=>x.k==='blk'&&x.key).length;return{b:`${say2(d?'boss':'read',esc(d?ENC[w.d-1]:ENM[+s.id.slice(1)-1]),d?`Day ${w.d} of 30`:esc(w.s||w.t))}${redo(s.id)}${w.goal?`<div class="tip"><h3>This week’s goal</h3><p>${esc(w.goal)}</p></div>`:''}${(w.tips||[]).map(t=>`<div class="note">${esc(t)}</div>`).join('')}${partList(v,OFSEC)}${now&&all>now?`<div class="note">This round has ${now} of ${all} phrase sets. Learn it again to get the next ones, or see them all in Look up, Work.</div>`:''}`,f:{t:S.done[s.id]?'Learn again':'Start'}}},
 blk(s){const w=wk(s.id).b[s.n],K=BKEY[w.k],b=s.a==null?w:{...w,[K]:w[K].slice(s.a,s.z)},p=s.pn>1?` (${s.p} of ${s.pn})`:'';return{b:`${say2(b.k==='core'||b.k==='voc'?'listen':'read',b.t?esc(b.t):WLAB[b.k],(b.n?esc(b.n):b.t?WLAB[b.k]:'Tap a line to hear it')+p)}${BLK[b.k](b)}`,f:{}}},
 /* hide: chỉ cho xem nghĩa, nói xong mới hiện câu mẫu */
 sp(s){const r=s.r,ok=r&&r.pct>=70,hd=s.hide&&!r&&!s.sh;return{b:`${s.hide?say2(r?ok?'right':'think':'speak','Say it in English','Say it first, then check the model answer'):say2(r?ok?'right':'think':'speak',s.fs?'Say it at real speed':'Listen and repeat',s.fs?'Run the words together, just like the speaker':'Copy the speaker until it flows')}<div class="cardq">${hd?`<p class="t">${esc(s.vi)}</p>${sv('Show the answer','rhint',{i:'eye'})}`:s.fs?`<p class="t">${fsH(s.fs)}</p>${/\{/.test(s.fs)?`<p class="dim">${esc(s.en)}</p>`:''}<p class="vn">${esc(s.vi)}</p>${spd(s.fs,s.vi)}`:`<p class="t">${esc(s.en)}</p>${s.vi?`<p class="dim">${esc(s.vi)}</p>`:''}${ax(ht(sentK(s.en),{v:s.vi}),pl(s.en))}`}</div>${micBad?`<div class="note">${MICNO}</div>`:micbox('spmic')}${r?`<div class="fb ${ok?'y':'n'}"><div class="fh">${bird(ok?'right':'wrong')}<b>${r.pct}% match</b></div>${marks(r)}</div>`:''}`,see:1,go:()=>{if(!hd)auto(s.ak||s.en)},f:{t:r||micBad?'Continue':'I said it out loud',skip:!r}}},
 sit(s){const b=s.b;return{b:`${say2(s.sh?'right':'boss',esc(b.t),s.sh?'Compare your answer with the models':'Your boss just said this. What do you say?')}${b.y?`<div class="ln me"><p>${esc(b.y)}</p></div>`:''}<div class="ln"><div class="row"><p class="grow">${esc(b.q)}</p>${ps(b.q,WVI[b.q]||WVN[b.q]||'')}</div></div>${s.sh?`${s.v?`<div class="ln me"><p>${esc(s.v)}</p></div>`:''}<div class="tip lst"><h3>Model answers</h3>${b.r.map(([l,e])=>`<div>${l?`<p class="dim sm">${esc(l)}</p>`:''}${ens(e)}</div>`).join('')}</div>${s.v?s.w?grading:s.r?review(s.r):btn('Check mine with Claude','sitai',{i:'chat',g:1}):''}${s.e?`<div class="note">${esc(s.e)}</div>`:''}`:box('sv',s.v,'Speak or write your answer')}`,go:()=>auto(b.q),f:s.sh?{}:{t:'Show model answers',a:'sitsh',i:'eye',skip:1}}},
 ti(s){const dn=s.ok!==null;return{b:`${say2(dn?s.ok?'cheer':'sad':s.aud?'listen':'think',esc(s.h),esc(s.sub))}${s.aud?`<div class="acc"><button class="pl big" data-a="say" data-t="${esc(s.aud)}" aria-label="Listen again">${ic('play')}</button><button class="pl big s" data-a="say" data-r=".72" data-t="${esc(s.aud)}" aria-label="Slow">${ic('slow')}</button></div>`:''}${s.q==='___'&&!s.hint?'':`<div class="tip">${s.a?`<p>${esc(s.a)}</p>`:''}${s.key?`<p class="ctr"><mark>${esc(s.key)}</mark></p>`:''}${s.q==='___'?'':`<p class="good" style="font-size:19px">${blankq(s.q)}</p>`}${s.hint?`<p class="df">${esc(s.hint)}</p>`:''}</div>`}<label class="vh" for="tv">Your answer</label><input type="text" id="tv" value="${esc(s.v)}" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="${esc(s.ph||'Type the missing part')}" ${dn?'disabled':''}>${dn?fb(s.ok,s.fb||{s:[fill(s.q,s.ans[0]),''],n:s.n}):''}${s.ok===false?sv('Try again','tire',{i:'retry'}):''}`,see:1,go:()=>{if(s.aud&&!dn)auto(s.aud)},f:dn?{}:{t:'Check',a:'tichk',i:'check',skip:1}}}});
Object.assign(A,{
 spmic(){const s=cur();listen({start:()=>$('.mic')?.classList.add('on'),part:x=>{const h=$('#heard');if(h)h.textContent=x},done:x=>{s.r=score2(s,x);s.ok=s.r.pct>=70;save(1);les();if(s.hide)auto(s.en)},fail:()=>les()})},
 sitsh(){const s=cur();s.v=$('#sv')?.value.trim()||'';noMic();s.sh=1;save(1);les(true)},
 async sitai(){const s=cur();s.w=1;s.e='';les();try{s.r=await ask(`${COACH}\nWorkplace role-play. The learner is a QA engineer talking to a foreign manager. The manager said: "${s.b.q}"\nThe learner replied: """${s.v.slice(0,1500)}"""\nJudge grammar, naturalness, politeness and completeness for talking to a boss. Return JSON only: {"level":"CEFR level of the reply","good":"one specific strength, in simple English","fix":[{"bad":"exact words","good":"better version","why":"short reason in simple English"${FIXVI}}] (up to 4),"better":"the learner's own reply, corrected and completed: keep their idea and their words where they are right, and add only what is missing for talking to a boss, 1-3 sentences","up":[{"en":"useful phrase from it","vi":"meaning in Vietnamese"}] (2 to 3)}`);s.r.sv=keepFix(s.r.fix)}catch(e){s.e=e.message}s.w=0;if(view.les&&cur()===s)les()},
 tichk(){const s=cur(),n=x=>toks(x).join(' '),at=$('#tv').getBoundingClientRect();s.v=$('#tv').value.trim();if(!s.v)return;s.ok=s.ans.some(a=>n(a)===n(s.v));if(!s.ok&&s.id)lapse(s.id);save(1);les();if(s.ok)burst(at);say(s.fbs||s.aud||fill(s.q,s.ans[0]))},
 tire(){const s=cur();s.ok=null;s.v='';les();$('#tv')?.focus()}});
const speakable=e=>!/[…\[]/.test(e)&&e.split(' ').length>3;
const politeQ=(b,r)=>mc({t:'fix',h:'Make it polite',sub:r[1],q:r[0],op:[segs(r[2])[0],...cut(b.i.filter(x=>x!==r),2).map(x=>segs(x[2])[0])],fb:{s:[segs(r[2])[0],WVI[segs(r[2])[0]]||WVN[segs(r[2])[0]]||''],say:segs(r[2])[0],n:r[1]}});
const coreQ=x=>{const all=WORK.days.flatMap(d=>d.b.filter(b=>b.k==='core').flatMap(b=>b.i));return mc({t:'core',h:'Say this to your boss',q:x[1],sub:'Choose the matching sentence',op:[x[0],...cut(all.filter(y=>y!==x),2).map(y=>y[0])],fb:{id:'s:'+x[0],say:x[0]},id:'s:'+x[0]})};
/* Bảng dài chia thành từng phần nhỏ. Mỗi phần học xong là luyện ngay như từ vựng: nghe, chọn nghĩa, ghép câu, chép lại */
const BKEY={core:'i',voc:'i',fix:'i',tbl:'r',list:'i',frm:'i',grp:'g',tpl:'x',sit:'r'},PART={voc:6,tbl:6,list:7,grp:3,frm:9,core:9,fix:9};
const strs=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(strs):x&&typeof x==='object'?Object.values(x).flatMap(strs):[];
const phrases=x=>uniq(strs(x).flatMap(t=>segs(lab(t)[1])).map(t=>t.replace(/^— /,'')).filter(t=>WVI[t]&&!/[…\[]/.test(t)&&nw(t)<=16),t=>t);
const ALLP=()=>phrases([WORK.days,WORK.more].map(l=>l.map(d=>d.b.filter(b=>['tbl','list','grp','frm'].includes(b.k)).map(b=>b[BKEY[b.k]])))).map(t=>'s:'+t);
/* Hai bảng có câu hỏi riêng: ý thật của sếp, và 4 mức lịch sự */
function meanQ(b){const L=b.r;if(b.k!=='tbl')return[];
 if(b.k==='tbl'&&b.h[0]==='Your boss says'&&b.h[1]==='It usually means')return cut(L,3).map(r=>(mc({t:'dec',h:'What does your boss really mean?',sub:'Decode the polite version',q:r[0],op:[r[1],...cut(L.filter(x=>x!==r),2).map(x=>x[1])],fb:{s:[r[0],WVI[r[0]]||WVN[r[0]]||''],n:`It usually means: ${r[1]} What to do: ${r[2].replace('‖',': ')}`,say:r[0]}})));
 if(b.k==='tbl'&&b.h.length===5&&/^1\./.test(b.h[1]))return cut(L,3).map(r=>(mc({t:'lvl',h:'Which one fits your boss?',sub:r[0],op:[r[3],r[1],r[2]],fb:{s:[r[3],WVI[segs(r[3])[0]]||WVN[segs(r[3])[0]]||''],n:'Very polite: '+r[4],say:segs(r[3])[0]}})));
 return[]}
let allp;
function blockSteps(id,b,n,cards){
 if(b.k==='sit'){const l=phrases([b.r]).slice(0,2);l.forEach(t=>cards.push('s:'+t));return[{k:'sit',b,id,n,v:'',r:null},...l.slice(0,1).map(t=>nw(t)<=18?Q.prod('s:'+t):Q.pick('s:'+t,allp??=ALLP()))]}
 const K=BKEY[b.k],L=b[K]||[],z=PART[b.k]||99,ws=WAYS[`${id}.${n}`],pn=ws?0:Math.max(1,Math.ceil(L.length/z)),st=ws?waySteps(`${id}.${n}`,cards):[];
 for(let p=0;p<pn;p++){const part=L.slice(p*z,(p+1)*z);st.push({k:'blk',id,n,...(pn>1?{a:p*z,z:(p+1)*z,p:p+1,pn}:{})});
  if(b.k==='voc'){const ids=part.map(x=>'k:'+x[0]),all=L.map(x=>'k:'+x[0]);ids.forEach(x=>cards.push(x));(id[0]==='c'&&L.length>20?cut(ids,4):shuf(ids)).forEach((x,i)=>st.push(([Q.hear,Q.cz,Q.def,Q.ty,Q.pick][i%5])(x,all)||Q.pick(x,all)));cut(ids.map(Q.pv).filter(Boolean),3).forEach(x=>st.push(x))}
  if(['tbl','list','grp','frm'].includes(b.k)){const ids=cut(phrases(part),pn>1?5:6).map(t=>'s:'+t);ids.forEach((x,i)=>{cards.push(x);st.push(i%2&&nw(CARD[x].en)<=18?Q.prod(x):sentQ(x,allp??=ALLP(),i>>1))})}
  if(b.k==='fix')cut(part,4).forEach(r=>{st.push(politeQ(b,r));const t=segs(r[2])[0];if(WVI[t])cards.push('s:'+t)});
  if(b.k==='core'){part.forEach(x=>cards.push('s:'+x[0]));part.filter(x=>speakable(x[0])).slice(0,2).forEach(x=>st.push(Q.say(...x)));part.slice(0,3).forEach(x=>st.push(coreQ(x)));const d=part.filter(x=>speakable(x[0])&&nw(x[0])<=14);cut(d,2).forEach(q=>st.push(Q.prod('s:'+q[0])))}}
 st.push(...meanQ(b));
 /* Khung nói: học xong thì tự nói bằng việc thật của mình (mỗi bài một lần) */
 if(b.k==='frm'&&!wk(id).b.some(x=>x.k==='tpl')&&wk(id).b.find(x=>x.k==='frm')===b)st.push({k:'mis',m:`Use this frame to talk about your own work: ${b.i.map(x=>x[0]).join(' → ')}. Say 2 to 5 sentences.`,v:'',r:null});
 if(b.k==='tpl')st.push({k:'mis',wr:1,m:`Write your own version of "${b.t}". Replace the words in brackets with your real work.`,v:'',r:null});
 return st}
/* Bài học thì dựng ở office.js. Phần dưới dựng đủ bước như trước để tab Speak lấy ra các bước nói */
function startWork(id){const w=wk(id),n=+id.slice(1),st=[{k:'wi',id}],cards=[],W=WORK.days;
 if(!saying){open(id,id[0]==='c'?ENC[n-1]:ENM[n-1],[...officeSteps(id,cards),{k:'end',d:0}]);view.les.cards=uniq(cards.filter(x=>CARD[x]),x=>x);return}
 if(w.b.length)w.b.forEach((b,i)=>st.push(...blockSteps(id,b,i,cards)));
 const prev=id[0]==='c'?W.slice(n>28?0:Math.max(0,n-7),n-1).flatMap(d=>d.b):[],by=k=>prev.filter(b=>b.k===k);
 if(id[0]==='c'&&n%7===0){cut(by('core').flatMap(b=>b.i),8).forEach(x=>st.push(coreQ(x)));const v=by('voc').flatMap(b=>b.i.map(x=>'k:'+x[0]));cut(v,6).forEach((x,i)=>st.push([Q.cz,Q.def,Q.hear][i%3](x,v)));cut(by('fix').flatMap(b=>b.i.map(r=>[b,r])),4).forEach(x=>st.push(politeQ(...x)));cut(by('sit'),3).forEach(b=>st.push({k:'sit',b,v:'',r:null}));cut(by('core').flatMap(b=>b.i).filter(x=>speakable(x[0])),4).forEach(x=>st.push(Q.say(...x)))}
 if(id==='c29')cut(by('sit'),5).forEach(b=>st.push({k:'sit',b,v:'',r:null}));
 if(id==='c30')st.push({k:'mis',wr:1,m:'Write down the 10 English sentences you’ll use most with your boss, one per line. Claude will make them sound more natural.',v:'',r:null});
 if(id==='m9')st.push(...Array.from({length:6},mpQ));
 /* Cả bài gộp lại thành một hội thoại hoàn chỉnh, rồi nghe chép câu mới */
 if(CONV[id])st.push(...cvSteps(id));
 const fk=FRESH[id]?[id]:Object.keys(FRESH).filter(k=>k[0]==='c'&&(id[0]==='c'?+k.slice(1)<n:S.done[k]));fresh_(fk,3).forEach(x=>st.push(Q.fd(x)));
 st.push({k:'end',d:0});open(id,id[0]==='c'?ENC[n-1]:ENM[n-1],st);view.les.cards=uniq(cards,x=>x)}
