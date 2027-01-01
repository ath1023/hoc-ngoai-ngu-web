/* Lõi: tiến độ (S), màn đang mở (view), đồng bộ, âm thanh, micro, AI */
const KEY='noi-tieng-anh',DAY=864e5,WAIT=[0,1,3,7,16,35,75,150,300];
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
const blank=()=>({v:1,start:0,done:{},srs:{},act:{},ie:{},log:{},my:{},set:{rate:1,cap:40,ipa:1,vi:1},ts:0,reset:0});
/* Thẻ đã đổi tên (từ Anh-Anh thành từ Mỹ): chuyển tiến độ cũ sang tên mới */
const REN={'w:glued to the screen':'w:be glued to','w:grill someone':'w:grill','w:gutted':'w:crushed','w:take the mickey':'w:poke fun at','w:the penny dropped':'w:it dawned on me','w:wind someone up':'w:mess with someone','w:fob someone off':'w:give someone the runaround','w:off the beaten track':'w:off the beaten path','w:at cross purposes':'w:talk past each other','w:knock-on effect':'w:domino effect','w:home truth':'w:hard truth','w:overstep the mark':'w:cross the line','w:switch off':'w:take your mind off','w:teething problems':'w:growing pains','w:breadline':'w:poverty line','w:scaremongering':'w:fearmongering','w:splash out':'w:splurge on','w:not mince your words':'w:not mince words','w:weigh up':'w:weigh your options'};
const up=s=>{const b=blank();for(const k in REN){const x=s?.srs?.[k],n=REN[k];if(x){if(!s.srs[n]||x[2]>s.srs[n][2])s.srs[n]=x;delete s.srs[k]}}for(const k in b)if(s?.[k]===undefined||s[k]===null)(s??={})[k]=b[k];s.set={...b.set,...s.set};return s};
/* Gộp hai bản tiến độ: bài đã xong lấy hợp, thẻ ôn lấy lần chạm mới nhất, điểm IELTS lấy bản cao nhất */
function merge(a,b){a=up(JSON.parse(JSON.stringify(a)));b=up(JSON.parse(JSON.stringify(b)));const r=Math.max(a.reset,b.reset),n=a.ts>=b.ts?a:b,o=blank();o.reset=r;o.ts=Math.max(a.ts,b.ts);o.set=n.set;
 const st=[a.start,b.start].filter(x=>x&&x>=r);o.start=st.length?Math.min(...st):0;
 for(const s of[a,b]){
  for(const k in s.done)if(s.done[k]>=r)o.done[k]=Math.max(o.done[k]||0,s.done[k]);
  for(const k in s.srs)if(s.srs[k][2]>=r&&(!o.srs[k]||s.srs[k][2]>o.srs[k][2]))o.srs[k]=s.srs[k];
  for(const k in s.ie)if(s.ie[k].t>=r&&(!o.ie[k]||s.ie[k].s>o.ie[k].s))o.ie[k]=s.ie[k];
  for(const k in s.log)if(s.log[k].t>=r&&(!o.log[k]||s.log[k].t>o.log[k].t))o.log[k]=s.log[k];
  for(const k in s.my)if(s.my[k].t>=r&&(!o.my[k]||s.my[k].t>o.my[k].t))o.my[k]=s.my[k];
  if(s.reset===r||s.ts>=r)for(const k in s.act)if(k*DAY>=r-DAY)o.act[k]=Math.max(o.act[k]||0,s.act[k])}
 return o}
