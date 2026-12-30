/* Bài nghe đời sống (data/listening/story.js): mỗi ngày một bài VOA khoảng 3 đến 4 phút.
   Hai bước: ls nghe rồi làm câu hỏi kiểu IELTS, sd chép chính tả từng câu. Bài ngày có cả hai trong phần Listen; mã "s12" mở riêng bài nghe của ngày 12.
   STORY[d]: t tên, vi tên tiếng Việt, u trang gốc, n số giây, s câu [người nói, chữ, giây đầu, giây cuối, nghĩa],
   q câu hỏi ["g" điền, "c" chọn, "m" nối], qv nghĩa câu hỏi, dc câu dùng để chép [số câu, giây đầu, giây cuối, tên riêng cần gợi ý] */
const stK=d=>h36('st:'+d);
/* Tốc độ mặc định là nhanh; s.md 1 là Medium (chậm lại), 2 là Faster (nhanh hơn nữa). VOA (ls) đọc chậm nên cả ba mức đều nhanh hơn bản gốc; Short talk (lis) đọc ở tốc độ thường */
const stSp=s=>(s.k==='lis'?[1.2,1,1.4]:[1.3,1.15,1.6])[+s.md||0];
/* Khung nghe dùng chung cho Real story và Short talk. Short talk đổi sang cùng dạng với STORY: t tên, n số giây, s câu */
const stLk=d=>'L'+String(d).padStart(2,'0'),stTk={};
const stDt=s=>s.k==='lis'?stTk[s.d]??=(()=>{const L=DAYBY[s.d].lis,M=LTM[stLk(s.d)];return{t:L.t,n:Math.floor(M.s),s:L.s.map((x,i)=>['',x,...M.m[i],L.v[i]])}})():STORY[s.d];
const stUrl=async s=>{if(s.k!=='lis')return clip(stK(s.d));const k=stLk(s.d),b=await pack(k);return urls.get(k)||blob(k,b)};
const stSteps=d=>STORY[d]?[{k:'ls',d,a:{},f:0,vi:0,at:0},stDict(d,0)]:[];
/* Dòng tả phần Listen và Today's words ở mục lục đầu bài */
const stSec=d=>STORY[d]?{Listen:`${isRev(d)?'A':'A dialogue, a short listening, then a'} real recording: ${esc(STORY[d].t)}. Then write what you hear`,[SUMT]:'Look back at the words from this lesson'}:{};
/* Mỗi lượt chép 10 câu trải đều cả bài; lượt sau là 10 câu khác */
function stDict(d,r){const n=STORY[d].dc.length,m=Math.max(1,Math.round(n/10));return{k:'sd',d,r,l:Array.from({length:n},(_,i)=>i).filter(i=>i%m===r%m),i:0,v:{},dn:{},vi:0}}
/* Đang phát: bước nào, đoạn nào. Dừng đúng cuối đoạn nhờ kiểm tra mỗi 30 mili giây, vì timeupdate chỉ báo khoảng 4 lần mỗi giây */
let stP=null;setInterval(()=>{if(stP?.to&&stP.n===sayN&&!au.paused&&au.currentTime>=stP.to)stStop()},30);
/* sayN đổi mỗi khi có tiếng khác phát hoặc bị dừng (hush), nên biết được lượt này còn phát không */
const stOn=s=>!!stP&&stP.s===s&&stP.n===sayN;
function stStop(){hush();stP=null;stUi()}
async function stPlay(s,from,to=0,rate=1){hush();const n=sayN,p=stP={s,to,n};stUi();let u;
 try{u=await stUrl(s);if(n!==sayN)return;
  if(au.src!==u||au.readyState<1){au.src=u;await new Promise((ok,no)=>{au.onloadedmetadata=ok;au.onerror=no;au.load();setTimeout(no,9e3)})}
  if(n!==sayN)return;au.onloadedmetadata=au.onerror=null;au.playbackRate=au.defaultPlaybackRate=rate;au.currentTime=from;
  au.ontimeupdate=()=>{if(s.k!=='sd'&&n===sayN)s.at=au.currentTime;stUi()};au.onended=()=>{if(n===sayN){if(s.k!=='sd')s.at=0;stStop()}};await au.play()}
 catch(e){if(n!==sayN)return;if(stP===p)stP=null;stUi();toast(e?.name==='NotAllowedError'?'Tap once more to listen.':'Couldn’t load the recording. Check your connection and tap again.')}}
