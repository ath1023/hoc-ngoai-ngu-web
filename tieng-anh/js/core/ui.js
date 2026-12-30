/* Icon, vịt con và các mảnh giao diện dùng chung. Mọi hàm trả về chuỗi HTML; chữ từ AI hoặc người học phải qua esc() */
const A={},WEEKS=[],DAYS=[];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const ICON={
home:'<path class="f" d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-5h4v5"/>',
route:'<circle class="f" cx="6" cy="19" r="2.5"/><circle class="f" cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
rev:'<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>',
chat:'<path class="f" d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-5 4v-4H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M8 9h8M8 12.5h5"/>',
pen:'<path class="f" d="M4.500 19.500l1-5L16 4l4 4L9.500 18.500z"/><path d="M13.500 6.500l4 4"/>',
look:'<circle class="f" cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',
next:'<path d="M5 12h14M13 6l6 6-6 6"/>',dn:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M4.500 12.500l5 5 10-11"/>',
note:'<path class="f" d="M6 3.500h12a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 19V5A1.500 1.500 0 0 1 6 3.500z"/><path d="M8.500 8.500h7M8.500 12h7M8.500 15.500h4"/>',
sub:'<rect class="f" x="3" y="5" width="18" height="14" rx="3"/><path d="M6.500 12h4M13.500 12h4M6.500 15.500h7M16.500 15.500h1"/>',
eye:'<path class="f" d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
swap:'<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
head:'<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect class="f" x="3" y="14" width="4.500" height="6.500" rx="2"/><rect class="f" x="16.500" y="14" width="4.500" height="6.500" rx="2"/>',
stop:'<rect class="f" x="6" y="6" width="12" height="12" rx="3"/>',play:'<path class="f" d="M8 5l11 7-11 7z"/>',
slow:'<path class="f" d="M4 15.500a6.500 6.500 0 0 1 13 0z"/><path d="M17 15.500h1.500a2.500 2.500 0 1 0-2.200-3.700M7 15.500V18M14 15.500V18"/>',
book:'<path class="f" d="M12 6.500C9.500 4.500 6.500 4.500 3.500 5.500v13c3-1 6-1 8.500 1 2.500-2 5.500-2 8.500-1v-13c-3-1-6-1-8.500 1z"/><path d="M12 6.500v13"/>',
bulb:'<path class="f" d="M12 3a6 6 0 0 0-3.500 10.900c.4.400.5 1 .5 1.600h6c0-.6.100-1.200.5-1.600A6 6 0 0 0 12 3z"/><path d="M9.500 18.500h5M10.500 21h3"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
mark:'<path class="f" d="M8 4h8a2 2 0 0 1 2 2v14l-6-4-6 4V6a2 2 0 0 1 2-2z"/>',gear:'<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle class="f" cx="15" cy="7" r="2.500"/><circle class="f" cx="9" cy="17" r="2.500"/>',
send:'<path class="f" d="M21 3l-7 18-4-7-7-4z"/><path d="M21 3L10 14"/>',flame:'<path class="f" d="M12 3c1 4 6 5.500 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .5 1.500 1 2 2 2.500C10.500 8 10.500 5.500 12 3z"/>',
star:'<path class="f" d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>',flip:'<rect class="f" x="4" y="7" width="11" height="14" rx="3"/><path d="M9 3.500h8a3 3 0 0 1 3 3V17"/>',
duo:'<circle class="f" cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3 5.500"/>',brief:'<rect class="f" x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
sad:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 16q3.500-3 7 0M9 9.500h.01M15 9.500h.01"/>',mid:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 15h7M9 9.500h.01M15 9.500h.01"/>',joy:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8 14q4 4.500 8 0M9 9.500h.01M15 9.500h.01"/>',
gram:'<path class="f" d="M4 5h7v6H4zM13 13h7v6h-7z"/><path d="M15.500 5v6M13 8h5M4 16h6"/>',retry:'<path d="M20 12a8 8 0 1 1-2.500-5.800L20 8.500M20 4v4.500h-4.500"/>',
spk:'<path class="f" d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',mic:'<rect class="f" x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M9 21h6"/>',
bag:'<path class="f" d="M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h7M14 13h7M10 11.500h4v3h-4z"/>',
heart:'<path class="f" d="M12 20C5 15.500 3 12 4 8.500 5 5 10 4.500 12 8.500 14 4.500 19 5 20 8.500c1 3.500-1 7-8 11.500z"/>',
clock:'<circle class="f" cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',cap:'<path class="f" d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c3.500 2.500 8.500 2.500 12 0v-4.500M22 9v6"/>',mouth:'<path class="f" d="M3 12c3-5 6-5 9-3 3-2 6-2 9 3-3 6-15 6-18 0z"/><path d="M3 12h18"/>',chart:'<path d="M4 20h16"/><rect class="f" x="5" y="11" width="3.500" height="9"/><rect class="f" x="10.500" y="6" width="3.500" height="14"/><rect class="f" x="16" y="13" width="3.500" height="7"/>',puzzle:'<path class="f" d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z"/>'};
const ic=(k,c='')=>`<svg class="ic ${c}" data-i="${k}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||''}</svg>`;
/* Hình dán nhỏ cạnh tiêu đề */
const STK={star:'<path d="M24 6l5.300 11 12 1.600-8.800 8.300 2.200 12L24 33l-10.700 5.900 2.200-12-8.800-8.300 12-1.600z" fill="#ffd84d"/>',book:'<path d="M24 14c-5-4-11-4-17-2v25c6-2 12-2 17 2 5-4 11-4 17-2V12c-6-2-12-2-17 2z" fill="#fff3c4"/><path d="M24 14v25"/>',clock:'<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 16v9l6 4M12 8l-5 5M36 8l5 5"/>',heart:'<path d="M24 40C10 31 6 24 8 16c2-7 12-8 16 0 4-8 14-7 16 0 2 8-2 15-16 24z" fill="#ffd84d"/>',cup:'<path d="M10 16h24v14a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9z" fill="#fff3c4"/><path d="M34 20h4a5 5 0 0 1 0 11h-4M17 10q3-3 0-6M26 10q3-3 0-6"/>',umb:'<path d="M6 25a18 18 0 0 1 36 0q-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0z" fill="#ffd84d"/><path d="M24 25v13a4 4 0 0 0 8 0M24 7V4"/>',egg:'<path d="M24 5c9 0 14 14 14 22a14 14 0 0 1-28 0C10 19 15 5 24 5z" fill="#fff"/><path d="M11 25l6-4 5 5 5-5 5 5 5-4" />',bag:'<rect x="7" y="16" width="34" height="24" rx="6" fill="#fff3c4"/><path d="M17 16v-4a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4M7 26h34"/>'};
const stk=k=>`<svg class="stk" viewBox="0 0 48 48" aria-hidden="true" stroke="#161616" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" fill="none">${STK[k]}</svg>`;

