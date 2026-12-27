/* Tự nói và tự nhớ: nói một câu với từ vừa học (data/sits.js), so câu trả lời khi ôn, và những câu Claude đã sửa */
/* ---------- Trong câu vừa nói có từ cần dùng không ---------- */
const IRR={took:'take',taken:'take',fell:'fall',fallen:'fall',brought:'bring',caught:'catch',went:'go',gone:'go',got:'get',gotten:'get',broke:'break',broken:'break',threw:'throw',thrown:'throw',held:'hold',hung:'hang',knew:'know',known:'know',saw:'see',seen:'see',stood:'stand',told:'tell',spoke:'speak',spoken:'speak',wore:'wear',worn:'wear',kept:'keep',drew:'draw',drawn:'draw',drove:'drive',driven:'drive',ran:'run',rang:'ring',bitten:'bite',struck:'strike',won:'win',gave:'give',given:'give',stole:'steal',stolen:'steal',blew:'blow',blown:'blow',came:'come',lost:'lose',left:'leave',made:'make',paid:'pay',said:'say',sat:'sit',slept:'sleep',stuck:'stick',felt:'feel',built:'build',bent:'bend',spent:'spend',sent:'send',swept:'sweep',thought:'think',bought:'buy',taught:'teach',found:'find',led:'lead',met:'meet',sold:'sell',shook:'shake',shaken:'shake',wrote:'write',written:'write',chose:'choose',chosen:'choose',grew:'grow',grown:'grow',did:'do',done:'do',had:'have',has:'have',was:'be',were:'be',is:'be',are:'be',am:'be',been:'be',being:'be'};
/* Chỗ trống trong mẫu (someone, your …) thì nói gì cũng được */
const FILLW=new Set('someone somebody sb something sth one your my his her their its our you me him them us it yourself myself himself herself themselves a an the to be'.split(' '));
const stm=w=>{w=IRR[w]||amer(w);return w.length<4?w:w.replace(/i(es|ed|er|est|ly)$/,'y').replace(/^(..+?)(ing|ed|es|s|e|ly)$/,'$1').replace(/([b-df-hj-np-tv-z])\1$/,'$1')};
const tkw=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/n't\b/g,'').replace(/'(s|re|ll|ve|d|m)\b/g,'').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(Boolean);
const keyw=f=>{const a=tkw(f),b=a.filter(w=>!FILLW.has(w));return(b.length?b:a).map(stm)};
/* Sai một chữ cái vẫn nhận ra */
const near1=(a,b)=>{if(a===b)return true;if(a.length<4||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y||x===y.slice(1)||x.slice(1)===y.slice(1)||x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2)};
/* 1: đủ các từ, đúng thứ tự. 0.7: sai chính tả nhẹ. Thấp hơn: mới có một phần */
const hasW=(forms,got)=>{const G=tkw(got).map(stm);return Math.max(0,...forms.map(f=>{const K=keyw(f),run_=eq=>{let best=0;for(let s=0;s<G.length;s++){if(!eq(G[s],K[0]))continue;let j=s,n=1;for(let i=1;i<K.length;i++){let k=j+1;while(k<G.length&&k<=j+5&&!eq(G[k],K[i]))k++;if(k<G.length&&k<=j+5){j=k;n++}else break}best=Math.max(best,n/K.length)}return best};const a=run_((x,y)=>x===y);if(a===1)return 1;if(run_(near1)===1)return .7;return Math.min(.6,K.filter(k=>G.includes(k)).length/K.length)}))};
const starred=c=>(c.ex||[]).map(x=>[...x[0].matchAll(/\*([^*]+)\*/g)].map(m=>m[1]).join(' ')).filter(x=>x.length>2);
const sitOf=x=>{const[k,i]=x.split('.');return SITS[k]?.[i]},stT=s=>s[1].match(/\*(.+?)\*/)[1];
/* Mọi dạng của từ được tính là đúng */
const formsOf=id=>{const c=CARD[id],s=BYID[id]&&sitOf(BYID[id]);return[sayOf(c),...starred(c),...(s?[stT(s)]:[])]};

