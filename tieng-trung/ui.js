/* Lớp giao diện: icon, gấu trúc, chuyển động. Không đụng tới bài học hay tiến độ.
   Trang vẽ lại bằng innerHTML, nên mỗi lần vẽ xong file này gắn thêm icon và bố cục.
   Mọi hàm đều chạy lại được nhiều lần mà không gắn trùng. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Bộ icon nét tròn, class f là phần tô nhạt ---------- */
const P={
home:'<path class="f" d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-5h4v5"/>',
route:'<circle class="f" cx="6" cy="19" r="2.5"/><circle class="f" cx="18" cy="5" r="2.5"/><path d="M8.500 19H16a3.500 3.500 0 0 0 0-7H8a3.500 3.500 0 0 1 0-7h7.500"/>',
rev:'<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>',
chat:'<path class="f" d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-5 4v-4H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M8 9h8M8 12.500h5"/>',
pen:'<path class="f" d="M4.500 19.500l1-5L16 4l4 4L9.500 18.500z"/><path d="M13.500 6.500l4 4"/>',
look:'<circle class="f" cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',
next:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M4.500 12.500l5 5 10-11"/>',
eye:'<path class="f" d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
swap:'<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
head:'<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect class="f" x="3" y="14" width="4.500" height="6.500" rx="2"/><rect class="f" x="16.500" y="14" width="4.500" height="6.500" rx="2"/>',
stop:'<rect class="f" x="6" y="6" width="12" height="12" rx="3"/>',pause:'<path d="M9 6v12M15 6v12"/>',play:'<path class="f" d="M8 5l11 7-11 7z"/>',
slow:'<path class="f" d="M4 15.500a6.500 6.500 0 0 1 13 0z"/><path d="M17 15.500h1.500a2.500 2.500 0 1 0-2.200-3.700M7 15.500V18M14 15.500V18"/>',
book:'<path class="f" d="M12 6.500C9.500 4.500 6.500 4.500 3.500 5.500v13c3-1 6-1 8.500 1 2.500-2 5.500-2 8.500-1v-13c-3-1-6-1-8.500 1z"/><path d="M12 6.500v13"/>',
bulb:'<path class="f" d="M12 3a6 6 0 0 0-3.500 10.900c.4.400.5 1 .5 1.600h6c0-.6.100-1.200.5-1.600A6 6 0 0 0 12 3z"/><path d="M9.500 18.500h5M10.500 21h3"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',video:'<rect class="f" x="3" y="5" width="18" height="14" rx="4"/><path d="M10.500 9.500l4 2.500-4 2.500z"/>',
mark:'<path class="f" d="M8 4h8a2 2 0 0 1 2 2v14l-6-4-6 4V6a2 2 0 0 1 2-2z"/>',gear:'<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle class="f" cx="15" cy="7" r="2.500"/><circle class="f" cx="9" cy="17" r="2.500"/>',
send:'<path class="f" d="M21 3l-7 18-4-7-7-4z"/><path d="M21 3L10 14"/>',flame:'<path class="f" d="M12 3c1 4 6 5.500 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .5 1.500 1 2 2 2.500C10.500 8 10.500 5.500 12 3z"/>',
star:'<path class="f" d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>',flip:'<rect class="f" x="4" y="7" width="11" height="14" rx="3"/><path d="M9 3.500h8a3 3 0 0 1 3 3V17"/>',
duo:'<circle class="f" cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3 5.500"/>',brief:'<rect class="f" x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
sad:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 16q3.500-3 7 0M9 9.500h.01M15 9.500h.01"/>',mid:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 15h7M9 9.500h.01M15 9.500h.01"/>',joy:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8 14q4 4.500 8 0M9 9.500h.01M15 9.500h.01"/>',
gram:'<path class="f" d="M4 5h7v6H4zM13 13h7v6h-7z"/><path d="M15.500 5v6M13 8h5M4 16h6"/>',tone:'<circle class="f" cx="11" cy="15.500" r="4.500"/><path d="M15.500 11v9M7.500 4l3.700 3.500L15 4"/>',retry:'<path d="M20 12a8 8 0 1 1-2.500-5.800L20 8.500M20 4v4.500h-4.500"/>'};
const ic=(k,c='')=>`<svg class="ic ${c}" data-i="${k}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;

/* ---------- Gấu trúc đồng hành ---------- */
const arm=(d,c,px,py)=>`<g class="${c}"><path d="${d}" fill="none" stroke-width="14"/><circle cx="${px}" cy="${py}" r="3.800" fill="#ffc0cd" stroke="none"/></g>`;
function buddy(pose){
 const up=pose==='cheer',sad=pose==='sad',L=up?arm('M38 86Q20 80 15 62','al',15,63):pose==='read'?arm('M38 86Q32 98 47 100','',46,99):arm('M38 86Q25 91 26 103','',26,103),
 R={wave:arm('M82 86Q100 80 105 62','ar',105,63),listen:arm('M82 88Q107 84 101 58','',101,59),think:arm('M82 90Q88 77 74 75','',74,75),cheer:arm('M82 86Q100 80 105 62','ar',105,63),read:arm('M82 86Q88 98 73 100','',74,99),sad:arm('M82 86Q95 91 94 103','',94,103)}[pose];
 const eyes=up?'<g fill="none" stroke="#fff" stroke-width="3.500"><path d="M37 45q5-7 10 0M73 45q5-7 10 0"/></g>':`<g class="ey" stroke="none"><circle cx="43" cy="42" r="5.500" fill="#fff"/><circle cx="77" cy="42" r="5.500" fill="#fff"/><g fill="#161616"><circle cx="${pose==='think'?45:44}" cy="${pose==='think'?40:43}" r="2.900"/><circle cx="${pose==='think'?79:78}" cy="${pose==='think'?40:43}" r="2.900"/></g></g>`;
 const mouth=up?'<path d="M52 60q8 12 16 0z" fill="#ffa8b8" stroke-width="3"/>':sad?'<path d="M54 65q6-5 12 0" fill="none" stroke-width="3"/>':pose==='think'?'<path d="M56 63h7" fill="none" stroke-width="3"/>':'<path d="M60 58q-1 6-7 5M60 58q1 6 7 5" fill="none" stroke-width="3"/>';
 const extra={listen:'<g class="wv" fill="none" stroke="#ff9db0" stroke-width="4"><path d="M110 38q5 7 0 14"/><path d="M116 31q9 14 0 28"/></g>',think:'<g class="qm"><circle cx="104" cy="20" r="13" fill="#ffc0cd" stroke-width="3.500"/><path d="M100 17q0-5 4-5t4 4q0 3-4 5M104 26.500v.1" fill="none" stroke-width="3.500"/></g>',read:'<g><path d="M60 91c-7-5-14-5-20-3v19c6-2 13-2 20 3 7-5 14-5 20-3V88c-6-2-13-2-20 3z" fill="#ffc0cd" stroke-width="3.500"/><path d="M60 91v19" stroke-width="3"/></g>',sad:'<path class="tr" d="M86 52c4 5 4 9 0 9s-4-4 0-9z" fill="#fff" stroke-width="2.500"/>'}[pose]||'';
 return `<svg class="bd ${pose}" viewBox="0 0 124 120" aria-hidden="true" stroke="#161616" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="60" cy="96" rx="28" ry="20" fill="#fff"/><g fill="#161616"><ellipse cx="41" cy="111" rx="13" ry="6"/><ellipse cx="79" cy="111" rx="13" ry="6"/></g>${pose==='think'?'':L+(pose==='listen'?'':R)}<g class="hd1"><circle cx="29" cy="18" r="12" fill="#161616"/><circle cx="91" cy="18" r="12" fill="#161616"/><path d="M60 8c28 0 45 15 45 36S88 78 60 78 15 65 15 44 32 8 60 8z" fill="#fff"/><g fill="#161616" stroke="none"><ellipse cx="41" cy="44" rx="11" ry="13" transform="rotate(24 41 44)"/><ellipse cx="79" cy="44" rx="11" ry="13" transform="rotate(-24 79 44)"/><path d="M54 54q6-4 12 0-2 5.500-6 5.500t-6-5.500z"/></g><g fill="#ffb3c2" stroke="none"><circle cx="26" cy="59" r="6"/><circle cx="94" cy="59" r="6"/></g>${eyes}${mouth}<g fill="#ffa8b8" stroke-width="3"><path d="M84 13q-14-11-15 1t15 4z"/><path d="M84 13q14-11 15 1t-15 4z"/><circle cx="84" cy="15.500" r="4" fill="#ffe0e6"/></g></g>${pose==='think'?L+R:pose==='listen'?R:''}${extra}</svg>`}

/* ---------- Icon cho từng nút ---------- */
const BTN={wok:'check',wre:'retry',mic:'tone',mine:'play',rerec:'retry',nx:'next',bk:'back',show:'eye',said:'check',swap:'swap',chk:'check',pqc:'check',flip:'flip',slow:'slow',sum:'list',allp:'book',allv:'video',chat:'chat',hint:'bulb',retry:'retry',snd:'play',pz:'head',pv:'gram',seen:'check',keep:'mark',x:'home',reset:'retry',redo:'retry',bkq:'swap',bkl:'book',exs:'pen',xask:'chat',xself:'check',xagain:'retry',rdo:'book',tht:'play',thn:'next',thb:'back',ths:'check',thf:'bulb',thi:'retry',tstop:'list',crnd:'star',call:'head',cvi:'eye',ctab:'chat',cend:'check',cx:'check',cag:'retry',cfr:'retry',ofx:'pen',ogo:'chat',ofix:'retry',lugo:'pen',lhint:'bulb',lshow:'eye',lagain:'retry',lai:'chat',rhint:'bulb',fplay:'head',fhide:'eye',fixrm:'check',oln:'duo'};
function kind(b){const d=b.dataset,a=d.a;
 if(a==='bko')return /^Về/.test(b.textContent)?'back':'gram';
 if(a==='grade')return['sad','mid','joy'][d.g];
 if(['all','sall','prow'].includes(a))return d.on?'stop':'head';
 if(b.id==='hzb')return /tiếp/.test(b.textContent)?'play':'pause';
 if(a==='open')return b.closest('.tabs')?'duo':'play';
 if(a==='pyk')return b.dataset.slow?'slow':'head';
 if(a==='tab')return d.k==='set'?'gear':d.k==='talk'?'chat':'home';
 if(a==='x')return /pinyin/.test(b.textContent)?'back':/chính/.test(b.textContent)?'home':'check';
 return BTN[a]}
const PICK='.btn[data-a],.sv[data-a=keep],.sv[data-a=rhint],.sv[data-a=fixrm],.tabs>[data-a=fplay],.tabs>[data-a=fhide],.vid button,.gear,#hzb,.tip>.tabs>[data-a=open],.tip>.tabs>[data-a=chat]';
function buttons(r){for(const b of $$('.bk>[data-a=bk],.bk>[data-a=sk],.bk>[data-a=thb]',r))if(!$('.ic',b)){const n=b.dataset.a==='sk';b.innerHTML=ic(n?'next':'back');b.setAttribute('aria-label',n?'Bỏ qua':'Quay lại')}
 for(const b of $$(PICK,r)){if($(':scope>.ic',b))continue;const k=kind(b);if(k)b.insertAdjacentHTML(k==='next'?'beforeend':'afterbegin',k==='stop'||k==='pause'?stick('paw','ic stp'):ic(k))}
 for(const[s,k]of[['#f .btn','send'],['#lf .btn','check'],['#pyf .btn','play']])for(const b of $$(s,r))if(!$('.ic',b))b.insertAdjacentHTML('afterbegin',ic(k))}

/* ---------- Trang chính ---------- */
const HEAD=[[/^Tuần/,'star'],[/^Hôm nay: 3 bước/,'clock'],[/^Học thêm/,'star'],[/^Từ liên quan/,'flower'],[/^Ngữ pháp/,'book'],[/^Ghép câu hôm nay/,'star'],[/^Từ mở rộng hôm nay|^Trong từ mở rộng/,'heart'],[/^Câu hỏi nghe hiểu|^Lời bài nghe/,'flower'],[/^Câu lịch sự/,'flower'],[/^Câu cứu nguy/,'umb'],[/^Video|^Luyện nghe thêm/,'phone'],[/^Công sở/,'lap'],[/^Tình huống/,'cup'],[/^Cách dùng/,'heart'],[/^Mở rộng/,'star'],[/^Từ thêm/,'flower'],[/^Âm cần/,'paw'],[/^Đọc hiểu/,'flower'],[/^Đề thi thử/,'star']];
const stick=(k,c='sk')=>{const s=window.__stk?.[1]?.[k];return s?`<svg class="${c}" viewBox="0 0 48 48" aria-hidden="true" stroke="#161616" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`:''};
function heads(r){for(const h of $$('h2',r)){if(h.dataset.h||h.closest('.say2,.tip:not(.gd *),#turn,.wh'))continue;h.dataset.h=1;const k=HEAD.find(x=>x[0].test(h.textContent))?.[1];if(k)h.insertAdjacentHTML('afterbegin',stick(k))}}
const TODO=b=>b.dataset.a==='thi'?'list':b.dataset.a==='exs'?['tone','head','chat'][b.dataset.p]:b.dataset.k==='rev'?'rev':b.dataset.k==='talk'?'chat':b.dataset.a==='gopin'||b.dataset.a==='lis'?'head':/^g-/.test(b.dataset.d)?'duo':b.dataset.a==='xmore'?'star':b.dataset.d==='sen'||/^w-/.test(b.dataset.d)?'brief':'book';
function page(r){
 for(const i of $$('.todo button>i',r))if(!$('.ic',i))i.innerHTML=ic(i.parentElement.matches('.ok')?'check':TODO(i.parentElement));
 $$('.stats>div',r).forEach((d,i)=>{if(!$('.ic',d))d.insertAdjacentHTML('afterbegin',ic(['book','flame','check'][i]))});
 for(const b of $$('.stop.d>i>b',r))if(!$('.ic',b))b.innerHTML=ic('check');
 for(const b of $$('.scene',r))if(!$('.ic',b))b.insertAdjacentHTML('afterbegin',ic('chat'));
 for(const b of $$('.seg>[data-a=lk]',r))if(!$('.ic',b))b.insertAdjacentHTML('afterbegin',ic({w:'look',s:'gram',p:'chat',t:'tone',v:'video'}[b.dataset.k]));
 const m=$('.hero .mas',r);if(m&&!$('.fl',m))m.insertAdjacentHTML('beforeend',stick('heart','fl a')+stick('star','fl b'));
 const h=$('.hero .in>h1',r)||($('.lvs+h1',r));if(h&&!h.closest('.say2'))talkhead([h,h.nextElementSibling],h.closest('.hero')?'wave':'read')}
function bar(){for(const b of $$('#nav button'))if(!$('.ic',b)){b.insertAdjacentHTML('afterbegin',ic({home:'home',route:'route',ex:'pen',rev:'rev',talk:'chat',look:'look'}[b.dataset.k]))}}

/* ---------- Màn bài học ---------- */
function talkhead(els,pose){const w=document.createElement('div');w.className='say2';els[0].before(w);const d=document.createElement('div');d.className='bub';d.append(...els);w.innerHTML=buddy(pose);w.append(d)}
const step=()=>{try{const v=__test.pin().view.les;return v?.st[v.i]?{v,s:v.st[v.i]}:null}catch{return null}};
// Sao: mỗi câu trả lời đúng và mỗi câu đã nói to được một sao
const stars=v=>v.st.reduce((n,s)=>n+(v.day==='ex'&&s.re?0:s.k==='xq'||s.k==='sit'||s.k==='use'||s.k==='rec'?+!!s.ok:s.k==='role'?(s.log||[]).filter(Boolean).length:s.k==='gq'?+(s.p===0):s.k==='build'||s.k==='pq'||s.k==='pb'?+!!s.ok:s.k==='hear'||s.k==='pick'?+(!!s.p&&s.p===s.w):0),0);
let was={w:0,n:0,les:null};
function lesson(o){
 const t=$('.top',o),q=step();
 const x=$('.top>button',o);if(x&&!$('.ic',x)){x.innerHTML=ic('x');x.setAttribute('aria-label',x.dataset.a==='cx'?'Thoát trò chuyện':'Thoát bài');x.className='xb'}
 const inn=$('.scr>.in',o);if(!inn||!q||!t)return;const{v,s}=q;
 if(!$('.stc',t)&&$('.bar',t)&&!s.only){const n=stars(v),same=was.les===v;t.insertAdjacentHTML('beforeend',`<span class="stc${same&&n>was.n?' up':''}" aria-label="${n} sao">${ic('star')}<b>${n}</b></span>`);
  const i=$('.bar i',t),w=i.style.width;if(same&&was.w&&was.w!==w&&!calm()){i.style.width=was.w;i.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>i.style.width=w))}was={w,n,les:v}}
 if(!$('.say2',inn)){const e=[];for(const c of inn.children){if(!/^(H1|H2|P)$/.test(c.tagName))break;e.push(c)}
  if(e.some(c=>c.tagName!=='P')){const f=$('.fb',inn);talkhead(e,f?f.matches('.y')?'cheer':'sad':s.k==='role'?!s.ls[s.i]?'cheer':s.r||s.tn?.q?(s.r?s.r.pct>=70:1)&&!s.tn?.q?.some(x=>!x.lv)?'cheer':'think':'wave':s.k==='dia'||s.k==='hear'||s.k==='sen'||s.k==='pq'||s.k==='xq'?'listen':(s.k==='use'||s.k==='rec')&&s.d?s.ok?'cheer':'think':s.k==='sit'||s.k==='use'?'wave':s.k==='tip'||s.k==='sum'||s.k==='toc'?'read':'think')}}
 const u=$('#turn',inn);if(u&&!$('.cardq',u)){const c=document.createElement('div');c.className='cardq';const m=$('#mic',u),h=m?.nextElementSibling;for(const e of[...u.children])if(e!==m&&e!==h&&!(e.matches('p.note,.tmic,.mine')))c.append(e);u.prepend(c);
  if(m){const g=document.createElement('div');g.className='stage';m.before(g);const eq=k=>`<span class="eq ${k}" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i style="--n:${i}"></i>`).join('')}</span>`;g.innerHTML=eq('l')+eq('r');g.firstChild.after(m)}}
 const big=$('.mic[data-a=say]',inn);if(big&&!big.closest('.stage')){const g=document.createElement('div');g.className='stage';big.before(g);const eq=k=>`<span class="eq ${k}" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i style="--n:${i}"></i>`).join('')}</span>`;g.innerHTML=eq('l')+eq('r');g.firstChild.after(big)}
 if(s.k==='end'&&!$('.won',inn)){const n=stars(v);if(n)$('h1',inn)?.insertAdjacentHTML('afterend',`<div class="won">${ic('star')}<b>${n}</b> sao trong bài này</div>`)}}

/* ---------- Pháo giấy khi xong bài ---------- */
function party(){if(calm()||$('.party'))return;const p=document.createElement('div');p.className='party';p.setAttribute('aria-hidden','true');const R=(a,b)=>a+Math.random()*(b-a),C=['#ffc0cd','#ff8fa6','#ffe0e6','#fff','#b5b5b5'];
 p.innerHTML=Array.from({length:54},(_,i)=>{const st=`--x:${R(-46,46).toFixed(1)}vw;--y:${R(-62,-18).toFixed(1)}vh;--r:${R(-540,540)|0}deg;--d:${R(0,.25).toFixed(2)}s;--t:${R(2.1,3.4).toFixed(2)}s`;return i%6?`<i style="${st};background:${C[i%5]};border-radius:${i%3?'3px':'50%'}"></i>`:`<b style="${st}">${stick(['heart','star','flower'][i/6%3|0],'')}</b>`}).join('');
 document.body.append(p);setTimeout(()=>p.remove(),4200)}

/* ---------- Chuyển động khi đổi màn: chỉ chạy lúc sang màn mới, không chạy khi vẽ lại ---------- */
let mk='',ok='',ln=0,slot=0;
function enter(box){if(calm())return;[...box].slice(0,9).forEach((e,i)=>{e.style.setProperty('--i',i);e.classList.add('ent')})}
function moves(r){
 if(r.id==='main'){const k=[$('#nav [aria-current]')?.dataset.k,$('[data-a=lk][aria-pressed=true]',r)?.dataset.k,$('[data-a=pv][aria-pressed=true]',r)?.dataset.k,!!$('.stats [data-a=grade]',r),r.querySelector('.gear')?'':'x'].join();if(k!==mk){const tab=mk.split(',')[0]!==k.split(',')[0];mk=k;enter($$(':scope>.in>*',r));if(tab)$('#nav [aria-current]')?.classList.add('hop')}return}
 if(r.hidden){ok='';ln=slot=0;$('.party')?.remove();return}
 const h=$('.in h1,.in h2',r)?.textContent||'',k=$('.bar i',r)?($('.bar',r).getAttribute('aria-valuenow')+h):'chat',n=$$('.ln',r),sl=$$('.slot button',r);
 if(!r.classList.contains('fx')&&k!==ok){enter($$('.scr>.in>*',r));if(step()?.s.k==='end'&&!$('.mas.low',r))party()}
 else{if(n.length>ln&&ln)n.slice(ln).forEach(e=>e.classList.add('ent'));if(sl.length>slot)sl.at(-1)?.classList.add('popin')}
 ok=k;ln=n.length;slot=sl.length;
 const f=r.classList.contains('fx')&&$('.fb',r),u=$('#turn',r);if(f)f.scrollIntoView({block:f.offsetHeight>$('.scr',r).clientHeight-16?'start':'end',behavior:calm()?'auto':'smooth'});else if(u&&n.length)u.scrollIntoView({block:'center'})}

/* ---------- Câu đang đọc có viền, nút phát thì nhúc nhích ---------- */
let hit=null;document.addEventListener('click',e=>{hit=e.target.closest('.pl,.mic,.btn');if(hit&&!calm()){hit.classList.remove('tap');hit.offsetWidth;hit.classList.add('tap')}},true);
const mute=()=>$$('.snd,.snr').forEach(x=>x.classList.remove('snd','snr'));
const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(...a){try{if(!this.__w){this.__w=1;this.addEventListener('playing',()=>{if(String(this.src).startsWith('data:'))return;mute();const o=$('#over'),b=hit?.isConnected&&hit.matches('.pl,.mic[data-a=say]')?hit:!o.hidden&&$('.fb .pl,.mic[data-a=say],#turn .pl,.wh .pl',o);if(b){b.classList.add('snd');if(b.matches('.tt'))window.__ttRow?.(b)?.classList.add('snr')}});for(const n of['pause','ended','error'])this.addEventListener(n,mute)}}catch{}return op.apply(this,a)};

/* ---------- Chạy ---------- */
// Chỉ ghi khi bề rộng thanh cuộn thật sự đổi, vì mỗi lần ghi là cả trang phải tính lại
const sbw={},sb=()=>{for(const[v,e]of[['--sb',$('#main')],['--sc',$('.scr')]]){if(!e)continue;const n=e.offsetWidth-e.clientWidth;if(sbw[v]!==n){sbw[v]=n;document.documentElement.style.setProperty(v,n+'px')}}};
// Hình đang cử động mà nằm ngoài màn hình, hoặc bị màn bài học che, thì tạm dừng cho đỡ nóng máy và tốn pin
const MOV='.mas,.bd,.sk,.ic.stp,.wkb .n,.stop.n',eye=window.IntersectionObserver&&new IntersectionObserver(l=>{for(const x of l)x.target.classList.toggle('off',!x.isIntersecting)},{rootMargin:'80px'});
const watch=r=>{if(eye)for(const e of $$(MOV,r))if(!e.__o){e.__o=1;eye.observe(e)}};
function dress(r){if(r.id==='nav'){bar();return}if(r.id==='over'&&!r.hidden)lesson(r);if(r.id==='main')page(r);buttons(r);heads(r);watch(r);if(r.id==='over')document.getElementById('main').classList.toggle('cov',!r.hidden)}
const TOP=['main','nav','over'];
new MutationObserver(l=>{const s=new Set(),fresh=new Set();for(const m of l){const r=m.target.closest?.('#main,#nav,#over');if(!r)continue;s.add(r);if(m.target===r)fresh.add(r)}
 for(const r of TOP.map(i=>document.getElementById(i)))if(s.has(r))try{dress(r)}catch(e){console.error('ui',e)}
 for(const r of fresh)if(r.id!=='nav')try{moves(r)}catch(e){console.error('ui',e)}if(fresh.size)sb()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
addEventListener('resize',sb);
window.__ui={buddy,party,P};
})();
