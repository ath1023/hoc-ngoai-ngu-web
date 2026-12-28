/* Sáu trang, vẽ trang, và nơi nhận mọi cú bấm */
const NAV=[['home','home','Today'],['path','route','Course'],['ex','pen','Practice'],['talk','chat','Chat'],['rv','rev','Review'],['look','look','Look up']];
let drawn=0;
function draw(top){const m=$('main'),y=m.scrollTop,gds=()=>$$('details.gd',m),nm=d=>d.querySelector('b').textContent,o=gds().map(d=>[d.open,nm(d)]);skin();document.body.classList.toggle('noipa',!S.set.ipa);LZ=[];drawn=today();
 let h;try{h=T[view.tab]()}catch(e){console.error(e);if(view.tab==='home')throw e;view.tab='home';toast('That page had a problem, so you’re back on Today.');return draw(1)}
 m.innerHTML=h;
 /* Vẽ lại tại chỗ: mở lại đúng những nhóm đang mở, kể cả nhóm nằm trong nhóm */
 if(!top){for(let i=0,l=gds();i<o.length&&l[i]&&nm(l[i])===o[i][1];i++){const d=l[i];d.open=o[i][0];if(d.open){d.classList.add('still');unz(d);l=gds()}}m.scrollTop=y}else m.scrollTop=0;
 const n=due().length;$('nav').innerHTML=NAV.map(([k,i,t])=>`<button data-a="tab" data-n="${k}" ${view.tab===k?'aria-current="page"':''}>${ic(i)}${t}${k==='rv'&&n?`<i>${n>99?'99+':n}</i>`:''}</button>`).join('');resnd();keep()}
Object.assign(A,{
 say({t,r},el){if(el.classList.contains('snd')){hush();return}if(view.les&&cur()?.pl)cur().pl=0;say(t,{el,rate:+r||1})},
 tab({n},el){if(n==='talk'&&palOn())return A.pal();hush();const same=view.tab===n;view.tab=n;draw(1);if(!same)$(`nav [data-n=${n}]`)?.classList.add('hop')},
 go({id}){startId(id)},set(){settings()},setx(){view.set=0;shut();draw()},
 subp({n}){view.sub_p=n;draw(1)},lk({n}){view.lk=n;view.q='';draw(1)},
 cap({n}){S.set.cap=+n;save();view.set?settings():draw()},sbg({n}){S.set.bg=n;save();skin();settings()},srate({n}){S.set.rate=+n;save();settings()},snv({n}){S.set.nv=n;save();settings();say('This is the voice for sentences you type yourself.')},aistop(){aiStop()},sipa({n}){S.set.ipa=+n;save();document.body.classList.toggle('noipa',!+n);settings()},
 unkw({en}){S.my[en]={x:1,t:Date.now()};loadMy();save();draw()},
 wipe(_,el){if(Date.now()-wipeT>6000){wipeT=Date.now();el.lastChild.textContent='Tap again to erase for good';return}const st=S.set;S=blank();S.set=st;S.reset=Date.now();try{localStorage.removeItem(KEY+'-half')}catch{}OWN=OWN.map(x=>({id:x.id,u:Date.now(),x:1}));ownPut();PAL=palMix(PAL,{});palPut();FAV.clear();favPut();save();loadMy();toast('Progress erased.');A.setx()}});
/* Mọi cú bấm đi qua đây. Lỗi ở một nút không làm treo app; chạm kép vào thanh dưới lúc nút vừa đổi thì bỏ qua cú thứ hai */
const oops=e=>{console.error(e);toast('Something went wrong. Please try that again.')};
let footAt=0;
const run=(f,...a)=>{try{f?.(...a)?.catch?.(oops)}catch(e){oops(e)}};
/* Giữ một từ để xem nghĩa. Chạm vào từ thì nghe cả câu, nếu hàng đó có tiếng */
let holdT=0,held=0,hx=0,hy=0;
document.addEventListener('pointerdown',e=>{clearTimeout(holdT);held=0;const w=e.target.closest?.('.wtap');if(!w||e.button)return;hx=e.clientX;hy=e.clientY;holdT=setTimeout(()=>{held=1;run(A.wd,{...w.dataset},w)},450)});
document.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-hx,e.clientY-hy)>10)clearTimeout(holdT)});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>clearTimeout(holdT)));
document.addEventListener('contextmenu',e=>{if(held&&e.target.closest?.('.wtap'))e.preventDefault()});
document.addEventListener('click',e=>{if(held){held=0;return}
 const bt=e.target.closest('button,a,input,textarea,select,label,summary,[data-a]:not(.wtap)'),tm=!bt?ttOf(e.target):bt.matches('.pfx>summary')?$('.tt',bt.parentElement):null;if(tm&&(bt||getSelection().isCollapsed)){run(A.say,{...tm.dataset},tm);if(!bt)return}
 const sm=e.target.closest('summary');if(sm){if(sm.parentElement.dataset.same)sameTap(sm.parentElement);unz(sm.parentElement);sm.parentElement.classList.remove('still')}const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.closest('.foot')){const n=Date.now(),l=footAt;footAt=n;if(e.detail&&view.les&&n-l<260&&n-stepAt<260)return}else footAt=0;run(A[b.dataset.a],{...b.dataset},b)});