let S=blank();try{S=up(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const view={tab:'home',lk:'w',sub:'',q:'',les:null,chat:null,rv:null,ie:null};
try{let u=localStorage.getItem(KEY+'-ui')||'{}';for(const k in REN)u=u.replaceAll(`"${k}"`,`"${REN[k]}"`);u=JSON.parse(u);if(Date.now()-u.at<72e5)Object.assign(view,u)}catch{}
/* Màn đang mở được lưu gộp, tối đa 3 lần một giây, và lưu ngay khi rời trang */
let keepT=0;const keepNow=()=>{clearTimeout(keepT);keepT=0;try{localStorage.setItem(KEY+'-ui',JSON.stringify({...view,at:Date.now()}))}catch{}},keep=()=>{keepT||=setTimeout(keepNow,300)};
addEventListener('pagehide',()=>{if(keepT)keepNow()});
let store=null,ready=false,dirty=false,busy=false,pushT;
function save(n=0){S.ts=Date.now();if(!S.start)S.start=S.ts;if(n){const d=today();S.act[d]=(S.act[d]||0)+n}dirty=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}clearTimeout(pushT);pushT=setTimeout(push,1200)}
async function push(){if(!ready||busy||!dirty)return;busy=true;dirty=false;try{await store.set(JSON.parse(JSON.stringify(S)))}catch{dirty=true;setTimeout(push,15e3)}busy=false;if(dirty)push()}
/* So hai bản tiến độ không phụ thuộc thứ tự khoá, để không gửi đi gửi lại cùng một nội dung */
const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort((a,b)=>a[0]<b[0]?-1:1)):v);
const idle=()=>!view.les&&!view.chat&&!view.ie&&!view.set&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
/* Mở app ở hai tab: gộp tiến độ thay vì ghi đè lên nhau */
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{const old=canon(S);S=merge(S,JSON.parse(e.newValue));loadMy();if(canon(S)!==old&&idle())draw()}catch{}});
const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
function sync(redraw){Promise.all([use('db'),use('user')]).then(async([db,user])=>{const id=db&&user&&await user.id();if(!id)return;store=db.doc('data/users/'+id+'/progress');
 store.onSnapshot(s=>{if(s.metadata?.fromCache)return;const old=canon(S);if(s.exists){const r=s.data();S=merge(S,r);loadMy();dirty=canon(merge(r,r))!==canon(S)}else dirty=S.ts>0;ready=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
  if(canon(S)!==old&&idle())redraw();push()},()=>{})}).catch(()=>{})}

/* ---------- Thẻ ôn ngắt quãng ---------- */
const CARD={};
/* Sổ của tôi: từ và cụm người học tự lưu lúc trò chuyện hoặc tra từ */
const loadMy=()=>{for(const k in S.my){const m=S.my[k];if(m.x)delete CARD['m:'+k];else CARD['m:'+k]={en:k,ipa:'',pos:'my notebook',vi:m.vi||'',ex:[],...(m.b?{pos:'my mistake',b:m.b,w:m.w,o:m.o}:{})}}};
function keepWord(en,vi){en=en.trim().slice(0,240);if(!en)return;S.my[en]={vi:String(vi||'').slice(0,200),t:Date.now()};loadMy();addCard('m:'+en);save()}
const addCard=id=>{if(!S.srs[id]&&CARD[id])S.srs[id]=[0,today()+1,Date.now()]};
function grade(id,g){const c=S.srs[id]||[0,0,0];let lv=c[0];if(g==='sad')lv=Math.floor(lv/2);else if(g==='joy')lv=Math.min(lv+1,WAIT.length-1);S.srs[id]=[lv,today()+(g==='sad'?0:g==='mid'?Math.max(1,Math.round(WAIT[lv]/2)):WAIT[Math.max(1,lv)]),Date.now()]}
const lapse=id=>{if(S.srs[id]){S.srs[id]=[Math.floor(S.srs[id][0]/2),today()+1,Date.now()]}};
const dueAll=()=>{const t=today();return Object.keys(S.srs).filter(k=>CARD[k]&&S.srs[k][1]<=t).sort((a,b)=>S.srs[a][1]-S.srs[b][1]||S.srs[a][0]-S.srs[b][0])};
const doneToday=()=>Object.values(S.srs).filter(c=>Math.floor((c[2]-new Date().getTimezoneOffset()*6e4)/DAY)===today()&&c[0]>0).length;
/* Giới hạn mỗi ngày tính cả số thẻ đã ôn hôm nay */
const due=()=>dueAll().slice(0,S.set.cap?Math.max(0,S.set.cap-doneToday()):1e9);
const streak=()=>{let d=today(),n=0;if(!S.act[d])d--;while(S.act[d]){n++;d--}return n};