/* Vịt con đồng hành: wave, listen, think, cheer, read, sad */
function duck(pose='wave'){
 const wing=(d,c)=>`<path class="${c}" d="${d}" fill="#ffc933"/>`,up=pose==='cheer',W='#ffd84d';
 const L=up?wing('M34 84C20 78 12 66 14 56c10 2 20 10 24 20z','al'):pose==='read'?wing('M32 84c-6 8-2 18 14 17 2-8-4-16-14-17z',''):wing('M32 80c-12 4-16 14-12 22 9 0 16-8 18-16z','');
 const R=({wave:()=>wing('M86 84c14-6 22-18 20-28-10 2-20 10-24 20z','ar'),cheer:()=>wing('M86 84c14-6 22-18 20-28-10 2-20 10-24 20z','ar'),listen:()=>wing('M86 86c16-4 22-18 16-30-10 4-18 12-20 24z',''),think:()=>wing('M88 88c2-12-6-18-16-17-1 9 4 17 14 19z',''),read:()=>wing('M88 84c6 8 2 18-14 17-2-8 4-16 14-17z',''),sad:()=>wing('M88 80c12 4 16 14 12 22-9 0-16-8-18-16z','')}[pose]||(()=>''))();
 const eyes=up?'<g fill="none" stroke-width="4"><path d="M36 44q5-7 10 0M74 44q5-7 10 0"/></g>':`<g class="ey" stroke="none"><circle cx="41" cy="43" r="5.500" fill="#161616"/><circle cx="79" cy="43" r="5.500" fill="#161616"/><circle cx="${pose==='think'?43.5:42.8}" cy="40.500" r="2" fill="#fff"/><circle cx="${pose==='think'?81.5:80.8}" cy="40.500" r="2" fill="#fff"/></g>`;
 const beak=up?'<path d="M45 51q15-8 30 0-4 17-15 17T45 51z" fill="#ff9f43"/><path d="M50 57q10 5 20 0" fill="none" stroke-width="3"/>':pose==='sad'?'<path d="M46 60q14-13 28 0-7 3-14 3t-14-3z" fill="#ff9f43"/>':'<path d="M44 54q16-9 32 0-5 11-16 11T44 54z" fill="#ff9f43"/><path d="M47 55.500q13 5 26 0" fill="none" stroke-width="2.500"/>';
 const extra={listen:'<g class="wv" fill="none" stroke="#161616" stroke-width="3.500"><path d="M110 34q5 7 0 14"/><path d="M117 27q9 14 0 28"/></g>',think:'<g><circle cx="106" cy="18" r="13" fill="#fff" stroke-width="3.500"/><path d="M102 15q0-5 4-5t4 4q0 3-4 5M106 24.500v.1" fill="none" stroke-width="3.500"/></g>',read:'<g><path d="M60 91c-7-5-14-5-20-3v19c6-2 13-2 20 3 7-5 14-5 20-3V88c-6-2-13-2-20 3z" fill="#fff" stroke-width="3.500"/><path d="M60 91v19" stroke-width="3"/></g>',sad:'<path class="tear" d="M88 50c4 5 4 9 0 9s-4-4 0-9z" fill="#fff" stroke-width="2.500"/>'}[pose]||'';
 return `<svg class="bd ${pose}" viewBox="0 0 124 120" aria-hidden="true" stroke="#161616" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><g class="ft" fill="#ff9f43"><path d="M34 113q8-9 18 0z"/><path d="M68 113q10-9 18 0z"/></g><ellipse cx="60" cy="91" rx="32" ry="21" fill="${W}"/><ellipse cx="60" cy="96" rx="17" ry="11" fill="#fff3c4" stroke="none"/>${pose==='think'?L:L+(pose==='listen'?'':R)}<g class="hd"><path d="M58 13q-8-3-7-11 8 1 9 9 2-8 11-9 0 8-8 11" fill="${W}"/><path d="M60 11c26 0 40 14 40 33S85 77 60 77 20 63 20 44s14-33 40-33z" fill="${W}"/><g fill="#ffb27a" stroke="none" opacity=".75"><circle cx="30" cy="57" r="5.500"/><circle cx="90" cy="57" r="5.500"/></g>${eyes}${beak}</g>${pose==='think'||pose==='listen'?R:''}${extra}</svg>`}