/* ---------- Tự nhớ khi ôn ---------- */
const RECF=['vi','def','gap','sit','fix'],isFix=id=>!!CARD[id]?.b;
const GRT={joy:['y','You remembered it!'],mid:['m','Almost there'],sad:['n','Not this time']};
function recall(s,got){const c=CARD[s.id];if(isSent(s.id)){const r=score(c.en,got);return{g:r.pct>=85?'joy':r.pct>=60?'mid':'sad',r}}const p=hasW(formsOf(s.id),got);return{g:p===1?'joy':p>=.5?'mid':'sad',sp:p===.7}}
const lets=t=>t.split(' ').map(w=>w[0]+'…').join(' ');

/* ---------- Câu Claude đã sửa: tự vào thẻ ôn ---------- */
/* S.my[câu đúng]={vi,t,b: câu sai,w: lý do}. Mỗi ngày tối đa 12 câu, giữ 150 câu, đầy thì bỏ câu đã thuộc nhất */
const fixes=()=>Object.keys(S.my).filter(k=>S.my[k].b&&!S.my[k].x);
function keepFix(l,said=''){const all=fixes(),t=Date.now(),s1=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n);let room=12-all.filter(k=>isT(S.my[k].t)).length,n=0;
 for(const f of arr(l)){if(room<=0)break;const bad=s1(f?.bad,220);let g=s1(f?.good,600);if(!bad||!g)continue;
  /* Câu sửa quá dài thì lấy đúng câu có chỗ sai */
  if(g.length>200)g=(g.match(/[^.?!]+[.?!]*/g)||[g]).map(x=>x.trim()).sort((a,b)=>score(bad,b).pct-score(bad,a).pct)[0].slice(0,200);
  const same=toks(bad).join(' ');if(nw(g)<2||same===toks(g).join(' ')||S.my[g]||all.some(k=>toks(S.my[k].b).join(' ')===same))continue;
  const o=s1(said,400);S.my[g]={vi:s1(f.vi,200),t,b:bad,w:s1(f.why,220),...(o&&o.length<=200&&o!==bad&&o.includes(bad)?{o}:{})};all.push(g);room--;n++}
 if(!n)return 0;if(all.length>150)all.sort((a,b)=>(S.srs['m:'+b]?.[0]||0)-(S.srs['m:'+a]?.[0]||0)||S.my[a].t-S.my[b].t).slice(0,all.length-150).forEach(k=>{S.my[k]={x:1,t}});
 loadMy();fixes().forEach(k=>addCard('m:'+k));save();return n}
const FIXVI=',"vi":"natural Vietnamese meaning of the better version"';
const kept=n=>n?`<p class="dim sm kept">${ic('check')} Saved to your review cards</p>`:'';
const badIn=c=>c.o?esc(c.o).replace(esc(c.b),x=>`<u>${x}</u>`):esc(c.b);
const fixRow=k=>{const m=S.my[k];return`<div class="w fxr"><div><p class="bad sm">${esc(m.b)}</p><b class="t">${esc(k)}</b>${m.vi?`<p class="vn">${esc(m.vi)}</p>`:''}${m.w?`<p class="dim sm">${esc(m.w)}</p>`:''}</div><div class="row">${ps(k,m.vi,'','up')}<button class="pl s" data-a="unkw" data-en="${esc(k)}" aria-label="Remove this card">${ic('x')}</button></div></div>`};