/* ---------- Âm thanh: bản đọc sẵn trước, rồi giọng Claude, rồi giọng máy ---------- */
const h36=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(36)};
/* AT: mã câu → gói. Lúc mở app chỉ ghi vậy cho nhanh; vị trí trong gói thì apos() tính khi cần → [gói, byte đầu, số byte] */
const AT=new Map;for(const k in AIDX){const a=AIDX[k].split(' ');for(let i=0;i<a.length;i+=2)AT.set(a[i],k)}
const apos=h=>{const k=AT.get(h);if(!k)return;const a=AIDX[k].split(' ');for(let i=0,o=0;i<a.length;i+=2){const n=+a[i+1];if(a[i]===h)return[k,o,n];o+=n}};
/* Mỗi gói là một file mp3 ghép nhiều câu. Một câu chỉ tải đúng đoạn của nó (Range); máy chủ không hỗ trợ thì tải cả gói. Giữ lại số gói và số câu vừa phải để nhẹ máy */
const packs=new Map,urls=new Map,CL=new Map,au=new Audio();au.preload='auto';let sayN=0,tts=null,whole=0,ends=null,now=null,spk=0;
const lru=(m,n,f)=>{while(m.size>n){const[k,v]=m.entries().next().value;m.delete(k);f?.(v)}};
async function load(k,range,ms){const c=new AbortController,t=setTimeout(()=>c.abort(),ms);try{const r=await fetch((k.startsWith('st')?'a4/':adir(k))+k+'.mp3',{signal:c.signal,...(range?{headers:{Range:range}}:{})});if(!r.ok)throw Error(r.status);return[r.status,await r.arrayBuffer()]}finally{clearTimeout(t)}}
const pack=k=>{let p=packs.get(k);if(p)packs.delete(k);else{const net=()=>load(k,'',2e4).catch(()=>load(k,'',45e3)).then(r=>r[1]);p=okept.has(k)?oget(k).catch(()=>{okept.delete(k);return net()}):net();p.catch(()=>{if(packs.get(k)===p)packs.delete(k)})}packs.set(k,p);lru(packs,10);return p};
const blob=(h,b)=>{const u=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));urls.set(h,u);lru(urls,160,x=>x!==au.src&&URL.revokeObjectURL(x));return u};
const clip=h=>{const u=urls.get(h);if(u){urls.delete(h);urls.set(h,u);return Promise.resolve(u)}if(CL.has(h))return CL.get(h);
 const[k,o,n]=apos(h),p=(async()=>{if(!packs.has(k)&&!okept.has(k)&&!whole)try{const[st,b]=await load(k,`bytes=${o}-${o+n-1}`,8e3+n/40);if(st===206&&b.byteLength===n)return blob(h,b);if(st===200&&b.byteLength>=o+n){whole=1;packs.set(k,Promise.resolve(b))}}catch{}
  return blob(h,(await pack(k)).slice(o,o+n))})().finally(()=>CL.delete(h));CL.set(h,p);return p};