/* Cập nhật nút, thanh thời gian và câu đang đọc mà không vẽ lại cả màn */
function stUi(){const s=view.les&&cur();if(!s||!['ls','lis','sd'].includes(s.k))return;const on=stOn(s);
 if(s.k==='sd'){$$('#over .sdp').forEach(b=>b.classList.toggle('snd',on));return}
 const b=$('#stb');if(!b)return;if(b.dataset.on!==String(on)){b.dataset.on=on;b.innerHTML=ic(on?'stop':'play');b.setAttribute('aria-label',on?'Pause':'Play the audio')}
 const k=$('#stk'),T=stDt(s);if(k&&document.activeElement!==k||on)k.value=s.at;$('#stt').textContent=`${mmss(s.at)} / ${mmss(T.n)}`;
 stSub(s);$$('#over .stl').forEach(e=>{const x=T.s[e.dataset.i],h=on&&s.at>=x[2]-.15&&s.at<x[3]+.2;if(h&&!e.classList.contains('on')&&!stP.to)e.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});e.classList.toggle('on',h)})}
const stTxt=x=>toks(String(x??'')).join(' ');
const stOk=(q,a)=>q[0]==='g'?q[2].some(x=>stTxt(x)===stTxt(String(a??'').replace(/^\s*(the|a|an) /i,''))||stTxt(x)===stTxt(a)):q[0]==='c'?+a===0&&a!=null:a===q[2];
const stN=s=>STORY[s.d].q.filter((q,j)=>stOk(q,s.a[j])).length;
const STH={g:'Complete the notes. Write no more than three words in each blank.',c:'Choose the correct answer.',m:'Match each item to the right person or idea.'};
const stLi=(s,i)=>{const x=stDt(s).s[i];return`<div class="stl${x[0]?' sp':''}" data-i="${i}"><button class="stpl" data-a="stl" data-n="${i}" aria-label="Play from this line">${ic('play')}</button><div>${x[0]?`<small class="who">${esc(x[0])}</small>`:''}<p>${wrapw(x[1])}</p>${s.vi?`<p class="dim sm" lang="vi">${esc(x[4])}</p>`:''}</div></div>`};
/* Nút biểu tượng bật tắt trong khung nghe */
const stIc=(i,a,on,t)=>`<button class="sti" data-a="${a}" aria-pressed="${!!on}" aria-label="${t}" title="${t}">${ic(i)}</button>`;
/* Phụ đề: câu ở đúng chỗ đang nghe, kèm nghĩa khi nút nghĩa đang bật. Khung cao cố định để câu hỏi bên dưới không nhảy */
const stSubI=s=>Math.max(0,stDt(s).s.findLastIndex(x=>x[2]<=s.at+.15));
const stSubH=(s,i)=>{const x=stDt(s).s[i];return`<p>${wrapw(x[1])}</p>${s.vi?`<p class="dim" lang="vi">${esc(x[4])}</p>`:''}`};
function stSub(s){const e=$('#ssu');if(!e)return;e.hidden=!s.su;const i=stSubI(s);if(e.dataset.k===String(i))return;e.dataset.k=i;e.scrollTop=0;e.innerHTML=stSubH(s,i)}
/* Khung nghe nằm ngay trong bong bóng cạnh vịt và dính trên đầu khi cuộn; tên bài chỉ để máy đọc màn hình đọc */
const stBox=(s,pose)=>{const T=stDt(s);return`<div class="say2 stp_">${bird(pose)}<div class="bub"><h1 class="vh">${esc(T.t)}</h1><div class="stc_"><button class="pl s" id="stb" data-a="stb" data-on="false" aria-label="Play the audio">${ic('play')}</button><div><input type="range" id="stk" min="0" max="${T.n}" step="1" value="${s.at}" aria-label="Position in the audio"><small id="stt">${mmss(s.at)} / ${mmss(T.n)}</small></div>${s.k==='ls'&&NOTE[s.d]?stIc('note','snt',s.nt,'Words from this story'):''}</div><div class="stm">${['Medium','Faster'].map((t,i)=>`<button class="sti stf" data-a="sts" data-n="${i+1}" aria-pressed="${+s.md===i+1}">${t}</button>`).join('')}${stIc('eye','dvi',s.vi,'Vietnamese meaning')}${stIc('sub','ssu',s.su,'Subtitles')}</div></div><div class="ssu${s.vi?' vi':''}" id="ssu" data-k="${stSubI(s)}" ${s.su?'':'hidden'}>${stSubH(s,stSubI(s))}</div></div>`};
/* Ghi chú từ vựng (data/listening/notes.js): từ có trong bài kèm câu gốc để nghe lại, rồi từ cùng chủ đề. Mở ghi chú thì câu hỏi tạm ẩn, câu trả lời vẫn giữ */
const NTT={i:'idiom',p:'phrasal verb',c:'phrase',n:'noun',v:'verb',j:'adjective',a:'adverb'},ntt=t=>t.split('/').map(x=>NTT[x]).join(' / ');
const stNote=s=>{const T=STORY[s.d],l=NOTE[s.d],row=([en,t,vi,n])=>`<div class="ntr"><div class="nth"><div><b>${esc(en)}</b> <small class="dim">${ntt(t)}</small><p lang="vi">${esc(vi)}</p></div>${ax(ht(wordK(en),{v:vi,p:ntt(t)}),pl(en,'s'))}</div>${n>=0?`<div class="ntx"><button class="stpl" data-a="stl" data-n="${n}" data-one="1" aria-label="Hear it in the story">${ic('play')}</button><p class="dim sm">${wrapw(T.s[n][1])}</p></div>`:''}</div>`,a=l.filter(x=>x[3]>=0),b=l.filter(x=>!(x[3]>=0));
 return`<div class="tip ntb"><h2>In this story (${a.length})</h2><p class="dim sm">Tap a word to hear it. Tap the triangle to hear the sentence.</p>${a.map(row).join('')}</div>${b.length?`<div class="tip ntb"><h2>Same topic (${b.length})</h2>${b.map(row).join('')}</div>`:''}${btn('Back to the questions','snt',{g:1})}`};