/* ---------- Bước "nói một câu với từ này" ---------- */
/* x: "d12.3". hd: giấu từ, chỉ cho nghĩa, để tự nhớ ra */
Q.use=(x,hd=0)=>({k:'use',x,id:FID[x],hd,v:'',r:null,ok:null});
const useSteps=(xs,n,hd)=>rot('us',xs.filter(sitOf),n).map(x=>Q.use(x,hd));
STEP.use=s=>{const[t,m,vi]=sitOf(s.x),c=CARD[s.id],b=bare(m),show=!s.hd||s.sh||s.h,ty=s.ty||micBad;
 const word=show?`<div class="tip usw">${trow(c.en,c.ipa,posOf(c.pos),s.sh?c.df:'',c.vi,wkey(sayOf(c)))}</div>`:`<div class="tip usw"><p class="dim sm">Use the word that means</p><p class="t">${esc(c.vi)}</p>${sv('Show the word','uhint',{i:'eye'})}</div>`;
 if(!s.sh)return{b:`${say2('speak',esc(t),s.hd?'Say one sentence. Which word do you need?':'What would you say? Use this word in one sentence')}${word}${ty?`${micBad?`<div class="note">${MICNO}</div>`:''}<label class="vh" for="uv">Your sentence</label><textarea id="uv" class="uv" placeholder="Type your sentence">${esc(s.v)}</textarea>`:`${micbox('umic')}<div class="ctr">${sv('Type instead','utype',{i:'pen'})}</div>`}`,f:ty?{t:'Check',a:'uchk',i:'check',skip:1}:{t:'Show an answer',a:'ush',i:'eye',skip:1}};
 return{b:`${say2(s.ok?'cheer':s.ok===false?'think':'right',esc(t),s.ok?'You used it. Compare yours with this answer':s.ok===false?'Good try. Now put the word in':'Listen, then say it yourself')}${s.v?`<div class="ln me"><p>${esc(s.v)}</p><p class="ures ${s.ok?'y':'n'}">${ic(s.ok?'check':'bulb')}<span>${s.ok?`You used “${esc(gen(c.en))}”`:`“${esc(gen(c.en))}” is missing from your sentence`}</span></p></div>`:''}<div class="tip wys"><div class="wy"><div><small class="dim">One good answer</small><p><b>${hl(m)}</b></p><p class="dim sm">${esc(vi)}</p>${s.m!=null?`<small class="pct ${s.m>=70?'y':''}">${s.m}% match</small>`:''}</div>${ps(b,vi,'','up')}${micBad?'':`<button class="pl s mc" data-a="um" aria-label="Say this one">${ic('mic')}</button>`}</div></div>${word}<div class="acc l">${sv('Try again','uagain',{i:'retry'})}${s.v&&!s.r&&!s.w?sv('Check mine with Claude','uai',{i:'chat'}):''}</div>${s.w?grading:s.r?review(s.r):''}${s.e?`<div class="note">${esc(s.e)}</div>`:''}`,go:()=>auto(b),f:{}}};