/* Tải trước tiếng của mấy bước sắp tới, lúc máy rảnh */
const ahead=l=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>l.forEach(t=>{const h=h36(akey(t));if(AT.has(h))clip(h).catch(()=>{})}));
let unlocked=false;addEventListener('click',()=>{if(unlocked||!au.paused)return;unlocked=true;au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';au.play().catch(()=>{})},true);
/* Hàng chữ của một nút nghe giấu (.tt): chạm vào đâu trong hàng cũng là nghe câu đó. ttOf: nút nghe của chỗ vừa chạm */
const ttRow=m=>{let e=m.parentElement;while(e&&e.matches('.ax,.acc,.bts,.ctr'))e=e.parentElement;return e?.matches('.row')&&(e.parentElement.matches('.ln')||!e.querySelector(':scope>p,:scope>b'))?e.parentElement:e};
const ttOf=t=>{for(let e=t;e&&e!==document.body&&!e.matches('.in,main');e=e.parentElement){const m=[...e.querySelectorAll('.tt')].find(x=>ttRow(x)===e);if(m)return m}};
const sndOn=el=>{el?.classList.add('snd');if(el?.matches('.tt'))ttRow(el)?.classList.add('snr')};
const unsnd=()=>{now=null;$$('.snd,.snr').forEach(x=>x.classList.remove('snd','snr'))};
const hush=()=>{sayN++;au.onended=au.onerror=au.ontimeupdate=null;ends?.(false);ends=null;au.pause();try{speechSynthesis.cancel()}catch{}if(spk){spk=0;try{tts.stop()}catch{}}unsnd()};
/* Màn vừa vẽ lại lúc đang đọc: nút của câu đang đọc vẫn phải nhấp nháy */
const resnd=()=>{if(now)sndOn($$('[data-a=say]').find(b=>b.dataset.t===now.t&&b.dataset.r===now.r))};
const wkey=t=>AT.has(h36('us:'+t))?'us:'+t:t;
/* Mã tiếng của một câu: chính nó, từ đơn "us:", hoặc câu hội thoại "1:" đến "6:" (số là giọng) */
const akey=t=>['','us:','1:','2:','3:','4:','5:','6:'].map(p=>p+t).find(k=>AT.has(h36(k)))||t;
function playUrl(u,rate){return new Promise((ok,no)=>{ends=ok;au.onended=()=>ok(true);au.onerror=no;au.src=u;au.playbackRate=au.defaultPlaybackRate=rate;au.play().catch(no)})}
const sysVoice=()=>{try{const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang)),u=v.filter(x=>/US/.test(x.lang));return u.find(x=>/natural|google|samantha|enhanced|premium/i.test(x.name))||u[0]||v[0]}catch{return null}};
/* Đọc một câu bằng giọng Mỹ. Từ đơn có khoá "us:" */
async function say(t,{rate=1,el=null,quiet=0}={}){hush();const n=sayN,r=rate*S.set.rate,k=akey(t),txt=t.replace(/^(us|f|[1-6]):/,'');if(el?.dataset.a==='say')now={t:el.dataset.t,r:el.dataset.r};sndOn(el);
 if(AT.has(h36(k)))try{const u=await clip(h36(k));if(n!==sayN)return false;const good=await playUrl(u,r);if(n!==sayN)return false;unsnd();return good}catch(e){if(n!==sayN)return false;if(e?.name==='NotAllowedError'){unsnd();if(!quiet)toast('Tap once more to listen.');return false}}
 const who=/^[1-6]:/.test(t)?+t[0]:0;
 if(tts&&S.set.nv!=='sys')try{spk=1;const good=await new Promise((ok,no)=>{ends=ok;setTimeout(no,12e3+txt.length*150);tts.speak(txt.slice(0,2000),{language:'en',rate:Math.min(1.5,Math.max(.7,r)),...(who?{voice:who%2?'airy':'rounded'}:{})}).then(()=>ok(true),no)});if(n!==sayN)return false;spk=0;if(good){unsnd();return true}}catch(e){if(n!==sayN)return false;spk=0;try{tts.stop()}catch{}if(e?.code==='not_granted')tts=null}
 const v=sysVoice();if(v){const good=await new Promise(ok=>{const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;u.rate=.95*r;if(who)u.pitch=who%2?1.08:.82;let on=false;ends=ok;u.onstart=()=>on=true;u.onend=()=>ok(true);u.onerror=()=>ok(on);speechSynthesis.speak(u);setTimeout(()=>{if(!on&&n===sayN){speechSynthesis.cancel();ok(false)}},2500)});if(n!==sayN)return false;if(good){unsnd();return true}}
 if(n!==sayN)return false;unsnd();if(!quiet)toast('Couldn’t play the audio. Check your connection and tap again.');return false}