document.addEventListener('submit',e=>{e.preventDefault();run(F[e.target.dataset.f])});
let lqT=0;
document.addEventListener('input',e=>{const i=e.target.id;if(i==='own'){view.own=e.target.value;keep()}if(i==='ct')ctFit();if(i==='lq'){view.q=e.target.value;clearTimeout(lqT);lqT=setTimeout(()=>{const r=$('#lr');if(!r)return;LZ=[];r.innerHTML=lookR();keep()},140)}if(view.les&&['mv','sv','tv','dv','uv','rcv','ltv'].includes(i))cur().v=e.target.value;if(view.les&&e.target.classList.contains('wi'))cur().v=wrVals();if(typeof ieInput==='function')ieInput(e)});
/* Bàn phím: 1 đến 4 chọn đáp án, Enter tiếp tục, mũi tên phải bỏ qua, mũi tên trái quay lại, dấu cách nghe */
document.addEventListener('keydown',e=>{const t=e.target,press=s=>$('#over '+s)?.click();if(e.key==='Escape'){run(()=>{if(view.set)A.setx();else if(view.les)A.lx();else if(view.chat)A.cx();else if(view.ie)A.iex()});return}
 if(e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Enter'&&!e.shiftKey&&t.id==='ct'){e.preventDefault();run(F.csend);return}if(e.key==='Enter'&&t.classList?.contains('wi')){e.preventDefault();run(A.wrnext,t);return}if(e.key==='Enter'&&t.id==='tv'){e.preventDefault();run(()=>cur().ok===null?A.tichk():A.ln());return}
 if(!view.les||view.set||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;const on=t.closest?.('button,summary,a');
 if(/^[1-4]$/.test(e.key)&&cur().k==='mc')$$('#over .opt button')[e.key-1]?.click();else if(cur().k==='card'&&cur().sh&&(/^[1-3]$/.test(e.key)||e.key==='Enter'&&!on&&cur().a))/^[1-3]$/.test(e.key)?$$('#over .gr button')[e.key-1]?.click():press('.gr .sg');else if(e.key==='ArrowRight')press($('.foot [data-a=skip]')?'.foot [data-a=skip]':'.foot .btn:not(.g)');else if(e.key==='ArrowLeft')press('.foot [data-a=lb]');else if(e.key==='Enter'&&!on)press('.foot .btn:not(.g)');else if(e.key===' '&&!on&&$('#over .pl')){e.preventDefault();press('.pl')}});
addEventListener('visibilitychange',()=>{if(document.hidden){keepNow();push()}else if(today()!==drawn&&idle())draw()});
const TAPK=KEY+'-tap';
function boot(d){try{if(!localStorage.getItem(TAPK)){localStorage.setItem(TAPK,'1');setTimeout(()=>toast('Tap any word or sentence to hear it. Hold a word to see its meaning.'),900)}}catch{}Object.assign(view,d?.view||{});view.set=0;loadMy();if(!T[view.tab]||view.tab==='talk'&&palOn())view.tab='home';if(view.chat?.pal)view.chat.fin=0;if(view.les?.st)view.les.st=view.les.st.map(oldStep);if(view.les&&(view.les.v!==LV||!view.les.st?.[view.les.i]||view.les.st.some(s=>!STEP[s.k])))view.les=null;if(view.chat){view.chat.w=0;if(view.chat.ex)Object.assign(view.chat.ex,{on:-1,w:0});if(!view.chat.fin&&view.chat.log.at(-1)?.r==='u')view.chat.e||=/*WEB*/GEM.on()?'Mia’s answer didn’t arrive. Please try again.':/*/WEB*/'Claude’s answer didn’t arrive. Please try again.';if(view.chat.pal&&!palOn())view.chat=null}if(view.les)Object.assign(cur(),{w:0,pl:0},cur().on>=0?{on:-1}:{});if(view.ie){if(IE[view.ie.k]&&view.ie.ids)Object.assign(view.ie,{pl:0,w:0});else view.ie=null}draw(1);if(view.les)les();else if(view.chat)chat();else if(view.ie&&typeof ieDraw==='function')ieDraw();sync(()=>draw())}