/* Vịt động (js/vit.js) nếu có cảnh đó, không thì vịt thường */
const BM={cheer:'right',sad:'wrong'},bird=k=>{k=BM[k]||k;return VITS.includes(k)?vit(k):duck(k)};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function party(){if(calm()||$('.party'))return;const p=document.createElement('div');p.className='party';p.setAttribute('aria-hidden','true');const R=(a,b)=>a+Math.random()*(b-a),C=['#ffc933','#ffd84d','#ff9f43','#ffe68c','#fff3c4'];
 p.innerHTML=Array.from({length:50},(_,i)=>`<i style="--x:${R(-46,46).toFixed(1)}vw;--yy:${R(-62,-18).toFixed(1)}vh;--r:${R(-540,540)|0}deg;--d:${R(0,.25).toFixed(2)}s;--t:${R(2.1,3.4).toFixed(2)}s;background:${C[i%5]};border-radius:${i%3?'3px':'50%'}"></i>`).join('');document.body.append(p);setTimeout(()=>p.remove(),4200)}

/* Mảnh dùng chung */
const btn=(label,a,{i='',g=0,at='',dis=0,c=''}={})=>`<button class="btn${g?' g':''} ${c}" data-a="${a}" ${at} ${dis?'disabled':''}>${i&&i!=='next'?ic(i):''}<span>${label}</span>${i==='next'?ic(i):''}</button>`;
const sv=(label,a,{i='',at='',on}={})=>`<button class="sv" data-a="${a}" ${at} ${on===undefined?'':`aria-pressed="${!!on}"`}>${i?ic(i):''}${label}</button>`;
/* Không có biểu tượng loa: .tt là nút nghe giấu đi, chạm vào chữ của hàng chứa nó là nghe (xem ttOf ở core.js). Dùng bàn phím tới nó thì nó hiện ra */
const tt=(t,lab='Listen')=>`<button class="pl tt" data-a="say" data-t="${esc(t)}" aria-label="${lab}">${lab}</button>`;
const pl=(t,c='',lab='Listen')=>!/wide|slow/.test(c)?tt(t,lab):`<button class="pl ${c}" data-a="say" data-t="${esc(t)}" aria-label="${lab}">${c.includes('slow')?ic('slow'):''}${c.includes('wide')?`<span>${lab}</span>`:''}</button>`;
const say2=(pose,h,p='')=>`<div class="say2">${bird(pose)}<div class="bub"><h1>${h}</h1>${p?`<p>${p}</p>`:''}</div></div>`;
const h2=(k,t,s='')=>`<h2>${stk(k)}<span>${t}${s?` <small>${s}</small>`:''}</span></h2>`;
/* Nhóm: tiêu đề và danh sách nằm chung một thẻ. hero: đầu trang của các tab, vịt đứng cạnh tiêu đề */
const grp=(k,t,s,b,c='')=>`<section class="grp ${c}">${h2(k,t,s)}${b}</section>`;
const hero=(pose,t,s,more='')=>`<div class="hero sub"><div class="in"><div class="hhd">${bird(pose)}<div><h1>${t}</h1><p>${s}</p></div>${onFav()?'':`<button class="gear hfv" data-a="favs" aria-label="Open my favorites">${ic('heart')}<span class="fvn">${favN()||''}</span></button>`}</div>${more?`<div class="htl">${more}</div>`:''}</div></div>`;
/* Chia các nhóm [số dòng, html] thành n cột liền nhau; điện thoại vẫn thấy đúng thứ tự */
/* Thẻ từ vựng: loại từ góc trái, vịt nhỏ góc phải, từ ở giữa, phiên âm, hai nút nghe, nghĩa Anh rồi nghĩa Việt */
/* Chỗ đổi theo người trong một cụm: "outstay your welcome" hiện thành "outstay your / her / its … welcome". its: chủ ngữ có thể là công ty, đồ vật */
const SLOT={};(()=>{const put=(l,f)=>l.split('|').forEach(t=>SLOT[t]=f(t)),r=(a,b)=>t=>t.replaceAll(a,'{'+b+'}');
 put('outstay your welcome|play to your strengths|live within your means|tighten your belt|hedge your bets|rest on your laurels|stand your ground|stick to your guns|burn your bridges|pull your weight|the ball is in your court|do your part|broaden your horizons',r('your','your / her / its …'));
 put('wear your heart on your sleeve|set in your ways|laugh your head off|put your cards on the table|eat your words|get your facts straight|keep your chin up|have butterflies in your stomach|a taste of your own medicine|recharge your batteries|keep your cool|get your foot in the door|take your mind off|weigh your options|bite your tongue|have a lot on your plate|think on your feet|count your blessings|rack your brain',r('your','your / his / her …'));
 put("off the top of my head|at my wits' end|a weight off my shoulders|from the bottom of my heart|music to my ears|on my plate",r('my','my / your / her …'));
 put('immerse yourself in|pace yourself',r('yourself','yourself / herself / himself …'));SLOT['it dawned on me']='it dawned on {me / her / him …}';SLOT['the joke is on you']='the joke is on {you / me / him …}'})();