const auto=t=>say(t,{quiet:1});
/* Đọc liền nhiều câu. Câu sau được tải trước; hội thoại (khoá 1: đến 4:) thì đáp ngay như nói chuyện thật */
async function saySeq(list,step,gap){const n0=sayN;for(let i=0;i<list.length;i++){step(i);const want=sayN+1;ahead(list.slice(i+1,i+3));const ok=await say(list[i]);if(!ok||sayN!==want)return false;await new Promise(r=>setTimeout(r,gap?gap(i):/^[1-6]:/.test(list[i])?50:200));if(sayN!==want)return false}step(-1);return true}
/* Bài nghe dài: một file, có mốc giây từng câu */
async function playTrack(k,rate,onS,onEnd){hush();const n=sayN;try{const b=await pack(k);if(n!==sayN)return;const u=urls.get(k)||blob(k,b),m=LTM[k].m;au.ontimeupdate=()=>{let i=m.findIndex(x=>au.currentTime<x[1]+.3);onS(i<0?m.length-1:i,au.currentTime/LTM[k].s)};au.onended=()=>{if(n===sayN){hush();onEnd(true)}};au.src=u;au.playbackRate=au.defaultPlaybackRate=rate;await au.play()}catch{if(n===sayN){toast('Couldn’t load the recording. Check your connection and tap again.');onEnd(false)}}}

/* ---------- Micro thành chữ ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,micBad=!SR;
const MICNO='The microphone isn’t available here. If you just allowed it, try again. If you’re in the Claude app, open this page in Safari or Chrome. You can still type your answers.';
/* Tắt micro và bỏ mọi kết quả về muộn. Gọi khi đổi bước hoặc thoát */
const noMic=()=>{const r=rec;rec=null;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch{}}};
function listen({long=0,quiet=0,part,done,fail,start}){hush();if(rec){rec.stop();return}if(!SR){micBad=true;toast(MICNO);fail?.();return}
 let text='',bad='';const r=rec=new SR;r.lang='en-US';r.interimResults=true;r.continuous=!!long;r.maxAlternatives=1;
 r.onresult=e=>{text=[...e.results].map(x=>x[0].transcript.trim()).join(' ');part?.(text)};
 r.onerror=e=>{bad=e.error;if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error)&&quiet<2){micBad=true;toast(MICNO)}};
 r.onend=()=>{if(rec===r)rec=null;text?done(text):(fail?.(bad),bad==='no-speech'&&!quiet&&toast('I didn’t hear anything. Tap the mic and speak a little louder.'))};
 try{r.start();start?.()}catch{rec=null;fail?.()}}
