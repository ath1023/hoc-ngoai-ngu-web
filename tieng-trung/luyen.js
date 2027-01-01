/* Tự nói và tự nhớ: nói một câu với từ vừa học, ô trả lời khi ôn, cách nói khác, sổ lỗi và mục yêu thích.
   Trang chính gọi makeLuyen({...}) rồi gộp A vào bảng thao tác. Câu mẫu nằm ở cach.js.
   Lưu: S.my[câu]={t,vi,at,b câu sai,w lý do} dùng chung với câu lưu từ trò chuyện; S.fav[mã]={at,x đã bỏ,v,t}.
   Mã yêu thích: w:từ, s:câu, g:ngày ngữ pháp, l:bài học hoặc tình huống */
function makeLuyen(c){
const {$,esc,play,say,hush,zh,rawT,I,view,save,act,toast,shuf,today,WORDS,EXTRA,PHR,XL,byDay,C2S,SR,MICMSG,SK,num,score,saved,fb,mem,mas,gbody,grole,gqs,wordSteps}=c,H=/\p{Script=Han}/u,S=()=>c.S(),st=()=>view.les?.st[view.les.i];

/* ---------- So câu trả lời: nhận chữ Hán, pinyin có dấu hoặc không dấu ---------- */
const low=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').replace(/u:|[üv]/g,'u').replace(/[^a-z]/g,'');
// 儿 đọc dính vào âm trước (zhèr) hay tách ra (nǚ'ér) đều coi như nhau
const can=s=>s.replace(/er/g,'r');
const let_=x=>can([...num(String(x||''))].map(h=>H.test(h)?h==='儿'?'r':low(C2S[h]||''):h===' '?' ':h).join('').split(' ').map(low).join(''));
const lpy=t=>can(t.map(x=>low(x[1])).join('')),wpy=w=>(WORDS[w]||EXTRA[w])?.p||'';
function lev(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
// Độ khớp 0-100 của câu nói hoặc gõ với câu mẫu
function sim(t,x){const T=rawT(t);if(H.test(x))return score(T,x).pct;const a=lpy(t),b=let_(x);return a&&b?Math.max(0,Math.round(100*(1-lev(a,b)/Math.max(a.length,b.length)))):0}
const has=(w,x)=>{if(!x)return false;if(x.includes(w))return true;const b=let_(x);return[can(low(wpy(w))),let_(w)].some(k=>k&&b.includes(k))};
const ini=t=>t.filter(x=>x[1]).map(x=>x[1].split(' ').map(y=>y[0]).join(' ')).join(' ');

/* ---------- Ô nói hoặc gõ, dùng chung ---------- */
// sp: có micro. Chỉ bước "nói một câu" ở tab Nói dùng; ôn tập và sổ lỗi thì gõ
const askbox=(v,ph,nt='',sp=0)=>`${sp?`<div class="tip c lu" id="turn">${SR&&!c.micBad()?`<button class="mic" id="mic" data-a="lmic" aria-label="Bấm rồi nói">${I.mic}</button><span class="sm dim">Bấm rồi nói, hoặc gõ ở ô dưới</span>`:`<p class="note">${MICMSG} Bạn gõ câu trả lời ở ô dưới nhé.</p>`}<div id="heard" aria-live="polite">${nt?esc(nt):''}</div></div>`:''}<form id="lf"><input type="text" id="lt" aria-label="Câu trả lời của bạn" placeholder="${ph}" value="${esc(v||'')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="200"><button class="btn">Xem kết quả</button></form>`;
const put=t=>{const h=$('#heard');if(h)h.textContent=t},on=b=>$('#mic')?.classList.toggle('on',b);

/* ---------- Bước "nói một câu với từ này" ---------- */
// u: "12.0" là tình huống soạn sẵn; x: từ của HSK 3-4, dùng câu ví dụ làm đề
const getU=s=>{if(s.u){const[d,g]=s.u.split('.'),u=USE[d]?.[g];return u&&{w:u[0],sit:u[1],t:tz(u[2]),vi:u[3],d:+d}}const e=EXAMPLES[s.x]?.[s.n||0];return e&&WORDS[s.x]?{w:s.x,t:e.t,vi:e.vi,d:WORDS[s.x].day}:null};
const exw=w=>{const a=(EXAMPLES[w]||[]).map((e,n)=>[e.t.filter(x=>x[1]).length,n,e]).filter(x=>x[0]>2&&x[0]<11&&rawT(x[2].t).includes(w)).sort((x,y)=>x[0]-y[0])[0];return a&&{k:'use',x:w,n:a[1]}};
// Sau mỗi nhóm từ một câu; HSK 3-4 nhiều nhóm nên cách một nhóm mới hỏi
const use=(d,i,g)=>USE[d]?.[i]?[{k:'use',u:d+'.'+i}]:d>56&&!(i%2)?g.map(exw).filter(Boolean).slice(0,1):[];
function useAll(){const l=[];for(const d of Object.keys(S().done).map(Number)){if(USE[d])USE[d].forEach((_,g)=>l.push({k:'use',u:d+'.'+g}));else if(d>56&&!byDay[d]?.review)l.push(...shuf(byDay[d].words).slice(0,4).map(exw).filter(Boolean))}return l}
const wcard=(w,x='')=>{const W=WORDS[w];return`<div class="tip luw"><div class="row"><div><b class="luh" lang="zh" data-np>${w}</b> <span class="py">${W?.p||''}</span><p>${W?.vi||''}</p></div>${ax(play(w),'w:'+w)}</div>${x}</div>`};
function usev(s){const u=getU(s);if(!u)return'<h2>Câu này không còn trong bài</h2><p>Bấm Tiếp tục để học phần sau.</p>';
 const q=u.sit||`Nói câu này bằng tiếng Trung: “${u.vi}”`,hint=s.h||u.d<15?`<p class="luhi">${s.h===2?u.t.filter(x=>x[1]).map(x=>x[1]).join(' '):ini(u.t)}</p>`:'';
 if(!s.d)return`<h2>Nói một câu với từ này</h2><p>${q}</p>${wcard(u.w,hint?`<div><small class="dim">${s.h===2?'Cả câu đọc là':'Câu mẫu bắt đầu bằng các chữ'}</small>${hint}</div>`:'')}${askbox(s.v,'Gõ chữ Hán hoặc pinyin',s.nt,1)}`;
 return`<h2>${s.ok?'Nói được rồi!':s.v?'Thử thêm từ vào câu nhé':'Nghe câu mẫu rồi nói theo'}</h2><p>${q}</p>${s.v?`<div class="ln me">${H.test(s.v)?zh(SK.rub(s.v)):`<p>${esc(s.v)}</p>`}</div><p class="lur ${s.ok?'y':'n'}">${s.ok?`Bạn đã dùng đúng từ <b lang="zh">${u.w}</b>.`:`Câu của bạn chưa có từ <b lang="zh">${u.w}</b> (${WORDS[u.w]?.p||''}).`}</p>`:''}
 <div class="tip luy"><small class="dim">Một cách nói hay</small><div class="row">${zh(u.t)}${ax(play(rawT(u.t)),sk(u.t,u.vi))}</div><p>${u.vi}</p></div>${aiv(s)}`}
const usef=s=>s.d&&getU(s)?`<button class="btn g" data-a="lagain">Nói lại</button>${s.v&&!s.r&&!s.wait?'<button class="btn g" data-a="lai">Nhờ AI sửa câu của tôi</button>':''}<button class="btn" data-a="nx">Tiếp tục</button>`:getU(s)?`${s.h===2?'':'<button class="btn g" data-a="lhint">Gợi ý pinyin</button>'}<button class="btn g" data-a="lshow">Xem câu mẫu</button>`:'<button class="btn" data-a="nx">Tiếp tục</button>';
const aiv=s=>{const f=s.r;return`${s.wait?'<p class="dim" role="status">Đang xem câu của bạn…</p>':''}${s.err?`<div class="note" role="alert">${esc(s.err)}</div>`:''}${f?`<div class="tip"><b>${f.t==='ok'?'AI nhận xét: câu này tự nhiên rồi.':'AI sửa câu của bạn'}</b><div class="row">${zh(SK.rub(f.zh,f.py))}${play(f.zh)}</div>${f.vi?`<p>${esc(f.vi)}</p>`:''}${f.why?`<p class="sm">${esc(f.why)}</p>`:''}${f.kept?'<p class="sm dim">Đã đưa vào Sổ lỗi để ôn lại.</p>':''}</div>`:''}`};
async function ai(){const s=st(),u=getU(s);if(s.wait||!s.v)return;s.wait=1;s.err='';c.les();
 try{const l=await SK.rows([{role:'user',content:`Bạn là giáo viên tiếng Trung của một người Việt đang học từ "${u.w}" (${WORDS[u.w]?.vi||''}). ${u.sit?'Tình huống: '+u.sit:'Ý cần nói: '+u.vi}
Câu mẫu: ${rawT(u.t)}
Người học nói: ${JSON.stringify(s.v)}
Câu có thể do micro ghi hoặc là pinyin không dấu, nên đừng bắt lỗi chữ đồng âm hay thiếu dấu. Chỉ sửa khi dùng sai từ, sai ngữ pháp hoặc nói không tự nhiên. Giữ ý và giữ nhiều chữ của họ nhất có thể, vẫn dùng từ "${u.w}".
Trả lời đúng một dòng JSON, không thêm chữ nào khác: {"t":"ok hoặc fix","zh":"câu đúng bằng chữ giản thể","py":"pinyin có dấu, mỗi chữ một âm, cách nhau bằng dấu cách","vi":"nghĩa tiếng Việt tự nhiên","why":"một câu ngắn bằng tiếng Việt: sai ở đâu, hoặc chỗ nào hay"}`}],()=>{}),f=l.find(x=>H.test(x.zh||''));if(!f)throw{mine:'Câu trả lời bị trống. Hãy thử lại.'};
  s.r={t:f.t==='ok'?'ok':'fix',zh:String(f.zh).trim(),py:String(f.py||''),vi:String(f.vi||''),why:String(f.why||'')};if(s.r.t==='fix')s.r.kept=keepFix({b:s.v,...s.r,w:s.r.why});act();save()}
 catch(e){s.err=e?.mine||'Chưa nhận được nhận xét. Hãy thử lại.'}s.wait=0;if(st()===s)c.les()}
function useDone(s,x){const u=getU(s);s.v=x.trim();s.nt='';s.d=1;s.ok=has(u.w,s.v);if(s.v){act();save()}c.fx();c.les();say(rawT(u.t))}

/* ---------- Bước "nhớ và nói lại cả câu" khi luyện sổ lỗi và mục yêu thích ---------- */
const bad=b=>`<div class="note lub"><b>Câu cũ của bạn</b>${H.test(b)?zh(SK.rub(b)):`<p>${esc(b)}</p>`}</div>`;
function recv(s){const h=s.h?`<p class="luhi">${ini(s.t)}</p>`:'';if(!s.d)return`<h2>${s.b?'Viết lại cho đúng':'Viết câu này bằng tiếng Trung'}</h2><p>${esc(s.vi)}</p>${s.b?bad(s.b):''}${h}${askbox(s.v,'Gõ chữ Hán hoặc pinyin',s.nt)}`;
 return`<h2>${s.ok?'Nhớ rồi!':'Xem lại câu này nhé'}</h2><p>${esc(s.vi)}</p>${s.v?`<div class="lur ${s.ok?'y':'n'}">Bạn trả lời: <span lang="zh">${esc(s.v)}</span>. Khớp ${s.pct}%.</div>`:''}<div class="tip luy"><div class="row">${zh(s.t)}${play(rawT(s.t))}</div>${s.why?`<p class="sm">${esc(s.why)}</p>`:''}</div>`}
const recf=s=>s.d?'<button class="btn g" data-a="lagain">Làm lại</button><button class="btn" data-a="nx">Tiếp tục</button>':`${s.h?'':'<button class="btn g" data-a="lhint">Gợi ý chữ đầu</button>'}<button class="btn g" data-a="lshow">Xem đáp án</button>`;
function recDone(s,x){s.v=x.trim();s.nt='';s.d=1;s.pct=s.v?sim(s.t,s.v):0;s.ok=s.pct>=80;const V=view.les;
 if(!s.ok&&!s.re)V.st.splice(V.st.length-1,0,{k:'rec',t:s.t,vi:s.vi,b:s.b,why:s.why,re:1});act();save();c.fx();c.les();say(rawT(s.t))}
const recS=(t,vi,b,w)=>({k:'rec',t,vi,b:b||'',why:w||''});

/* ---------- Ô trả lời trên thẻ ôn ---------- */
const fixOf=k=>{const m=S().my?.[k];return m?.b&&!m.del?m:null};
const tgt=r=>PHR[r.w]?PHR[r.w].t:[[r.w,wpy(r.w)]];
const box=r=>{const l=S().srs[r.w]?.[0]||0,P=PHR[r.w];return`${P&&fixOf(r.w)?bad(fixOf(r.w).b):''}${r.h||P&&l<2&&r.k==='pvi'?`<p class="luhi">${ini(tgt(r))}</p>`:''}${askbox(r.v,P?'Gõ chữ Hán hoặc pinyin':'Gõ từ hoặc pinyin, không cần dấu',r.nt)}${r.h||P&&l<2?'':'<button class="sv luc" data-a="rhint">Gợi ý chữ đầu</button>'}`};
function judge(r,x){if(PHR[r.w]){const p=sim(tgt(r),x);return{g:p>=85?2:p>=60?1:0,p}}
 const a=let_(x),b=[can(low(wpy(r.w))),let_(r.w)];if(x.trim()===r.w||b.includes(a))return{g:2};const tw=c.twins(r.w).find(w=>x.trim()===w||a===can(low(wpy(w))));if(tw)return{g:1,tw};
 return{g:b.some(k=>k.length>1&&a.includes(k))||a.length>2&&Math.min(...b.map(k=>lev(a,k)))<2?1:0}}
const TXT=['Chưa đúng. Xem lại rồi chọn Quên để app hỏi lại hôm nay.','Gần đúng rồi. Chọn Khó hoặc Nhớ tuỳ bạn.','Bạn nhớ đúng rồi! Chọn Nhớ nhé.'];
const res=r=>r.a?`<div class="lur ${r.a.g===2?'y':'n'}" data-r="${r.a.g}" role="status"><b>${r.a.tw?`Từ ${r.a.tw} cũng nghĩa này, nhưng thẻ này hỏi từ khác.`:TXT[r.a.g]}</b><p>Bạn trả lời: <span lang="zh">${esc(r.v)}</span>${r.a.p!=null?`. Khớp ${r.a.p}%`:''}</p>${fixOf(r.w)?.w?`<p class="sm">${esc(fixOf(r.w).w)}</p>`:''}</div>`:fixOf(r.w)?.w?`<div class="note">${esc(fixOf(r.w).w)}</div>`:'';
function revDone(r,x){r.v=x.trim();r.a=judge(r,r.v);r.nt='';c.A().flip()}

/* ---------- Micro và gửi câu trả lời ---------- */
const cur=()=>view.les?st():view.rc&&view.tab==='rev'&&!view.flip?view.rc:null;
const end=(s,x)=>{if(s.k==='use')useDone(s,x);else if(s.k==='rec')recDone(s,x);else revDone(s,x)},redraw=()=>view.les?c.les():c.draw();
function lmic(){const s=cur();if(!s)return;c.listen({start(){on(true);put('Đang nghe…')},part:put,done(x,alts=[x]){if(cur()!==s)return;
  // Lấy phương án nghe khớp nhất. Chưa đúng thì cho nói lại hoặc sửa bằng tay, vì máy có thể nghe nhầm
  const good=y=>s.k==='use'?(has(getU(s).w,y)?100:0):s.k==='rec'?sim(s.t,y):sim(tgt(s),y),b=[...alts].sort((p,q)=>good(q)-good(p))[0];s.v=b;
  if(good(b)>=(s.k==='use'?100:PHR[s.w]||s.k==='rec'?80:100)){end(s,b);return}s.nt=`Máy nghe được: ${b}. Bạn nói lại, sửa ở ô dưới, hoặc xem đáp án.`;redraw()},fail(){if(cur()!==s)return;s.nt='Chưa nghe rõ. Bấm micro rồi nói lại nhé.';redraw()}})}
document.addEventListener('submit',e=>{if(e.target.id!=='lf')return;const s=cur(),x=$('#lt').value;if(!s)return;if(!x.trim()){$('#lt').focus();return}c.bump();$('#lt').blur();c.rec()?.abort?.();end(s,x)});
document.addEventListener('input',e=>{if(e.target.id==='lt'){const s=cur();if(s)s.v=e.target.value}if(e.target.id==='fq'){view.fq=e.target.value;const l=$('#fvl');if(l)l.innerHTML=flist()}});

/* ---------- Cách nói khác ---------- */
// Đóng vai: nói theo cách nào trong các cách cũng được, lấy cách khớp nhất
const ways=l=>[{t:l.t,vi:l.vi},...(l.alt||[]).filter(x=>x?.t)];
const best=(l,alts)=>ways(l).flatMap((y,w)=>alts.map(a=>({t:a,...score(rawT(y.t),a),w}))).sort((a,b)=>b.pct-a.pct||a.w-b.w)[0];
const way=(l,r)=>r?.w?{...l,...ways(l)[r.w]}:l;
const arow=x=>`<div class="crw"><div>${zh(x.t)}<p class="sm">${x.vi}</p></div>${ax(play(rawT(x.t)),sk(x.t,x.vi))}</div>`;
const alts=(l,o)=>{const a=ways(l).slice(1);return a.length?`<details class="lua"${o?' open':''}><summary>${a.length} cách nói khác</summary>${a.map(arow).join('')}</details>`:''};

/* ---------- Sổ lỗi: câu AI đã sửa tự vào thẻ ôn ---------- */
const DAYN=12,LESN=5,MAXN=150,isT=t=>new Date(t).toDateString()===new Date().toDateString();
const fixes=()=>Object.entries(S().my||{}).filter(([k,m])=>m.b&&!m.del&&S().srs[k]?.[0]>=0).sort((a,b)=>b[1].at-a[1].at);
function keepFix(f){const s=S(),my=s.my??={},one=(x,n)=>String(x??'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,n),b=one(f.b,200),z=one(f.zh,120),k='p:'+z;if(!b||!H.test(z)||[...z].filter(x=>H.test(x)).length<2||my[k]?.b&&!my[k].del)return 0;
 // Chỉ khác chữ đồng âm hoặc dấu câu thì không phải lỗi; lỗi đã có trong sổ thì thôi
 const lb=let_(b);if(lb===let_(z))return 0;const all=fixes();if(all.some(([,m])=>let_(m.b)===lb)||all.filter(([,m])=>isT(m.at)).length>=DAYN||f.tk&&all.filter(([,m])=>m.s&&isT(m.at)).length>=LESN)return 0;
 my[k]={t:f.tk||SK.rub(z,f.py),vi:one(f.vi,200),at:Date.now(),b,w:one(f.w,220),...(f.tk?{s:1}:{})};PHR[k]=null;delete PHR[k];SK.reg();if(!(s.srs[k]?.[0]>0))s.srs[k]=[1,today()+1,Date.now()];
 if(all.length>=MAXN)for(const[q]of all.sort((x,y)=>s.srs[y[0]][0]-s.srs[x[0]][0]||x[1].at-y[1].at).slice(0,all.length-MAXN+1)){my[q]={del:1,at:Date.now()};s.srs[q]=[-1,9e9,Date.now()];delete PHR[q]}
 save();return 1}
function fixPage(){const l=fixes();if(!l.length)return`${mas('改','gǎi','sửa')}<h1>Sổ lỗi đang trống</h1><p>Câu ngữ pháp bạn chọn sai trong bài học và câu AI sửa cho bạn ở tab Nói tự vào đây, kèm câu sai và lý do. Mỗi ngày tối đa ${DAYN} câu, và từ hôm sau chúng vào thẻ ôn.</p>`;
 return`<h1>Sổ lỗi của tôi</h1><p>${l.length} câu bạn từng nói hoặc chọn sai. Câu nào thuộc rồi thì bỏ ra.</p><button class="btn" data-a="lugo" data-k="fix">Luyện lại ${Math.min(10,l.length)} câu</button><div class="lul">${l.slice(0,view.fixn||30).map(([k,m])=>`<div class="tip luf"><div class="lux"><span class="sm">Câu cũ</span>${H.test(m.b)?zh(SK.rub(m.b)):`<p>${esc(m.b)}</p>`}</div><div class="row">${zh(m.t)}${play(rawT(m.t))}</div><p>${esc(m.vi)}</p>${m.w?`<p class="sm">${esc(m.w)}</p>`:''}<button class="sv" data-a="fixrm" data-k="${esc(k)}">Bỏ khỏi sổ</button></div>`).join('')}</div>${l.length>(view.fixn||30)?'<button class="btn g" data-a="fixmore">Xem thêm</button>':''}`}

/* ---------- Mục yêu thích ---------- */
const SLOW='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="M4 15.500a6.500 6.500 0 0 1 13 0z"/><path d="M17 15.500h1.500a2.500 2.500 0 1 0-2.200-3.700M7 15.500V18M14 15.500V18"/></svg>';
const FMAX=500,HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/></svg>';
const LIVE=new Map,fav=k=>{const x=S().fav?.[k];return!!x&&!x.x};
// Câu nào vẽ ra thì nhớ lại chữ, pinyin, nghĩa, để bấm tim là lưu được
const sk=(t,vi)=>{const k='s:'+rawT(t);if(!LIVE.has(k))LIVE.set(k,{t,vi});return k};
const ht=(k,l='')=>`<button class="ht${l?' w':''}" data-a="fav" data-k="${esc(k)}" aria-pressed="${fav(k)}" aria-label="${l||'Yêu thích'}">${HEART}${l?`<span>${l}</span>`:''}</button>`;
// Nút rùa: đọc chậm đúng câu đó
const slo=t=>`<button class="ht slo" data-a="slow" data-t="${esc(t)}" aria-label="Nghe chậm">${SLOW}</button>`;
const ax=(p,k)=>`<span class="ax">${p}${ht(k)}</span>`;
let IDX=null;const idx=()=>{if(IDX)return IDX;IDX=new Map;const add=x=>{if(x?.t&&x.vi)IDX.set(rawT(x.t),x)};for(const w in EXAMPLES)EXAMPLES[w].forEach(add);for(const L of DAYS)(L.lines||[]).forEach(l=>ways(l).forEach(add));for(const k in PHR)if(!S().my?.[k])add(PHR[k]);for(const g of GT)g.lines.forEach(l=>ways(l).forEach(add));return IDX};
const sen=k=>{const x=S().fav?.[k];return x?.t?{t:tz(x.t),vi:x.v||''}:idx().get(k.slice(2))||LIVE.get(k)};
const lesn=id=>byDay[id]||XL[id],favs=()=>Object.entries(S().fav||{}).filter(([k,x])=>!x.x&&ok(k)).sort((a,b)=>b[1].at-a[1].at).map(x=>x[0]);
const ok=k=>{const i=k.slice(2);return k[0]==='w'?!!WORDS[i]:k[0]==='s'?!!sen(k):k[0]==='g'?!!GRAMMAR[i]:!!lesn(i)};
const enc=t=>t.map(x=>x[1]?x[0]+' '+x[1]:x[0]).join('/');
const TAB=[['','Tất cả'],['w','Từ'],['s','Câu'],['g','Ngữ pháp'],['l','Bài']];
const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const txt=k=>{const i=k.slice(2);if(k[0]==='w')return i+' '+WORDS[i].p+' '+WORDS[i].p.replace(/ /g,'')+' '+WORDS[i].vi;if(k[0]==='s'){const x=sen(k);return i+' '+x.t.map(y=>y[1]||'').join('')+' '+x.vi}return k[0]==='g'?GRAMMAR[i].t:lesn(i).title+' '+(lesn(i).sub||'')};
const frow=k=>{const i=k.slice(2),hd=view.fhd;if(k[0]==='w'){const w=WORDS[i];return`<div class="w" data-fk="${i}"><div><span lang="zh">${i}</span> <em>${w.p}</em>${hd?'':`<br>${w.vi}`}<br><button class="lkb" data-a="card" data-w="${i}">Xem cách dùng, cách viết</button></div>${ax(play(i),k)}</div>`}
 if(k[0]==='s'){const x=sen(k);return`<div class="w" data-fk="${esc(i)}"><div>${zh(x.t)}${hd?'':`<p>${x.vi}</p>`}</div>${ax(play(i),k)}</div>`}
 if(k[0]==='g')return`<details class="gd"><summary><b>${GRAMMAR[i].t}</b><small>Ngữ pháp</small></summary><div class="tip">${gbody(+i)}</div></details>`;
 return`<div class="sr"><button class="scene" data-a="open" data-d="${i}"><b>${lesn(i).title}</b><small>${lesn(i).sub||lesn(i).mission||''}</small></button>${ht(k)}</div>`};
function flist(){const q=flat((view.fq||'').trim()),f=view.ff||'',l=favs().filter(k=>(!f||k[0]===f)&&(!q||flat(txt(k)).includes(q)));if(!l.length)return`<p>${q?'Không có mục nào khớp.':'Chưa có mục nào ở đây.'}</p>`;
 const n=view.fn||40,a=l.slice(0,n);return TAB.slice(1).map(([g,t])=>{const x=a.filter(k=>k[0]===g);return x.length?`${f?'':`<h2 data-h="1">${t}</h2>`}${x.map(frow).join('')}`:''}).join('')+(l.length>n?'<button class="btn g" data-a="favmore">Xem thêm</button>':'')}
function favPage(){const l=favs();if(!l.length)return`${mas('爱','ài','yêu')}<h1>Chưa có mục yêu thích</h1><p>Bấm trái tim cạnh từ, câu, ngữ pháp hoặc bài học bạn thích. Tất cả sẽ nằm ở đây để mở ra học bất cứ lúc nào.</p><button class="btn" data-a="tab" data-k="look">Tìm từ và câu</button>`;
 const f=view.ff||'',can_=l.some(k=>'wsg'.includes(k[0])&&(!f||k[0]===f));return`<h1>Mục yêu thích</h1>${can_?`<button class="btn" data-a="lugo" data-k="fav">Luyện các mục này</button>`:''}<div class="seg fvs">${TAB.map(([k,t])=>`<button data-a="ftab" data-k="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>${l.length>8?`<input type="search" id="fq" aria-label="Tìm trong mục yêu thích" placeholder="Tìm trong mục yêu thích" value="${esc(view.fq||'')}">`:''}${l.some(k=>'ws'.includes(k[0]))&&!/[gl]/.test(f)?`<div class="tabs"><button data-a="fplay">Nghe hết</button><button data-a="fhide" aria-pressed="${!!view.fhd}">${view.fhd?'Hiện nghĩa':'Ẩn nghĩa'}</button></div>`:''}<div id="fvl">${flist()}</div>`}
function favTo(e){const s=S(),F=s.fav??={},k=e.k,on=!fav(k);if(on&&favs().length>=FMAX){toast(`Bạn đã có ${FMAX} mục yêu thích. Bỏ bớt vài mục để thêm mục mới.`);return}
 if(on){const o={at:Date.now()},x=k[0]==='s'&&!idx().has(k.slice(2))&&(LIVE.get(k)||sen(k));if(x){o.t=enc(x.t);o.v=x.vi}F[k]=o}else F[k]={x:1,at:Date.now()};
 const old=Object.keys(F).filter(q=>F[q].x).sort((a,b)=>F[b].at-F[a].at).slice(200);for(const q of old)delete F[q];
 save();document.querySelectorAll('[data-a=fav]').forEach(b=>{if(b.dataset.k===k)b.setAttribute('aria-pressed',on)});const n=$('.fvn');if(n)n.textContent=favs().length||'';if(on&&favs().length===1)toast('Đã lưu. Xem lại trong Ôn tập, mục Yêu thích.')}

/* ---------- Trang Ôn tập có ba phần ---------- */
const seg=()=>{const r=view.rv||'',f=favs().length,m=fixes().length;return`<div class="in lus"><div class="seg" role="group" aria-label="Phần ôn tập">${[['','Thẻ ôn',''],['f','Yêu thích',f],['m','Sổ lỗi',m]].map(([k,t,n])=>`<button data-a="rvt" data-k="${k}" aria-pressed="${r===k}">${t} <small${k==='f'?' class="fvn"':''}>${n||''}</small></button>`).join('')}</div></div>`};
const page=cards=>seg()+(view.rv==='f'?`<div class="in">${favPage()}</div>`:view.rv==='m'?`<div class="in">${fixPage()}</div>`:cards());

/* ---------- Lượt luyện riêng ---------- */
XL.lu={title:'Luyện riêng',sub:'',mission:'',role:'',lines:[],extra:1,lu:1};
const NM={use:'Nói câu với từ đã học',fix:'Luyện sổ lỗi',fav:'Luyện mục yêu thích',own:'Tình huống của bạn'};
function build(k){if(k==='use'){let l=shuf(useAll());if(!l.length)l=[0,1,2].map(g=>({k:'use',u:'1.'+g}));return l.slice(0,8)}
 if(k==='fix'){const s=S();return fixes().sort((a,b)=>s.srs[a[0]][0]-s.srs[b[0]][0]||s.srs[a[0]][1]-s.srs[b[0]][1]).slice(0,10).map(([,m])=>recS(m.t,m.vi,m.b,m.w))}
 if(k==='fav'){const f=view.ff||'',l=shuf(favs().filter(x=>!f||x[0]===f)),g=x=>l.filter(y=>y[0]===x).map(y=>y.slice(2)),w=g('w').slice(0,f==='w'?8:4),s=g('s').slice(0,f==='s'?8:5),r=g('g').slice(0,f==='g'?5:2);
  return[...wordSteps(w),...s.map(t=>{const x=sen('s:'+t);return recS(x.t,x.vi)}),...r.flatMap(d=>shuf(gqs(+d)).slice(0,2))]}
 const o=S().own?.[k.slice(4)];if(!o?.r)return[];const ls=o.r.map(x=>({who:x.me?'B':'A',t:SK.rub(x.zh,x.py),vi:esc(x.vi)})),me=ls.some(l=>l.who==='B');return[grole(me?ls:ls.map(l=>({...l,who:'B'})),{solo:!ls.some(l=>l.who==='A')||!me})]}
function go(k){hush();const l=build(k);if(!l.length){toast('Chưa có gì để luyện ở phần này.');return}view.chat=null;view.les={day:'lu',lu:k,i:0,st:[...l,{k:'end'}]};c.les(true)}
const A={lmic,lhint(){const s=st();if(s){s.h=s.k==='use'?s.h||getU(s).d<15?2:1:1;c.les()}},lshow(){const s=st();c.rec()?.abort?.();if(s.k==='use')useDone(s,'');else recDone(s,'')},lagain(){hush();const s=st();Object.assign(s,{d:0,v:'',r:null,err:'',nt:''});c.les()},lai:ai,rhint(){const r=view.rc;if(r){r.h=1;c.draw()}},
 lugo(e){go(e.k)},rvt(e){hush();view.rv=e.k;view.fq='';view.flip=false;view.rc=null;c.draw();$('#main').scrollTop=0;if(!e.k)c.rsay()},fav:favTo,ftab(e){view.ff=e.k;view.fn=0;c.draw()},fhide(){view.fhd=!view.fhd;c.draw()},favmore(){view.fn=(view.fn||40)+60;$('#fvl').innerHTML=flist()},fixmore(){view.fixn=(view.fixn||30)+30;c.draw()},
 fixrm(e){const k=e.k,m=S().my?.[k];if(!m)return;S().my[k]={del:1,at:Date.now()};S().srs[k]=[-1,9e9,Date.now()];delete PHR[k];save();const y=$('#main').scrollTop;c.draw();$('#main').scrollTop=y;toast('Đã bỏ câu này khỏi sổ lỗi.')},
 async fplay(e,b){const lab=t=>{if(b.isConnected)b.lastChild.textContent=t};if(b.dataset.on){hush();b.dataset.on='';lab('Nghe hết');return}const q=c.seq();b.dataset.on=1;lab('Dừng');for(const x of[...document.querySelectorAll('[data-fk]')]){if(q!==c.seq()||!b.isConnected)break;document.querySelectorAll('[data-fk]').forEach(y=>y.classList.toggle('on',y===x));x.scrollIntoView({block:'nearest'});await say(x.dataset.fk);if(q===c.seq())await new Promise(r=>setTimeout(r,450))}document.querySelectorAll('[data-fk]').forEach(y=>y.classList.remove('on'));b.dataset.on='';lab('Nghe hết')}};
return{A,use,is:s=>s.k==='use'||s.k==='rec',draw:s=>s.k==='use'?[usev(s),usef(s)]:[recv(s),recf(s)],box,res,fixOf,best,way,alts,ht,slo,SLOW,ax,sk,page,keepFix,fixes,go,name:k=>NM[k.slice(0,3)],t:{has,sim,judge,let_,getU,favs,build,idx}}}