const uDone=(s,x)=>{s.v=x.trim();s.ok=s.v?hasW(formsOf(s.id),s.v)>=.7:null;s.sh=1;save(1);const at=$('.mic,#uv')?.getBoundingClientRect();les(true);if(s.ok)burst(at)};
Object.assign(A,{
 umic(){const s=cur();listen({long:1,start:()=>$('.mic')?.classList.add('on'),part:x=>{const h=$('#heard');if(h)h.textContent=x},done:x=>{if(view.les&&cur()===s)uDone(s,x)},fail:()=>les()})},
 utype(){noMic();cur().ty=1;les();$('#uv')?.focus()},uhint(){cur().h=1;les()},
 uchk(){noMic();uDone(cur(),$('#uv')?.value||'')},ush(){noMic();uDone(cur(),'')},
 uagain(){const s=cur();hush();Object.assign(s,{sh:0,v:'',r:null,m:null,e:'',ok:null,h:1});les(true)},
 um(_,el){const s=cur(),t=bare(sitOf(s.x)[1]);if(rec){rec.stop();return}listen({start:()=>el.classList.add('snd'),done:x=>{s.m=score(t,x).pct;save(1);if(view.les&&cur()===s)les()},fail:()=>el.classList.remove('snd')})},
 async uai(){const s=cur(),[t,m]=sitOf(s.x);s.w=1;s.e='';les();try{s.r=await ask(`${COACH}\nSpeaking practice. Situation: ${t} The learner has to use "${CARD[s.id].en}" in one natural sentence. A model answer: "${bare(m)}"\nThe learner said (speech transcript, ignore punctuation and capitals): """${s.v.slice(0,600)}"""\nJudge whether the target word is used with the right meaning, form and collocation, then grammar and naturalness. Return JSON only: {"level":"CEFR level of the sentence","good":"one specific strength, in simple English","fix":[{"bad":"exact words","good":"better version of the whole sentence","why":"short reason in simple English"${FIXVI}}] (up to 2, empty if the sentence is fine),"better":"the learner's sentence made fully natural, still using the target word","up":[{"en":"useful phrase that goes with this word","vi":"meaning in Vietnamese"}] (1 to 2)}`);s.r.sv=keepFix(s.r.fix,s.v)}catch(e){s.e=e.message}s.w=0;if(view.les&&cur()===s)les()}});
/* Các tình huống của từ đã học; chưa học gì thì lấy hai bài đầu */
const useAll=()=>learned().flatMap(d=>SITS['d'+d.d].map((_,i)=>`d${d.d}.${i}`));
DR.use=['mic','Say it with your words','A situation, and a word you know. Say one sentence',()=>useSteps(useAll(),8,1)];

/* ---------- Ô trả lời của thẻ ôn ---------- */
const recBox=s=>`${micBad?'':micbox('rcm',s.nt?esc(s.nt):'')}<form class="rcf" data-f="rck"><label class="vh" for="rcv">Your answer</label><input type="text" id="rcv" value="${esc(s.v||'')}" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="${micBad?'Type your answer':'Or type your answer'}"><button class="btn">Check</button></form>${s.hn?'':`<div class="ctr">${sv('First letters','rch',{i:'bulb'})}</div>`}`;
const recRes=s=>{if(!s.a)return'';const[c,t]=GRT[s.a.g],k=CARD[s.id];return`<div class="rcr ${c}"><b>${s.a.sp?'Right word, check the spelling':t}</b>${s.a.r?marks(s.a.r):''}<p class="sm">You said: ${esc(s.v)}</p>${s.a.r&&s.a.g!=='joy'?'<p class="dim sm">A different sentence with the same meaning is fine too. Grade it yourself below.</p>':''}</div>`};
Object.assign(A,{
 rcm(){const s=cur();listen({start:()=>$('.mic')?.classList.add('on'),part:x=>{const h=$('#heard');if(h)h.textContent=x},done:x=>{if(!view.les||cur()!==s)return;const a=recall(s,x);s.v=x;if(a.g==='joy')return rcEnd(s,a);/* máy có thể nghe nhầm, nên cho nói lại hoặc sửa bằng tay trước khi lật */s.nt=`I heard “${x}”. Say it again, type it, or flip the card.`;les()},fail:()=>les()})},
 rch(){const s=cur();s.v=$('#rcv')?.value||s.v;s.hn=1;les()},
 rck(){const s=cur(),x=($('#rcv')?.value||'').trim();if(!x||s.sh)return;noMic();s.v=x;rcEnd(s,recall(s,x))},
 rvx(){startReview(0,fixes().map(k=>'m:'+k).filter(k=>CARD[k]).sort((a,b)=>(S.srs[a]?.[1]||0)-(S.srs[b]?.[1]||0)).slice(0,15))}});
function rcEnd(s,a){const at=$('.mic,#rcv')?.getBoundingClientRect();s.a=a;if(a.g==='joy')s.ok=true;A.flip();if(a.g==='joy')burst(at)}
F.rck=()=>A.rck();