const NUM={0:'zero',1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',11:'eleven',12:'twelve',20:'twenty',30:'thirty',40:'forty',50:'fifty',100:'hundred'};
/* Đưa cách viết Anh về cách viết Mỹ để gõ kiểu nào cũng được tính đúng */
const AM={grey:'gray',programme:'program',defence:'defense',offence:'offense',licence:'license',practise:'practice',judgement:'judgment',cheque:'check',tyre:'tire',pyjamas:'pajamas',okay:'ok',mum:'mom'};
const amer=x=>AM[x]||x.replace(/(\w{3,})our(s|ed|ing|ite|able|hood)?\b/,'$1or$2').replace(/([iy])s(e|es|ed|ing|ation)\b/,'$1z$2').replace(/(cen|thea|me|li|fib)tre/,'$1ter').replace(/ll(ed|ing|er)\b/,'l$1').replace(/ogue\b/,'og');
/* gonna hay going to đều tính là đúng */
const RED={gonna:'going to',wanna:'want to',gotta:'got to',hafta:'have to',hasta:'has to',kinda:'kind of',sorta:'sort of',lotta:'lot of',outta:'out of',buncha:'bunch of',cuppa:'cup of',dunno:"don't know",gimme:'give me',lemme:'let me',whaddaya:'what do you',whatcha:'what are you',didja:'did you',wouldja:'would you',couldja:'could you',dontcha:"don't you",gotcha:'got you',coulda:'could have',shoulda:'should have',woulda:'would have',mighta:'might have',useta:'used to',sposta:'supposed to',prolly:'probably',cuz:'because',oughta:'ought to',"'cause":'because',"'bout":'about',"'em":'them',"'im":'him',"'er":'her',"'n":'and',"c'mon":'come on',"d'you":'do you',"d'ya":'do you',"jus'":'just',"las'":'last',"nex'":'next',"firs'":'first'};
const RDX=new RegExp(`(^|\\s)(${Object.keys(RED).join('|')})(?=$|[^a-z'])`,'g');
const toks=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(RDX,(m,a,b)=>a+RED[b]).replace(/won't/g,'will not').replace(/can't|cannot/g,'can not').replace(/n't/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/'d\b/g,' d').replace(/'s\b/g,' s').replace(/[^a-z0-9 ]+/g,' ').trim().split(/\s+/).filter(Boolean).map(x=>NUM[x]||x).map(x=>['is','has'].includes(x)?'s':['would','had'].includes(x)?'d':amer(x));
/* So câu mẫu với câu máy nghe được: dãy con chung dài nhất, trả phần trăm và dấu từng từ */
function score(want,got){const W=want.split(/\s+/).filter(w=>/[a-z0-9]/i.test(w)),a=[],own=[];W.forEach((w,i)=>toks(w).forEach(t=>{a.push(t);own.push(i)}));const b=toks(got),n=a.length,m=b.length,D=Array.from({length:n+1},()=>new Uint16Array(m+1));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=a[i]===b[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);const hit=new Set;let i=0,j=0;while(i<n&&j<m)if(a[i]===b[j]){hit.add(i);i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++;
 const ok=W.map((_,x)=>own.every((o,k)=>o!==x||hit.has(k)));return{pct:n?Math.round(hit.size/n*100):0,w:W.map((w,x)=>[w,ok[x]])}}
/* So câu của người học (a) với câu đã sửa (b): kp = bao nhiêu phần trăm chữ của a còn trong b; dif = câu a, chữ nào không có trong b thì bọc bằng thẻ tag */
const kp=(a,b)=>score(String(a??''),String(b??'')).pct;
const dif=(a,b,tag)=>{const w=score(String(a??''),String(b??'')).w;let i=0;return String(a??'').trim().split(/\s+/).map(x=>!/[a-z0-9]/i.test(x)||w[i++][1]?wrapw(x):`<${tag}>${wrapw(x)}</${tag}>`).join(' ').replaceAll(`</${tag}> <${tag}>`,' ')};
/* Một chỗ sửa: chỉ gạch chữ bị bỏ và tô chữ mới. Khác hẳn nhau thì gạch cả câu cũ */
const fixPair=f=>{const k=kp(f.bad,f.good)>=40;return`<div class="fix"><p class="${k?'was':'bad'}">${k?dif(f.bad,f.good,'s'):esc(f.bad)}</p><p class="good">${k?dif(f.good,f.bad,'mark'):esc(f.good)}</p><p class="dim">${esc(f.why)}</p></div>`};
const marks=r=>`<p class="hr">${r.w.map(([w,k])=>`<span class="${k?'y':'o'}">${esc(w)}</span>`).join(' ')}</p>`;

/* ---------- Claude trong trang ---------- */
let sample=null,sampleKnown=!window.claude?.use;
const AIOFF='This part needs Claude. Open the page in claude.ai, sign in and try again.';
const arr=x=>Array.isArray(x)?x.filter(Boolean):[];
/* Vị trí mọi dấu nháy trong JSON Claude viết có thể sai: dấu nháy chỉ đóng chuỗi khi sau nó là : } ] hết bài, hoặc dấu phẩy rồi tới giá trị mới */
const qEnd=(t,i)=>{const r=t.slice(i+1,i+60).trimStart();return!r||/^[:}\]]/.test(r)||/^,\s*(["{[\]}]|-?\d|true\b|false\b|null\b|$)/.test(r)};
/* Đọc JSON dù có lỗi nhỏ: dấu nháy chưa thoát, xuống dòng trong chuỗi, dấu phẩy thừa, hoặc bài bị cắt giữa chừng */
function loose(t){t=String(t||'');const i0=t.search(/[{[]/);if(i0<0)return null;let o='',q=0;const st=[],at=[],tryP=x=>{try{return JSON.parse(x)}catch{return undefined}};
 for(let i=i0;i<t.length;i++){const c=t[i];
  if(q){if(c==='\\'){o+=c+(t[++i]??'\\');continue}if(c==='"'){if(qEnd(t,i)){q=0;o+=c;at.push([o.length,st.join('')])}else o+='\\"'}else o+=c==='\n'?'\\n':c<' '?' ':c;continue}
  if(c==='"'){q=1;o+=c}else if(c==='{'||c==='['){st.push(c==='{'?'}':']');o+=c}
  else if(c==='}'||c===']'){o=o.replace(/,\s*$/,'')+c;st.pop();if(!st.length)break;at.push([o.length,st.join('')])}else o+=c}
 if(!st.length){const v=tryP(o);if(v!==undefined)return v}
 for(const[n,s]of at.reverse().slice(0,80)){const v=tryP(o.slice(0,n)+[...s].reverse().join(''));if(v!==undefined)return v}return null}
/* Các khối {…} đã viết xong trong câu trả lời, kể cả khi Claude còn đang viết. Một khối hỏng thì bỏ khối đó, không mất cả bài. end: lấy cả khối cuối bị cắt */
function objs(t,end){t=String(t||'');const l=[];let d=0,q=0,s=0;const put=x=>{let v;try{v=JSON.parse(x)}catch{v=loose(x)}if(Array.isArray(v?.l))l.push(...v.l.filter(y=>y&&typeof y==='object'));else if(v&&typeof v==='object')l.push(v)};
 for(let i=0;i<t.length;i++){const c=t[i];if(d&&c==='\n'&&q&&/^\s*\{"/.test(t.slice(i+1,i+9))){put(t.slice(s,i));d=q=0;continue}
  if(q){if(c==='\\')i++;else if(c==='"'&&qEnd(t,i))q=0;continue}if(c==='"'){if(d)q=1}else if(c==='{'){if(!d++)s=i}else if(c==='}'&&d&&!--d)put(t.slice(s,i+1))}
 if(end&&d)put(t.slice(s));return l}
/* Claude nghĩ có khi tới 2 phút, nên trang không tự bỏ cuộc sớm; người học bấm Stop khi không muốn chờ */
const AIS=new Set,aiStop=()=>AIS.forEach(c=>c.abort());
const AIE={cancelled:'Stopped. Tap the button again when you’re ready.',not_granted:'You haven’t allowed this page to use Claude. Tap again and choose Allow.',rate_limited:'Claude is busy right now. Wait a minute and try again.',session_expired:'You’ve been signed out of Claude. Sign in again, then come back here.',refused:'Claude couldn’t answer this text. Change it a little and try again.',prompt_too_large:'This text is too long. Try a shorter part.',invalid_json:'Claude’s answer came back broken. Please try again.',empty_completion:'Claude’s answer was empty. Please try again.'};
const aiMsg=(e,late)=>e?.mine?e.message:late?'Claude is taking too long. Please try again.':e?.reason==='usage_limit'?'You’ve reached your Claude limit for now. Try again later.':/^(sampling_disabled|not_declared|capability_)/.test(e?.code)?AIOFF:AIE[e?.code]||`The connection to Claude dropped. Please try again.${e?.code?` (${e.code})`:''}`;
/* on(chữ đã viết) được gọi nhiều lần trong lúc Claude viết. json=false trả về {text,truncated} */
async function ask(input,json=true,on){if(!sample){if(!sampleKnown)await Promise.race([sampleP,new Promise(r=>setTimeout(r,8000))]);if(!sample)throw Error(AIOFF)}
 const c=new AbortController;let late=0;const t=setTimeout(()=>{late=1;c.abort()},33e4),o={cache:false,signal:c.signal,...(on?{onText:x=>on(x.text)}:{})};AIS.add(c);
 try{const r=await Promise.race([json?sample.json(input,o):sample(input,o),new Promise((_,no)=>c.signal.addEventListener('abort',()=>no({code:'cancelled'})))]);if(json&&(!r||typeof r!=='object'))throw{code:'empty_completion'};return r}
 catch(e){const r=json&&e?.code==='invalid_json'?loose(e.text):null;if(r&&typeof r==='object')return r;throw Object.assign(Error(aiMsg(e,late)),{code:e?.code,text:e?.text})}
 finally{clearTimeout(t);AIS.delete(c)}}
/* Hỏi loại câu trả lời gồm nhiều khối, mỗi dòng một khối: viết xong khối nào thì hiện khối đó */
async function askRows(input,on){let n=0;const r=await ask(input,false,t=>{const l=objs(t);if(l.length>n){n=l.length;on(l)}});on(objs(r.text,1));return r}
const sampleP=use('sample').then(s=>{sample=s;sampleKnown=true});use('tts').then(t=>{tts=t});
/* Ba cách nói khác (ALT3) và ba cách hỏi khác (SAME3): dễ dùng ngay, đúng lối nói hằng ngày. Dùng chung cho mọi chỗ nhờ Claude viết */
const NAT='Use paraphrases and similar vocabulary. Each one must be what people really say out loud in daily life, short, easy to remember and easy to reuse right away. No rare idioms, no showy or bookish words, and the three must be clearly different from each other.';
const ALT3='[{"en":"another natural way to say the same thing","vi":"natural Vietnamese meaning"},{"en":"a second way","vi":"..."},{"en":"a third way","vi":"..."}]',ALTR='The three "alt" lines keep the same message and fit this exact moment. '+NAT;
const SAME3='[{"en":"another natural way to ask the same question","vi":"natural Vietnamese meaning"},{"en":"a second way","vi":"..."},{"en":"a third way","vi":"..."}]',SAMER='The three "same" lines are other ways people could ask that same question, so that one and the same answer fits all of them. '+NAT;
const COACH='You are a warm but exacting English coach for a Vietnamese learner who is at CEFR B2 now and is aiming for C2 and a high IELTS band. Always use American English spelling, vocabulary and idioms. Write every explanation in clear, simple English that a B2 learner reads easily (short sentences, common words), and speak to the learner as "you". Use Vietnamese only in fields named "vi", which hold meanings. Be specific and honest: never praise vaguely, never invent errors, and do not flag correct informal English as wrong. When you improve something the learner said or wrote, work like an editor, not a ghostwriter: start from their own sentence, keep their idea and every word that is already right (simple words are fine), change only what is wrong or unnatural, then develop their idea a little if it is thin or unfinished. Never swap a correct word or phrase for a synonym or an idiom just to sound more advanced. Give a completely different sentence only when theirs is wrong in grammar, meaning and context all at once.';
const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cut=(a,n)=>shuf(a).slice(0,n);