Object.assign(STEP,{
 lis(s){s.at??=0;const L=DAYBY[s.d].lis,T=stDt(s),all=s.q.every(q=>q.p!=null),ok=s.q.filter(q=>q.p===0).length;return{b:`${stBox(s,all?ok?'cheer':'think':'listen')}
  ${all?`<div class="tip stsc"><h2>${ok} of ${s.q.length} correct</h2><p class="dim sm">Listen again while you read the script</p></div>`:''}
  <div class="qs"><h3 class="qh">${STH.c}</h3>${L.q.map((q,j)=>`<div class="qx ${s.q[j].p==null?'':s.q[j].p===0?'y':'n'}"><p><b>${j+1}.</b> ${esc(q[0])}</p>${s.vi?`<p class="dim sm" lang="vi">${esc(L.qv[j])}</p>`:''}${opts({op:q.slice(1),o:s.q[j].o,p:s.q[j].p},'lq',`data-q="${j}"`)}</div>`).join('')}</div>${all?`<div class="tip rd stx"><h2>Script</h2><p class="dim sm">Tap the triangle to play from that line. Hold a word to see its meaning.</p>${T.s.map((_,i)=>stLi(s,i)).join('')}</div>`:''}`,go:()=>{pack(stLk(s.d)).catch(()=>{});stUi()},f:{dis:!all,t:all?'Continue':'Answer both questions first',skip:!all}}},
 ls(s){const T=STORY[s.d],n=T.q.length,ok=s.f?stN(s):0;let last='';
  const Q_=T.q.map((q,j)=>{const a=s.a[j],dn=s.f,y=dn&&stOk(q,a),sm=s.vi?`<p class="dim sm" lang="vi">${esc(T.qv[j]).replace('___','…')}</p>`:'';let b,key;
   if(q[0]==='g'){const[x,z]=q[1].split('___');b=`<p><b>${j+1}.</b> ${esc(x)}<label class="vh" for="sq${j}">Question ${j+1}</label><input type="text" class="gi" id="sq${j}" data-sq="${j}" value="${esc(a||'')}" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" ${dn?'disabled':''}>${esc(z||'')}</p>${sm}`;key=q[2][0]}
   else if(q[0]==='c'){b=`<p><b>${j+1}.</b> ${esc(q[1])}</p>${sm}<div class="opt">${seed([0,1,2],q[1]).map((i,z)=>`<button data-a="sta" data-q="${j}" data-n="${i}" ${dn?'disabled':''} class="${dn?i===0?'ok':a===i?'no':'':a===i?'sel':''}" aria-pressed="${a===i}">${PL[z]}. ${esc(q[2+i])}</button>`).join('')}</div>`;key=q[2]}
   else{b=`<p><b>${j+1}.</b> ${esc(q[1])}</p>${sm}<label class="vh" for="sq${j}">Question ${j+1}</label><select id="sq${j}" data-sq="${j}" ${dn?'disabled':''}><option value="">Choose</option>${q[3].map(o=>`<option ${a===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;key=q[2]}
   const hd=q[0]!==last?`<h3 class="qh">${STH[last=q[0]]}</h3>`:'';
   return`${hd}<div class="qx ${dn?y?'y':'n':''}">${b}${dn?`<div class="ke"><b>${ic(y?'check':'x')}${y?'Correct':`Answer: ${esc(key)}`}</b><p>${esc(T.s[q.at(-1)][1])}</p>${sv('Hear this part','stl',{i:'play',at:`data-n="${q.at(-1)}" data-one="1"`})}</div>`:''}</div>`}).join('');
  return{b:`${stBox(s,s.f?ok/n>=.7?'cheer':'think':'listen')}${s.nt?stNote(s):`
  ${s.f?`<div class="tip stsc"><h2>${ok} of ${n} correct</h2><p class="dim sm">Check each answer, then listen again while you read the script</p></div>`:''}
  ${s.f?`<div class="acc l">${sv('Try again','str',{i:'retry'})}</div>`:''}
  <div class="qs">${Q_}</div>${s.f?`<div class="tip rd stx"><h2>Script</h2><p class="dim sm">Tap the triangle to play from that line. Hold a word to see its meaning.</p>${T.s.map((_,i)=>stLi(s,i)).join('')}</div>`:''}`}<p class="dim sm">Audio and text: <a href="${esc(T.u)}" target="_blank" rel="noopener">VOA Learning English</a>.</p>`,
  go:()=>{ahead_(s.d);stUi()},f:s.f?{t:'Continue'}:{t:'Check my answers',a:'stc',i:'check',skip:1}}},
 sd(s){const T=STORY[s.d],n=s.l.length;
  if(s.i>=n){const R=s.l.map(k=>[k,score(T.s[T.dc[k][0]][1],s.v[k]||'')]),bad=R.filter(x=>x[1].pct<90);
   return{b:`${say2(bad.length>n/2?'think':'cheer',`${n-bad.length} of ${n} sentences right`,`${Math.round(R.reduce((a,x)=>a+x[1].pct,0)/n)}% of the words on average`)}${bad.map(([k,r])=>`<div class="fb n">${marks(r)}<p class="dim sm" lang="vi">${esc(T.s[T.dc[k][0]][4])}</p>${sv('Hear it again','sdp',{i:'play',at:`data-k="${k}"`})}</div>`).join('')}${bad.length?btn('Try the missed ones again','sdb',{i:'retry',g:1}):''}${T.dc.length>n+4?btn('More sentences from this story','sdm',{i:'next',g:1}):''}`,f:{}}}
  const k=s.l[s.i],c=T.dc[k],x=T.s[c[0]],dn=s.dn[k],r=dn&&score(x[1],s.v[k]||''),ok=dn&&r.pct>=90;
  return{b:`${say2(dn?ok?'cheer':'think':'listen','Dictation',`Sentence ${s.i+1} of ${n}, from “${esc(T.t)}”`)}<div class="acc"><button class="pl big sdp" data-a="sdp" data-k="${k}" aria-label="Play the sentence">${ic('play')}</button><button class="pl big s sdp" data-a="sdp" data-k="${k}" data-r=".75" aria-label="Play it slowly">${ic('slow')}</button></div>
  <p class="dim sm c">${nw(x[1])} words${c[3]?.length?`. Name${c[3].length>1?'s':''}: ${esc(c[3].join(', '))}`:''}</p><label class="vh" for="sdv">What you hear</label><textarea id="sdv" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="Type what you hear" ${dn?'disabled':''}>${esc(s.v[k]||'')}</textarea>
  ${dn?`<div class="fb ${ok?'y':'n'}"><div class="fh">${bird(ok?'right':'wrong')}<b>${r.pct}% correct</b></div>${r.pct<100?`${marks(r)}<p class="sm dim">The underlined words are the ones you missed or typed differently.</p>`:`<p>${wrapw(x[1])}</p>`}<p class="dim sm" lang="vi">${esc(x[4])}</p>${r.pct<100?sv('Write it again','sdr',{i:'retry'}):''}</div>`:''}`,see:1,
  go:()=>{if(!dn)A.sdp({k,q:1})},f:dn?{t:s.i+1<n?'Next sentence':'See my result',a:'sdn'}:{t:'Check',a:'sdc',i:'check',skip:1}}}});
/* Tải trước cả bài lúc người học đang đọc câu hỏi */
const ahead_=d=>clip(stK(d)).catch(()=>{});
Object.assign(A,{
 stb(){const s=cur();if(stOn(s))stStop();else stPlay(s,s.at>=stDt(s).n-1?0:s.at,0,stSp(s))},
 ssu(_,el){const s=cur();s.su=s.su?0:1;$('#over [data-a=ssu]').setAttribute('aria-pressed',!!s.su);stSub(s);keep()},
 snt(){const s=cur();s.nt=s.nt?0:1;les();stUi();$('#over .scr').scrollTop=0},
 sts({n}){const s=cur();s.md=+s.md===+n?0:+n;if(stOn(s))au.playbackRate=stSp(s);$$('#over [data-a=sts]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===s.md));keep()},
 /* Nghe từ một câu; one: chỉ nghe lại câu có đáp án */
 stl({n,one}){const s=cur(),x=stDt(s).s[n];stPlay(s,Math.max(0,x[2]-.2),one?x[3]+.3:0,stSp(s))},
 sta({q,n}){const s=cur();s.a[q]=+n;$$(`#over [data-a=sta][data-q="${q}"]`).forEach(b=>{const on=b.dataset.n===n;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});keep()},
 stc(){const s=cur(),n=STORY[s.d].q.findIndex((_,j)=>s.a[j]==null||s.a[j]==='');if(n>=0&&!s.wn){s.wn=1;toast(`Question ${n+1} is still empty. Tap Check again to finish anyway.`);($('#sq'+n)||$(`#over [data-a=sta][data-q="${n}"]`))?.scrollIntoView({block:'center'});return}s.f=1;S.done['s'+s.d]=Date.now();save(3);les();$('#over .scr').scrollTop=0;stUi();if(stN(s)/STORY[s.d].q.length>=.7)party()},
 str(){const s=cur();hush();Object.assign(s,{a:{},f:0,wn:0,at:0});les(true)},
 sdp({k,r,q}){const s=cur(),c=STORY[s.d].dc[k];stPlay(s,c[1],c[2],+r||1);if(!q)$('#sdv:not(:disabled)')?.focus({preventScroll:true})},
 sdc(){const s=cur(),k=s.l[s.i],v=$('#sdv')?.value??s.v[k]??'';if(!v.trim()){$('#sdv')?.focus();return}hush();s.v[k]=v;s.dn[k]=1;save(1);les()},
 sdr(){const s=cur(),k=s.l[s.i];delete s.dn[k];s.v[k]='';les();A.sdp({k});$('#sdv')?.focus()},
 sdn(){const s=cur();hush();s.i++;les(true)},
 sdb(){const s=cur(),T=STORY[s.d];Object.assign(s,{l:s.l.filter(k=>score(T.s[T.dc[k][0]][1],s.v[k]||'').pct<90),i:0,v:{},dn:{}});les(true)},
 sdm(){const s=cur();view.les.st[view.les.i]=stDict(s.d,s.r+1);les(true)}});
document.addEventListener('input',e=>{const s=view.les&&cur(),t=e.target;if(!s)return;if(t.dataset.sq!==undefined&&s.k==='ls'){s.a[t.dataset.sq]=t.value;keep()}else if(t.id==='sdv'&&s.k==='sd'){s.v[s.l[s.i]]=t.value;keep()}else if(t.id==='stk'&&s.k!=='sd'){s.at=+t.value;if(stOn(s)){stP.to=0;au.currentTime=s.at}stUi()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.id==='sdv'){e.preventDefault();e.stopPropagation();A.sdc()}},true);
const nextS=()=>{for(let d=1;d<=LAST;d++)if(STORY[d]&&!S.done['s'+d])return d;return 0};
const storyLs=()=>ENW.map((t,i)=>{const l=Array.from({length:7},(_,j)=>i*7+j+1).filter(d=>STORY[d]);return l.length?lz(`Week ${i+1}: ${esc(t)}`,`${l.filter(d=>S.done['s'+d]).length}/${l.length} done`,()=>l.map(d=>stop('s'+d,d,STORY[d].t,`${STORY[d].vi}. ${mmss(STORY[d].n)}`,d===nextS())).join('')):''}).join('');