const gen=t=>(SLOT[t]||t).replace(/[{}]/g,''),ttl=t=>SLOT[t]?esc(SLOT[t]).replace(/\{([^}]+)\}/g,'<span class="slt">$1</span>'):esc(t);
const VDUCK=['wave','listen','speak','hatch','win','read'];
const ears=(k,r='.7',h='')=>`<div class="acc">${tt(k)}<button class="pl lo" data-a="say" data-r="${r}" data-t="${esc(k)}" aria-label="Listen slowly">${ic('slow')}</button>${h}</div>`;
const vcard=({pos,en,ipa,k,r,df,vi,c='',n=0,more='',h=ht(wordK(en),{v:vi,i:ipa,p:pos})})=>`<div class="vc ${c}"><div class="vct"><span class="pos">${esc(pos)}</span><span class="vcd" aria-hidden="true">${bird(VDUCK[n%VDUCK.length])}</span></div><p class="t${gen(en).length>22?' sm3':en.length>12?' sm2':''}">${ttl(en)}</p>${ipa?`<p class="ipa on">/${esc(ipa)}/</p>`:''}${k?ears(k,r,h):''}${df||vi?`<div class="vcm">${df?`<p class="df">${esc(df)}</p>`:''}${vi?`<p class="vn">${esc(vi)}</p>`:''}</div>`:''}${more}</div>`;
const cols=(l,n=3)=>{const T=l.reduce((a,x)=>a+x[0],0)/n,c=Array.from({length:n},()=>'');let i=0,w=0;l.forEach(([k,h])=>{if(c[i]&&i<n-1&&w+k/2>T*(i+1))i++;c[i]+=h;w+=k});return`<div class="cols">${c.filter(Boolean).map(x=>`<div>${x}</div>`).join('')}</div>`};
/* Mỗi loại việc một màu kẹo: y vàng, p hồng đào, m bạc hà, b xanh trời, l tím nhạt */
const HUE={spk:'b',head:'b',mic:'p',pen:'y',book:'m',star:'y',swap:'l',duo:'l',gram:'l',list:'m',chat:'p',flame:'p',bag:'b',cap:'l',rev:'b',retry:'m',heart:'p',route:'m',look:'b',clock:'l',eye:'m',bulb:'y',chart:'b',next:'y'};
const scene=(i,t,s,a,at='',ok=0)=>`<button class="scene h-${HUE[i]||'y'}${ok?' ok':''}" data-a="${a}" ${at}>${ic(ok?'check':i)}<b>${t}</b><small>${s}</small></button>`;
const hl=s=>esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>'),bare=s=>s.replace(/\*/g,'');
const eg=(en,vi='')=>`<div class="eg"><p>${hl(en)}</p>${vi?`<p>${esc(vi)}</p>`:''}${ps(en,vi)}</div>`;
/* Vịt con đi trên thanh tiến độ và chạy lúc chờ */
const duckling='<svg viewBox="0 0 40 38" aria-hidden="true" stroke="#161616" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><g class="ft" fill="#ff9f43"><path d="M15 35q3-4 6 0z"/><path d="M22 35q3-4 6 0z"/></g><path d="M8 24c-4-1-6-4-6-7 4 1 6 2 9 4z" fill="#ffc933"/><ellipse cx="20" cy="25" rx="13" ry="8.500" fill="#ffd84d"/><circle cx="25" cy="13" r="9.500" fill="#ffd84d"/><path d="M33 13q6-1 6 2t-6 2z" fill="#ff9f43"/><circle cx="28" cy="11" r="1.600" fill="#161616" stroke="none"/><path d="M15 24q4 5 8 1" fill="none"/></svg>';
/* Chờ lâu thì báo cho biết, và luôn có nút dừng */
const aiw=`<div class="aiw"><p class="dim sm">Claude is still thinking. Long answers can take up to 2 minutes.</p>${sv('Stop','aistop',{i:'stop'})}</div>`;
const loading='<div class="load" role="status" aria-label="Loading">'+[0,1,2].map(n=>`<i style="--n:${n}">${duckling}</i>`).join('')+'</div>'+aiw;
/* Lúc chờ Claude đọc bài */
const grading=`<div class="grade" role="status">${vit('write')}<b>Claude is reading your answer…</b></div>${aiw}`;
/* Tim và sao bật lên khi trả lời đúng; bấm vào vịt thì vịt nhảy và kêu */
const BIT=['<path d="M12 20C4 14 2 10 3.500 6.500 5 3 9.500 3 12 6.500 14.500 3 19 3 20.500 6.500 22 10 20 14 12 20z"/>','<path d="M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600l-5.500 3.100 1.300-6.100L3.200 9.400l6.200-.7z"/>'],BITC=['#ff9f43','#ffc933','#ffd84d','#ffe68c','#fff3c4'];
function burst(r,n=12){if(calm()||!r)return;const p=document.createElement('div');p.className='bst';p.setAttribute('aria-hidden','true');p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;p.innerHTML=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+Math.random()*.4,d=70+Math.random()*70;return`<svg viewBox="0 0 24 24" style="--x:${(Math.cos(a)*d*1.4).toFixed(0)}px;--yy:${(Math.sin(a)*d-30).toFixed(0)}px;--r:${(Math.random()*200-100)|0}deg;--d:${(Math.random()*.08).toFixed(2)}s" fill="${BITC[i%5]}" stroke="#161616" stroke-width="1.800" stroke-linejoin="round">${BIT[i%2]}</svg>`}).join('');document.body.append(p);setTimeout(()=>p.remove(),1100)}
const QK=['Quack!','Hehe!','You can do it!','Quack quack!','Keep going!'];
document.addEventListener('click',e=>{const d=e.target.closest?.('svg.bd,svg.va');if(!d||e.target.closest('[data-a]'))return;d.classList.remove('boing');d.getBoundingClientRect();d.classList.add('boing');const r=d.getBoundingClientRect();burst(r,6);const b=document.createElement('div');b.className='quack';b.textContent=QK[Math.random()*QK.length|0];b.style.cssText=`left:${Math.min(innerWidth-70,Math.max(70,r.left+r.width/2))}px;top:${Math.max(30,r.top-6)}px`;document.body.append(b);setTimeout(()=>b.remove(),1100)});
/* Lớp phủ toàn màn hình (bài học, trò chuyện, IELTS, cài đặt). Khi mở, trang dưới được ngưng vẽ và ngưng nhận phím */
let mainY=0;
const show=()=>{const o=$('#over'),m=$('main');if(o.hidden){mainY=m.scrollTop;o.hidden=false;m.inert=$('nav').inert=true;document.body.classList.add('ov');o.focus({preventScroll:true})}return o};
const shut=()=>{const o=$('#over'),m=$('main');noMic();hush();if(!o.hidden){o.hidden=true;o.innerHTML='';m.inert=$('nav').inert=false;document.body.classList.remove('ov');m.scrollTop=mainY}keep()};
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,4200)}
