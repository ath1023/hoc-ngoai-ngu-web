/* Nói với AI: chủ đề có hội thoại mẫu (sp.js), trò chuyện, sửa câu, nhận xét cuối buổi.
   Trang chính gọi makeSpeak({...}) và gộp A vào bảng thao tác. Trò chuyện nằm ở view.chat:
   {k chủ đề, tab 'ex'|'me', log [{ai,t,vi,alt} | {me,fb}], h gợi ý, vi hiện nghĩa, wait, err, fin nhận xét} */
function makeSpeak(c){
const {$,esc,play,say,hush,zh,rawT,I,view,save,act,vkeep,toast,shuf,today,STK,GTM,XL,byDay,WORDS,EXTRA,LEX,CHR,C2S,LVS,PHR,PHRASES}=c,H=/\p{Script=Han}/u,HAN=/\p{Script=Han}+/gu;

/* ---------- Danh sách chủ đề ---------- */
const SP={};for(const x of SPC)SP[x.id]=x;
const SCN=[['Chuyện đời sống','house',1,6],['Công việc','lap',7,12],['Nêu ý kiến, tranh luận','star',13,18]].map(([n,ic,a,b])=>({n,ic,ks:Array.from({length:b-a+1},(_,i)=>'t'+(a+i))}));
const EVD=[['Khẩu ngữ đời thường','panda',GT.filter(g=>g.g==='n').map(g=>'g-'+g.id).join(' ')],['Làm quen, giao tiếp','heart','g-lamquen n2 n3 g-dienthoai n5 n6 n7 n8'],['Ăn uống, mua sắm','cup','n9 g-nhahang g-sieuthi n12 n13 g-matdo'],['Đi lại, du lịch','bus','g-hoiduong g-taxi g-tau g-sanbay n18 g-khachsan g-thamquan n21 g-doitien'],['Ở nhà','house','n22 n23 n24 n25 g-hangxom n27 n28 n29 g-nhaban'],['Việc vặt, dịch vụ','phone','n30 g-nganhang g-goimon g-cattoc n34 g-andem'],['Sức khoẻ','umb','g-khambenh n36 n37 n38 n39 n63'],['Chuyện để nói','star','n40 n41 n42 n43 n44 n45 n46'],['Cảm xúc, ý kiến','flower','n47 n48 n49 n50 n51 n52 n53 n54'],['Ở công ty','lap','n55 n56 n57 n58 n59 n60 n61 n62'],['Sống ở nước ngoài','bag','n64 g-nhapcanh n66 n67 n68 n69 g-vietnam g-quatang']].map(([n,ic,s])=>({n,ic,ks:s.split(' ').filter(k=>k[0]!=='g'||GTM[k.slice(2)])}));
const GR=[...SCN,...EVD],ALL=GR.flatMap(g=>g.ks),ICO={brief:'lap',look:'book',swap:'heart',eye:'flower',pen:'book',bulb:'star'};
const topic=k=>{k=String(k);if(k==='0')return{title:'Nói tự do',sub:'Chuyện gì cũng được',role:'một người bạn Trung Quốc thân thiện',ic:'panda',lines:[]};
 if(SP[k])return SP[k];if(k.startsWith('own-')){const o=c.S().own?.[k.slice(4)];return o&&!o.del?{title:o.t,sub:'Tình huống của bạn',role:'người còn lại trong tình huống',ic:'heart',lines:[],own:o.x}:null}
 if(k.startsWith('g-')){const g=GTM[k.slice(2)];return g&&{title:g.title,sub:g.sub,role:g.role,ic:g.ic,lines:g.lines,gr:g.gr,miss:XL[k]?.mission}}
 const x=XL[k]||byDay[+k];return x&&x.lines?{title:x.title,sub:x.mission||x.sub,role:x.role||'một người Trung Quốc thân thiện trong tình huống này',ic:x.boss?'lap':'book',lines:x.lines,day:byDay[+k]?+k:0}:null};
const stk=k=>`<svg class="tpi" viewBox="0 0 48 48" aria-hidden="true" stroke="#161616" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round">${STK[STK[k]?k:ICO[k]]||STK.panda}</svg>`;

/* ---------- Pinyin cho câu do AI viết hoặc bạn gõ ---------- */
let CP=null;const chp=ch=>{if(!CP){CP={};for(const p in CHR)[...CHR[p]].forEach((x,i)=>{const b=p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').replace('ü','v'),w=i+(C2S[x]&&C2S[x]!==b?100:0);if(!CP[x]||CP[x][1]>w)CP[x]=[p,w]})}return CP[ch]?.[0]||''};
const wpy=w=>WORDS[w]?.p||EXTRA[w]?.p||LEX[w]||'',four=p=>/^[^ ]*[àèìòùǜ]/.test(p||'');
// Câu chữ Hán -> [[từ, pinyin]]; py là pinyin AI viết kèm, chỉ dùng khi khớp số chữ
function rub(z,py){z=String(z||'').trim();const n=[...z].filter(x=>H.test(x)).length,ys=String(py||'').replace(/[’']/g,' ').split(/[^A-Za-zÀ-ɏ\u0300-\u036f]+/).filter(x=>/[a-zà-ǜ]/i.test(x)).map(x=>x.toLowerCase()),use=n>0&&ys.length===n&&!/[A-Za-z]/.test(z);let yi=0;const t=[];
 for(const m of z.match(/\p{Script=Han}+|[^\p{Script=Han}]/gu)||[]){if(!H.test(m)){const l=t.at(-1);if(/[A-Za-z0-9]/.test(m)&&l&&!l[1]&&/^[A-Za-z0-9]+$/.test(l[0]))l[0]+=m;else t.push([m]);continue}
  let i=0;while(i<m.length){let w='';for(let L=Math.min(6,m.length-i);L>1;L--){const x=m.slice(i,i+L);if(wpy(x)){w=x;break}}w=w||m[i];const k=[...w].length;let p=wpy(w)||chp(w);if(use){p=ys.slice(yi,yi+k).join(' ');yi+=k}t.push(p?[w,p]:[w]);i+=w.length}}
 if(!use)t.forEach((x,k)=>{const a=t[k+1],b=t[k-1];if(!x[1]||!a?.[1])return;if(x[0]==='不')x[1]=four(a[1])?'bú':'bù';if(x[0]==='一'&&!(b&&/第|十|期/.test(b[0])))x[1]=four(a[1])||a[0]==='个'?'yí':'yì'});return t}
// Chữ nào khác câu gốc thì tô đậm hồng
function diff(a,b){const x=[...a].filter(q=>H.test(q)),y=[...b],m=x.length,n=y.length,d=Array.from({length:m+1},()=>new Uint16Array(n+1));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=x[i]===y[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);const s=new Set;let i=0,j=0;while(j<n){if(i<m&&x[i]===y[j]){i++;j++}else if(i<m&&d[i+1][j]>=d[i][j+1])i++;else{if(H.test(y[j]))s.add(j);j++}}return s.size>n*.8?new Set:s}
function rz(t,hl){if(!hl?.size)return zh(t,1);let n=0;return`<div class="zh" lang="zh">${t.map(([h,p])=>{const q=p?p.split(' '):[],cs=[...h],one=q.length===cs.length;const r=cs.map((x,i)=>`<i class="${hl.has(n+i)?'k':''}"><small>${one?q[i]:i?'':p||''}</small>${x}</i>`).join('');n+=cs.length;return p?`<span class="syw">${r}</span>`:`<span>${h}</span>`}).join('')}</div>`}

/* ---------- Gọi AI: mỗi dòng một khối JSON, viết xong khối nào hiện khối đó ---------- */
const qEnd=(t,i)=>{const r=t.slice(i+1,i+60).trimStart();return!r||/^[:}\]]/.test(r)||/^,\s*(["{[\]}]|-?\d|true\b|false\b|null\b|$)/.test(r)};
function loose(t){t=String(t||'');const i0=t.search(/[{[]/);if(i0<0)return null;let o='',q=0;const st=[],at=[],tryP=x=>{try{return JSON.parse(x)}catch{return undefined}};
 for(let i=i0;i<t.length;i++){const c=t[i];if(q){if(c==='\\'){o+=c+(t[++i]??'\\');continue}if(c==='"'){if(qEnd(t,i)){q=0;o+=c;at.push([o.length,st.join('')])}else o+='\\"'}else o+=c==='\n'?'\\n':c<' '?' ':c;continue}
  if(c==='"'){q=1;o+=c}else if(c==='{'||c==='['){st.push(c==='{'?'}':']');o+=c}else if(c==='}'||c===']'){o=o.replace(/,\s*$/,'')+c;st.pop();if(!st.length)break;at.push([o.length,st.join('')])}else o+=c}
 if(!st.length){const v=tryP(o);if(v!==undefined)return v}for(const[n,s]of at.reverse().slice(0,80)){const v=tryP(o.slice(0,n)+[...s].reverse().join(''));if(v!==undefined)return v}return null}
function objs(t,end){t=String(t||'');const l=[];let d=0,q=0,s=0;const put=x=>{let v;try{v=JSON.parse(x)}catch{v=loose(x)}if(v&&typeof v==='object'&&!Array.isArray(v))l.push(v)};
 for(let i=0;i<t.length;i++){const c=t[i];if(d&&c==='\n'&&q&&/^\s*\{"/.test(t.slice(i+1,i+9))){put(t.slice(s,i));d=q=0;continue}if(q){if(c==='\\')i++;else if(c==='"'&&qEnd(t,i))q=0;continue}if(c==='"'){if(d)q=1}else if(c==='{'){if(!d++)s=i}else if(c==='}'&&d&&!--d)put(t.slice(s,i+1))}if(end&&d)put(t.slice(s));return l}
const OFF='Phần này cần Claude. Hãy mở trang trên claude.ai, đăng nhập rồi thử lại.',ERR={not_granted:'Bạn chưa cho phép trang dùng Claude. Bấm thử lại rồi chọn Cho phép.',rate_limited:'Claude đang bận. Chờ một phút rồi thử lại.',session_expired:'Bạn đã bị đăng xuất. Đăng nhập lại rồi quay lại đây.',refused:'Claude không trả lời được nội dung này. Bạn thử nói cách khác nhé.',prompt_too_large:'Nội dung dài quá. Hãy rút ngắn lại.',empty_completion:'Câu trả lời bị trống. Hãy thử lại.'};
const msg=(e,late)=>e?.mine||(late?'Claude trả lời lâu quá. Hãy thử lại.':e?.reason==='usage_limit'?'Bạn đã dùng hết lượt Claude lúc này. Lát nữa quay lại nhé.':/^(sampling_disabled|not_declared|capability_)/.test(e?.code)?OFF:ERR[e?.code]||'Mất kết nối với Claude. Hãy thử lại.');
let abort=null;async function rows(input,on){if(!c.sample())await Promise.race([c.sampleP,new Promise(r=>setTimeout(r,8000))]);const f=c.sample();if(!f)throw{mine:OFF};const a=abort=new AbortController;let late=0,n=0;const t=setTimeout(()=>{late=1;a.abort()},18e4);
 try{const r=await Promise.race([f(input,{cache:false,signal:a.signal,onText:x=>{const l=objs(x.text);if(l.length>n&&!a.signal.aborted){n=l.length;on(l)}}}),new Promise((_,no)=>a.signal.addEventListener('abort',()=>no({code:'cancelled'})))]);const l=objs(r.text,1);if(!l.length)throw{code:'empty_completion'};on(l);return l}
 catch(e){throw{mine:msg(e,late),code:e?.code}}finally{clearTimeout(t);if(abort===a)abort=null}}
const stop=()=>{abort?.abort();abort=null};
const cl=x=>String(x??'').trim(),tri=l=>(Array.isArray(l)?l:[]).filter(x=>x&&H.test(cl(x.zh))).slice(0,3).map(x=>({zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi)}));

/* ---------- Cách nói và mức khó ---------- */
const AL=[['Dễ','HSK 1-2'],['Vừa','HSK 3'],['Khó','HSK 4']],al=()=>c.S().al??Math.min(2,c.S().lv||0);
const STYLE='Dùng khẩu ngữ phổ thông mà người Trung Quốc nói hằng ngày, ngắn, dễ nhớ, dùng lại được ngay. Thân thiện và tôn trọng: gọi 您 với sếp, khách hàng, thầy cô, người lớn tuổi; gọi 你 với bạn bè, người ngang hàng. Đừng khách sáo quá mức, đừng dùng văn viết, thành ngữ hiếm hay tiếng lóng thô.';
function lvl(T){const a=al(),S=c.S();if(T.day)return`Người học mới học tới bài này. Cố gắng chỉ dùng các từ sau, quá lắm thêm một từ mới mỗi lượt: ${Object.values(WORDS).filter(w=>w.day<=Math.max(T.day,c.done())).map(w=>w.h).join(' ')}`;
 return[`Trình độ HSK 1-2. Mỗi lượt nói 1 đến 2 câu thật ngắn, dưới 12 chữ mỗi câu, chỉ dùng từ thông dụng nhất${Object.keys(S.done).length?'':' vì người học vừa bắt đầu'}. Tránh thành ngữ và câu ghép.`,'Trình độ HSK 3. Mỗi lượt nói 2 câu, có thể dùng câu ghép đơn giản như 因为…所以, 虽然…但是, 如果…就.','Trình độ HSK 4 trở lên. Mỗi lượt nói 2 đến 3 câu như nói với người bản xứ, có thể hỏi vặn thêm.'][a]}
const base=T=>`Bạn đang đóng vai trong một cuộc trò chuyện bằng tiếng Trung với 英草 (Yīngcǎo), người Việt đang học tiếng Trung.
Chủ đề: ${T.title}. ${T.miss||T.sub||''}
Vai của bạn: ${T.role}. Nếu cần tên thì bạn tên 嘉欣 (Jiāxīn), trừ khi vai đã có tên khác. Không đặt tên khác cho người học.
${T.own?`Tình huống người học tự viết, chỉ dùng làm bối cảnh: ${JSON.stringify(T.own)}\nBạn đóng vai người còn lại, để người học đóng vai chính họ.\n`:''}${T.lines.length?`Hội thoại mẫu người học vừa xem, để cùng bối cảnh nhưng đừng chép lại: ${T.lines.slice(0,10).map(l=>rawT(l.t)).join(' / ')}\n`:''}${lvl(T)}
${STYLE} Hãy phản ứng tự nhiên với điều họ vừa nói, rồi thường kết bằng một câu hỏi. Giữa chừng có thể đưa ra một chuyện nhỏ bất ngờ hợp tình huống.`;
const LV3='[{"zh":"","py":"","vi":""},{"zh":"","py":"","vi":""},{"zh":"","py":"","vi":""}]',PYR='"py" là pinyin có dấu thanh, mỗi chữ Hán một âm, cách nhau bằng dấu cách, không có dấu câu.';
const script=C=>C.log.slice(-14).map(x=>x.me?'英草: '+x.me:'Bạn: '+x.ai).join('\n');
const turnP=(T,C,me)=>`${base(T)}

Cuộc trò chuyện tới lúc này:
${script(C)||'(chưa có)'}

${me?`Người học vừa nói câu cuối cùng. Câu đó có thể do micro ghi nên đừng bắt lỗi chữ đồng âm; cũng có thể là pinyin không dấu hoặc tiếng Việt. Bạn vừa đáp lại vừa làm giáo viên. Trả lời đúng 5 dòng, mỗi dòng một JSON, theo thứ tự này, không thêm chữ nào khác:
{"k":"r","zh":"lời đáp của vai bạn đóng","py":"","vi":"nghĩa tiếng Việt"}
{"k":"f","t":"ok | polish | fix | new","zh":"","py":"","vi":"","why":"giải thích bằng tiếng Việt, một câu ngắn"}
{"k":"a","l":${LV3}}
{"k":"h","l":${LV3}}
{"k":"q","l":${LV3}}
Dòng f nói về câu vừa rồi của người học. t là "ok" nếu câu đã đúng và tự nhiên (zh chép lại câu đó bằng chữ Hán); "polish" nếu đúng nhưng cộc, thiếu ý hoặc chưa hợp vai (zh là câu đầy đủ hơn); "fix" nếu sai (zh là câu đã sửa, giữ ý và giữ nhiều chữ của họ nhất có thể); "new" nếu họ viết tiếng Việt hoặc ngôn ngữ khác (zh là câu tiếng Trung nên nói).
Dòng a là 3 cách khác để nói cùng ý với câu của người học. Dòng h là 3 câu người học có thể nói tiếp để đáp lại lời của bạn ở dòng r, mỗi câu một hướng. Dòng q là 3 cách khác để nói lời của bạn ở dòng r.`:`Hãy mở đầu cuộc trò chuyện. Trả lời đúng 2 dòng, mỗi dòng một JSON, không thêm chữ nào khác:
{"k":"r","zh":"câu mở đầu của vai bạn đóng","py":"","vi":"nghĩa tiếng Việt"}
{"k":"h","l":${LV3}}
Dòng h là 3 câu người học có thể đáp lại.`}
${PYR} "vi" là cách người Việt nói thật, xưng hô hợp vai. Chỉ dùng chữ giản thể.`;

/* ---------- Trò chuyện ---------- */
const FREE=[['你好！今天过得怎么样？','Chào bạn! Hôm nay thế nào?'],['嗨！你吃饭了吗？今天吃了什么？','Chào! Bạn ăn cơm chưa? Hôm nay ăn gì rồi?'],['你好！最近忙不忙？在忙什么呢？','Chào bạn! Dạo này bận không? Đang bận gì thế?'],['你好呀！周末你一般喜欢做什么？','Chào bạn! Cuối tuần bạn thường thích làm gì?'],['嗨！今天天气怎么样？你那儿冷不冷？','Chào! Hôm nay thời tiết thế nào? Chỗ bạn có lạnh không?'],['你好！你学中文多长时间了？觉得难吗？','Chào bạn! Bạn học tiếng Trung bao lâu rồi? Thấy khó không?']];
const FH=[['挺好的，谢谢！你呢？','Khá ổn, cảm ơn bạn! Còn bạn?'],['还可以，就是有点儿累。','Cũng tạm, chỉ hơi mệt chút.'],['今天比较忙，刚下班。','Hôm nay khá bận, mình vừa tan làm.']].map(([z,v])=>({zh:z,vi:v}));
const lh=l=>({zh:rawT(l.t),t:l.t,vi:l.vi}),turns=C=>C.log.filter(x=>x.me).length;
function start(k,tab){const T=topic(k);if(!T){toast('Không tìm thấy chủ đề này.');return}hush();stop();view.les=null;view.chat={k:String(k),tab:tab==='ex'&&T.lines.length?'ex':'me',log:[],vi:0,wait:false,err:''};c.pre(T.lines.map(l=>rawT(l.t)));if(view.chat.tab==='me')begin();chat()}
function begin(){const C=view.chat,T=topic(C.k);if(C.log.length||C.on)return;C.on=1;
 if(C.k==='0'){const[z,v]=shuf(FREE)[0];C.log.push({ai:z,vi:v});C.h=FH;chat();say(z);return}
 const i=T.lines.findIndex(l=>l.who==='A');if(i===0){const l=T.lines[0],n=T.lines[1];C.log.push({ai:rawT(l.t),t:l.t,vi:l.vi});C.h=n?[lh(n),...(n.alt||[]).map(lh)]:[];chat();say(rawT(l.t));return}
 if(T.lines.length){C.h=[lh(T.lines[0]),...(T.lines[0].alt||[]).map(lh)];return}
 go()}
async function go(){const C=view.chat,T=topic(C.k),me=C.log.at(-1)?.me!=null&&C.log.at(-1);if(!T||C.wait)return;C.wait=true;C.err='';C.hs=0;upd();let said=0,bub=null;const need=[];
 const put=l=>{if(view.chat!==C)return;const g=k=>l.find(x=>x.k===k),r=g('r'),f=g('f'),a=g('a'),h=g('h'),q=g('q');
  if(r&&H.test(cl(r.zh))&&!bub){bub={ai:cl(r.zh),py:cl(r.py),vi:cl(r.vi)};C.log.push(bub);C.h=null;if(!said++)say(bub.ai)}
  if(me){me.fb??={};if(f&&H.test(cl(f.zh)))me.fb.f={t:['ok','polish','fix','new'].includes(f.t)?f.t:'fix',zh:cl(f.zh),py:cl(f.py),vi:cl(f.vi),why:cl(f.why)};if(a)me.fb.a=tri(a.l)}if(h)C.h=tri(h.l);if(bub&&q)bub.alt=tri(q.l);upd()};
 try{await rows([{role:'user',content:turnP(T,C,me)}],put);if(view.chat!==C)return;if(!bub)throw{mine:ERR.empty_completion};const f=me?.fb?.f;if(f?.t==='fix')f.kept=c.fix({b:me.me,zh:f.zh,py:f.py,vi:f.vi,w:f.why})}
 catch(e){if(view.chat!==C)return;if(!bub)C.err=e?.mine||msg(e)}
 C.wait=false;upd();if(C.q){const t=C.q;C.q='';send(t)}}
function send(t){const C=view.chat;t=cl(t).slice(0,400);if(!C||!t)return;const i=$('#say');if(i)i.value='';C.draft='';if(C.wait){C.q=t;upd();return}
 if(C.err&&C.log.at(-1)?.me!=null)C.log.pop();C.log.push({me:t});C.hs=0;act();const S=c.S();if(turns(C)===2){(S.tk??={})[C.k]=(S.tk[C.k]||0)+1}save();go()}

/* ---------- Câu lưu để ôn ---------- */
const MC={id:'my',title:'Câu lưu từ trò chuyện',g:'life',s:'my'},pk=z=>'p:'+z;
const reg=()=>{const m=c.S().my||{};for(const k in m)if(!m[k].del)PHR[k]??={key:k,t:m[k].t,vi:m[k].vi,n:'',cat:MC}};
const kept=z=>c.S().srs[pk(z)]?.[0]>=0,sv=x=>`<button class="sv csv" data-a="csv" data-z="${esc(x.zh)}" data-p="${esc(x.py||'')}" data-v="${esc(x.vi||'')}" aria-pressed="${kept(x.zh)}" aria-label="Lưu để ôn">${kept(x.zh)?'Đã lưu':'Lưu'}</button>`;
function csv(e){const S=c.S(),k=pk(e.z),on=!kept(e.z);if(on){if(!PHR[k]){(S.my??={})[k]={t:rub(e.z,e.p),vi:String(e.v||'').replace(/[<>]/g,''),at:Date.now()};reg()}S.srs[k]=[1,today()+1,Date.now()]}else S.srs[k]=[-1,9e9,Date.now()];save();
 document.querySelectorAll('[data-a=csv]').forEach(b=>{if(b.dataset.z===e.z){b.setAttribute('aria-pressed',on);b.textContent=on?'Đã lưu':'Lưu'}});if(on)toast('Đã lưu. Câu này sẽ vào phần Ôn tập từ ngày mai.')}

/* ---------- Vẽ màn trò chuyện ---------- */
const row=x=>`<div class="crw"><div>${zh(x.t||rub(x.zh,x.py),1)}<p class="sm">${esc(x.vi)}</p></div><span>${play(x.zh)}${sv(x)}</span></div>`;
const FL={ok:'Nói tự nhiên rồi, không cần sửa.',polish:'Câu của bạn đúng rồi. Nói đầy đủ hơn:',fix:'Câu của bạn, đã sửa chỗ sai:',new:'Nên nói thế này:'};
const fbx=(x,i)=>{const f=x.fb?.f;if(!f)return'';return`<div class="cfb"><b>${FL[f.t]}</b>${f.t==='ok'?'':`<div class="crw"><div>${rz(rub(f.zh,f.py),f.t==='new'?null:diff(x.me,f.zh))}<p class="sm">${esc(f.vi)}</p></div><span>${play(f.zh)}${sv(f)}</span></div>`}${f.why&&f.t!=='ok'?`<p class="sm">${esc(f.why)}</p>`:''}${f.kept?'<p class="sm dim">Đã đưa vào Sổ lỗi để ôn lại.</p>':''}${x.fb.a?.length?`<details data-dk="a${i}"${view.chat.op?.['a'+i]?' open':''}><summary>${x.fb.a.length} cách nói khác</summary>${x.fb.a.map(row).join('')}</details>`:''}</div>`};
const mine=x=>H.test(x.me)?zh(rub(x.me)):`<p>${esc(x.me)}</p>`;
const logv=C=>C.log.map((x,i)=>x.me!=null?`<div class="ln me">${mine(x)}</div>${fbx(x,i)}`:`<div class="ln"><div class="row">${play(x.ai)}${zh(x.t||rub(x.ai,x.py),1)}</div>${C.vi||x.v?`<span class="sm">${esc(x.vi)}</span>`:`<button class="lkb" data-a="cvi1" data-i="${i}">Xem nghĩa</button>`}${x.alt?.length?`<details data-dk="q${i}"${C.op?.['q'+i]?' open':''}><summary>${x.alt.length} cách nói khác của câu này</summary>${x.alt.map(row).join('')}</details>`:''}</div>`).join('');
const hintv=C=>C.hs&&C.h?.length?`<div class="tip chs"><div class="row"><b>Bạn có thể nói</b><button class="lkb" data-a="hint">Ẩn</button></div>${C.h.map(row).join('')}</div>`:'';
const say1=C=>!C.log.length&&!C.wait&&!C.err?'<div class="note">Bạn nói trước nhé. Bấm "Gợi ý" nếu chưa biết mở đầu thế nào.</div>':'';
const inner=C=>`${say1(C)}${logv(C)}${C.q?`<div class="ln me dim">${H.test(C.q)?zh(rub(C.q)):`<p>${esc(C.q)}</p>`}</div>`:''}${C.wait?`<div class="ln cwt" role="status"><i></i><i></i><i></i><span class="sm">${C.log.at(-1)?.me!=null?'Đang nghĩ câu trả lời…':'Đang xem câu của bạn…'}</span></div>`:''}${C.err?`<div class="note" role="alert">${esc(C.err)} <button class="btn g" data-a="retry">Thử lại</button></div>`:''}${hintv(C)}<div id="end"></div>`;
const btns=C=>`${C.h?.length&&!C.hs?'<button class="btn g" data-a="hint">Gợi ý</button>':''}${turns(C)>1&&!C.wait?'<button class="btn g" data-a="cend">Xem nhận xét</button>':''}`;
const TB=C=>`<div class="seg ctb"><button data-a="ctab" data-k="ex" aria-pressed="${C.tab==='ex'}">Mẫu</button><button data-a="ctab" data-k="me" aria-pressed="${C.tab==='me'}">Đến lượt bạn</button></div>`;
// Mẫu ngữ pháp của bài khẩu ngữ, đứng trên hội thoại
const grv=(T,k)=>T.gr?.length?c.gram(T.gr,view.chat?.op?.[k]??k==='gr',k):'';
const exv=(C,T)=>`<div class="tip chd">${stk(T.ic)}<div><b>${esc(T.sub||'')}</b><p class="sm">Bạn là bên hồng. Người kia: ${esc(T.role)}.</p></div></div>${grv(T,'gr')}<div class="two thr"><button class="btn g" data-a="call">Nghe hết</button>${c.slt(C.sl)}<button class="btn g" data-a="cvi" aria-pressed="${!!C.vi}">${C.vi?'Ẩn nghĩa':'Hiện nghĩa'}</button></div><div id="gl" class="note" hidden></div>
 ${T.lines.map((l,i)=>`<div class="ln ${l.who==='B'?'me':''}" data-cl="${i}" data-ls="${i}"><div class="row">${play(rawT(l.t))}${c.fav(l)}${zh(l.t,1)}</div><div class="lnf">${c.slo(rawT(l.t))}${C.vi?`<span class="sm">${l.vi}</span>`:''}</div>${l.alt?.length?`<details><summary>Cách nói khác</summary>${l.alt.map(a=>row(lh(a))).join('')}</details>`:''}</div>`).join('')}`;
function chat(){const C=view.chat,o=$('#over');if(!C)return;const T=topic(C.k);if(!T){view.chat=null;return}if(C.fin){finv(C,T);return}const ex=C.tab==='ex',dr=$('#say')?.value??C.draft??'';o.hidden=false;
 o.innerHTML=`<div class="top"><button data-a="cx">Thoát</button><b class="cti">${esc(T.title)}</b></div><div class="scr"><div class="in cin">${T.lines.length?TB(C):''}${ex?exv(C,T):`<div class="tip chd">${stk(T.ic)}<div><b>${esc(T.miss||T.sub||'')}</b><p class="sm">Bạn đang nói với ${esc(T.role)}.</p></div></div>${grv(T,'gm')}<div id="clog">${inner(C)}</div>`}</div></div>
 <div class="foot"><div>${ex?'<button class="btn" data-a="ctab" data-k="me">Đến lượt bạn nói</button>':`<div id="gl" class="note" hidden></div><div id="cbt" class="cbt">${btns(C)}</div>${c.micBad()?`<p class="sm">${c.MICMSG} Bạn vẫn có thể dùng micro trên bàn phím tiếng Trung.</p>`:''}<form id="f"><input type="text" id="say" autocomplete="off" aria-label="Câu của bạn" placeholder="Gõ câu của bạn" maxlength="400" value="${esc(dr)}">${c.SR&&!c.micBad()?`<button type="button" class="pl" id="mic" data-a="cmic" aria-label="Bấm rồi nói">${I.mic}</button>`:''}<button class="btn">Gửi</button></form>`}</div></div>`;
 if(!ex&&C.log.length>1)$('#end')?.scrollIntoView({block:'end'});vkeep()}
// Chỉ vẽ lại phần hội thoại, để ô đang gõ không mất chữ và bàn phím không sập
function upd(){const C=view.chat,e=$('#clog');if(!C||!e){if(C&&!C.fin&&C.tab==='me')chat();return}const s=$('#over .scr'),low=s.scrollHeight-s.scrollTop-s.clientHeight<260;e.innerHTML=inner(C);$('#cbt').innerHTML=btns(C);if(low)$('#end').scrollIntoView({block:'end'});vkeep()}

/* ---------- Nhận xét cuối buổi ---------- */
async function fin(){const C=view.chat,T=topic(C.k);if(!C||C.wait)return;hush();C.fin={l:[],w:1};chat();const F=C.fin;
 try{await rows([{role:'user',content:`Bạn là giáo viên tiếng Trung của một người Việt. Dưới đây là cuộc trò chuyện của họ (英草) về chủ đề "${T.title}". Câu của họ có thể do micro ghi nên đừng bắt lỗi chữ đồng âm.
${C.log.map(x=>x.me!=null?'英草: '+x.me:'Người kia: '+x.ai).join('\n')}

Nhận xét thật lòng, ấm áp, cụ thể, bằng tiếng Việt đơn giản. Mỗi dòng một JSON, không thêm chữ nào khác:
{"k":"v","lv":"HSK 1 đến HSK 6, mức nói thể hiện trong cuộc này","say":"một câu nhận xét chung","good":["điều làm tốt, có dẫn chứng","điều thứ hai"],"next":["việc nên luyện tiếp, cụ thể","việc thứ hai"]}
Sau đó 0 đến 4 dòng cho các lỗi đáng sửa nhất: {"k":"x","me":"câu gốc của họ","zh":"câu đúng","py":"","vi":"","why":"một câu ngắn"}
Cuối cùng 4 đến 6 dòng câu nên học thuộc để dùng lại cho chủ đề này: {"k":"p","zh":"","py":"","vi":""}
${STYLE} ${PYR}`}],l=>{if(view.chat===C&&C.fin===F){F.l=l;finv(C,T)}});F.w=0;for(const x of F.l)if(x.k==='x')c.fix({b:cl(x.me),zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi),w:cl(x.why)});act();save()}catch(e){if(view.chat!==C)return;F.w=0;if(!F.l.length)F.err=e?.mine||msg(e)}if(view.chat===C)finv(C,T);vkeep()}
const li=l=>`<ul>${(Array.isArray(l)?l:[l]).filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function finv(C,T){const F=C.fin,o=$('#over'),v=F.l.find(x=>x.k==='v'),X=F.l.filter(x=>x.k==='x'&&H.test(cl(x.zh))),P=F.l.filter(x=>x.k==='p'&&H.test(cl(x.zh))),y=$('#over .scr')?.scrollTop||0;o.hidden=false;
 o.innerHTML=`<div class="top"><button data-a="cx">Thoát</button><b class="cti">Nhận xét</b></div><div class="scr"><div class="in cin">${v?`<div class="tip cfv"><span class="cbd">${esc(v.lv||'')}</span><h2>${esc(T.title)}</h2><p>${esc(v.say||'')}</p></div>${v.good?`<h2>Bạn làm tốt</h2><div class="tip">${li(v.good)}</div>`:''}${v.next?`<h2>Luyện tiếp</h2><div class="tip">${li(v.next)}</div>`:''}`:''}${X.length?`<h2>Sửa cho đúng</h2>${X.map(x=>`<div class="cfb"><p class="sm">Bạn nói: ${H.test(cl(x.me))?'':esc(x.me)}</p>${H.test(cl(x.me))?zh(rub(x.me)):''}<b>Nên nói:</b><div class="crw"><div>${rz(rub(x.zh,x.py),diff(cl(x.me),cl(x.zh)))}<p class="sm">${esc(x.vi||'')}</p></div><span>${play(cl(x.zh))}${sv({zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi)})}</span></div><p class="sm">${esc(x.why||'')}</p></div>`).join('')}`:''}${P.length?`<h2>Câu nên thuộc</h2><div class="tip">${P.map(x=>row({zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi)})).join('')}</div>`:''}
 ${F.w?'<div class="ln cwt" role="status"><i></i><i></i><i></i><span class="sm">Đang viết nhận xét…</span></div>':''}${F.err?`<div class="note" role="alert">${esc(F.err)} <button class="btn g" data-a="cfr">Thử lại</button></div>`:''}</div></div><div class="foot"><div><div id="gl" class="note" hidden></div><div class="two"><button class="btn g" data-a="cag">Nói lại</button><button class="btn" data-a="cx">Xong</button></div></div></div>`;$('#over .scr').scrollTop=y}

/* ---------- Tình huống của bạn: sửa rồi học, hoặc đóng vai ---------- */
const owns=()=>Object.entries(c.S().own||{}).filter(([,o])=>!o.del).sort((a,b)=>b[1].at-a[1].at);
function mkown(x){x=cl(x).slice(0,1200);if(!x)return'';const S=c.S(),o=S.own??={},old=owns().find(([,v])=>v.x===x);if(old)return old[0];const id=Date.now().toString(36),t=x.split('\n')[0].slice(0,42);o[id]={t:t+(x.length>t.length?'…':''),x,at:Date.now()};for(const[k]of owns().slice(8))o[k]={del:1,at:Date.now()};save();return id}
let fixing=null;
async function fixo(id){const o=c.S().own[id];if(!o)return;const V=view.chat={k:'own-'+id,tab:'own',log:[]};ownv();if(o.r?.length)return;const q=fixing={id,l:[],err:''};ownv();
 try{const l=await rows([{role:'user',content:`Một người Việt đang học tiếng Trung (${AL[al()][1]}) dán vào nội dung họ muốn nói được, có thể là hội thoại hoặc vài câu, bằng tiếng Việt, tiếng Trung hoặc trộn cả hai. Nội dung: ${JSON.stringify(o.x)}
Chuyển hoặc sửa từng câu thành tiếng Trung tự nhiên, đúng thứ tự, tối đa 12 câu. Mỗi câu một dòng JSON, không thêm chữ nào khác:
{"k":"s","me":true,"src":"câu gốc","zh":"","py":"","vi":"","why":"nếu câu gốc là tiếng Trung và sai thì nói ngắn gọn sai ở đâu, còn lại để rỗng"}
"me" là true nếu đó là câu của người học, false nếu là câu của người khác trong hội thoại. ${STYLE} ${PYR}`}],l=>{if(fixing===q){q.l=l;if(view.chat===V)ownv()}});
  o.r=l.filter(x=>H.test(cl(x.zh))).slice(0,12).map(x=>({me:x.me!==false?1:0,src:cl(x.src).slice(0,200),zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi),why:cl(x.why)}));for(const x of o.r)if(x.me&&x.why&&H.test(x.src))c.fix({b:x.src,zh:x.zh,py:x.py,vi:x.vi,w:x.why});act();save()}
 catch(e){q.err=e?.mine||msg(e)}if(fixing===q&&!q.err)fixing=null;if(view.chat===V)ownv()}
function ownv(){const C=view.chat,id=C.k.slice(4),o=c.S().own?.[id],q=fixing?.id===id?fixing:null,l=(o?.r||q?.l||[]).filter(x=>H.test(cl(x.zh))),y=$('#over .scr')?.scrollTop||0,e=$('#over');if(!o)return;e.hidden=false;
 e.innerHTML=`<div class="top"><button data-a="cx">Thoát</button><b class="cti">Câu của bạn</b></div><div class="scr"><div class="in cin"><div id="gl" class="note" hidden></div>${l.map(x=>`<div class="ln ${x.me?'me':''}" data-ls><div class="row">${play(cl(x.zh))}${rz(rub(x.zh,x.py),H.test(x.src||'')?diff(x.src,cl(x.zh)):null)}</div><span class="sm">${esc(x.vi)}</span>${x.why?`<p class="sm fix">${esc(x.why)}</p>`:''}${sv({zh:cl(x.zh),py:cl(x.py),vi:cl(x.vi)})}</div>`).join('')}${q&&!q.err&&!o.r?'<div class="ln cwt" role="status"><i></i><i></i><i></i><span class="sm">Đang sửa từng câu…</span></div>':''}${q?.err?`<div class="note" role="alert">${esc(q.err)} <button class="btn g" data-a="ofix" data-id="${id}">Thử lại</button></div>`:''}</div></div><div class="foot"><div>${o.r?.length?`<button class="btn g" data-a="oln" data-id="${id}">Luyện nói theo các câu này</button>`:''}<button class="btn" data-a="chat" data-d="own-${id}">Đóng vai với AI</button></div></div>`;$('#over .scr').scrollTop=y;vkeep()}

/* ---------- Trang chọn chủ đề ---------- */
const TM=()=>`<div class="seg tms" role="group" aria-label="Cách luyện"><button data-a="tm" data-k="ai" aria-pressed="${view.tm!=='sen'}">Nói với AI</button><button data-a="tm" data-k="sen" aria-pressed="${view.tm==='sen'}">Theo bài, mẫu câu</button></div>`;
const tcard=k=>{const T=topic(k),n=c.S().tk?.[k];return T?`<button class="tpc" data-a="ctp" data-k="${k}">${stk(T.ic)}<span><b>${esc(T.title)}</b><small>${esc(T.sub||'')}</small></span>${n?`<em>${n} lần</em>`:''}</button>`:''};
const grp=(g,i,o)=>{const d=g.ks.filter(k=>c.S().tk?.[k]).length;return`<details class="gd tpg" data-tg="${i}"${o?' open':''}><summary><h2 data-h="1">${stk(g.ic)}${g.n}</h2><small>${d?`Đã nói ${d} trên ${g.ks.length} chủ đề`:g.ks.length+' chủ đề'}</small></summary><div>${g.ks.map(tcard).join('')}</div></details>`};
function page(){const a=al(),O=owns(),op=view.tg||{};return`<div class="hero"><div class="in">${TM()}<h1>Nói với AI</h1><p>Chọn chủ đề, xem hội thoại mẫu rồi tự nói. AI đáp lại và sửa từng câu cho bạn.</p><div class="two"><button class="btn" data-a="chat" data-d="0">Nói tự do</button><button class="btn g" data-a="crnd">Chọn giúp</button></div></div></div>
 <div class="in"><div class="seg" role="group" aria-label="Mức khó">${AL.map(([n,s],i)=>`<button data-a="cal" data-l="${i}" aria-pressed="${a===i}">${n}<small>${s}</small></button>`).join('')}</div>
 <details class="gd tpg own" data-tg="own"${op.own||view.ownt?' open':''}><summary><h2 data-h="1">${stk('bow')}Tình huống của bạn</h2><small>Dán chuyện bạn cần nói thật</small></summary><div><textarea id="own" rows="4" maxlength="1200" aria-label="Tình huống hoặc câu bạn muốn nói" placeholder="Ví dụ: Em muốn xin sếp nghỉ thứ Sáu để đưa mẹ đi khám…">${esc(view.ownt||'')}</textarea><div class="two"><button class="btn" data-a="ogo">Đóng vai</button><button class="btn g" data-a="ofx">Sửa và học</button></div>${O.map(([id,o])=>`<div class="crw owr"><button class="lkb" data-a="oop" data-id="${id}">${esc(o.t)}</button><button class="lkb x" data-a="odl" data-id="${id}" aria-label="Xoá">Xoá</button></div>`).join('')}</div></details>
 <h2>Tình huống theo cảnh</h2>${SCN.map((g,i)=>grp(g,i,op[i]??(i===0))).join('')}<h2>Chủ đề hằng ngày</h2>${EVD.map((g,i)=>grp(g,i+3,op[i+3])).join('')}</div>`}

/* ---------- Thao tác ---------- */
const A={tm(e){view.tm=e.k;c.draw();$('#main').scrollTop=0;vkeep()},cal(e){c.S().al=+e.l;save();const y=$('#main').scrollTop;c.draw();$('#main').scrollTop=y},ctp(e){start(e.k,'ex')},chat(e){start(e.d,'me')},crnd(){const S=c.S(),n=ALL.filter(k=>!S.tk?.[k]);start(shuf(n.length?n:ALL)[0],'ex')},
 ctab(e){const C=view.chat;if(C.tab===e.k)return;hush();C.tab=e.k;if(e.k==='me')begin();chat();$('#over .scr').scrollTop=e.k==='me'?1e6:0},cvi(){const C=view.chat,s=$('#over .scr').scrollTop;C.vi=!C.vi;chat();$('#over .scr').scrollTop=s},cvi1(e){const x=view.chat.log[+e.i];x.v=1;upd()},
 async call(e,b){const C=view.chat,L=topic(C.k).lines,off=()=>{document.querySelectorAll('[data-cl]').forEach(x=>x.classList.remove('on'));if(b.isConnected){b.dataset.on='';b.lastChild.textContent='Nghe hết'}};if(b.dataset.on){hush();off();return}const q=c.seq();b.dataset.on=1;b.lastChild.textContent='Dừng';
  for(let i=0;i<L.length;i++){if(q!==c.seq()||!b.isConnected)break;const el=document.querySelector(`[data-cl="${i}"]`);document.querySelectorAll('[data-cl]').forEach(x=>x.classList.toggle('on',x===el));el?.scrollIntoView({block:'nearest'});await say(rawT(L[i].t),C.sl);if(q===c.seq())await new Promise(r=>setTimeout(r,250))}off()},
 csl(e,b){const C=view.chat;C.sl=!C.sl;b.setAttribute('aria-pressed',C.sl);vkeep()},
 cmic(){const C=view.chat;c.listen({start(){$('#mic')?.classList.add('on')},part(t){const i=$('#say');if(i)i.value=t},done(t){$('#mic')?.classList.remove('on');if(view.chat===C)send(t)},fail(){$('#mic')?.classList.remove('on');if(view.chat===C)chat()}})},
 hint(){const C=view.chat;C.hs=!C.hs;upd();if(C.hs)$('#end').scrollIntoView({block:'end'})},retry(){go()},cend(){fin()},cfr(){fin()},cag(){start(view.chat.k,'me')},csv,
 cx(){const C=view.chat,F=C?.fin;hush();stop();c.rec()?.abort?.();view.chat=null;fixing=null;$('#over').hidden=true;c.draw()},
 ogo(){const id=mkown($('#own').value);if(!id){$('#own').focus();return}view.ownt='';start('own-'+id,'me')},ofx(){const id=mkown($('#own').value);if(!id){$('#own').focus();return}view.ownt='';fixo(id)},ofix(e){fixo(e.id)},oln(e){c.own(e.id)},oop(e){const o=c.S().own[e.id];o.r?fixo(e.id):start('own-'+e.id,'me')},odl(e){c.S().own[e.id]={del:1,at:Date.now()};save();c.draw()}};
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset?.tg){(view.tg??={})[d.dataset.tg]=d.open}if(d.dataset?.dk&&view.chat)(view.chat.op??={})[d.dataset.dk]=d.open},true);
document.addEventListener('input',e=>{if(e.target.id==='own')view.ownt=e.target.value;if(e.target.id==='say'&&view.chat)view.chat.draft=e.target.value});
const show=()=>{const C=view.chat;if(!C?.k||!topic(C.k)){view.chat=null;return}C.wait=false;C.q='';if(C.tab==='own')fixo(C.k.slice(4));else if(C.fin?.w){C.fin=null;chat()}else chat()};
return{A,page,TM,show,send,reg,rub,diff,topic,ALL,GR,rows,objs}}
