/* Máy cũ thiếu vài hàm thì bù vào */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(i){return this[i<0?this.length+i:i]},writable:true,configurable:true});
if(!Promise.any)Promise.any=L=>new Promise((ok,no)=>{let n=L.length;L.forEach(p=>Promise.resolve(p).then(ok,e=>{if(!--n)no(e)}))});
/* Bộ vịt động: vit('listen') trả về chuỗi SVG. Cùng nét, cùng màu với duck() trong js/ui.js.
   vit(ten, {once:1}) chạy một lượt rồi đứng yên. Cần kèm vit.css */
const VIT=(()=>{
const Y='#ffd84d',WG='#ffc933',O='#ff9f43',C='#fff3c4',P='#ffe68c',G='#ffcf3f',K='#161616';
const p=(d,f='none',c='',x='')=>`<path d="${d}" fill="${f}" ${c?`class="${c}"`:''} ${x}/>`;
const g=(c,s)=>`<g class="${c}">${s}</g>`;
const wing=(d,c)=>p(d,WG,c);
const L={rest:'M32 80c-12 4-16 14-12 22 9 0 16-8 18-16z',up:'M34 84C20 78 12 66 14 56c10 2 20 10 24 20z',hold:'M32 84c-6 8-2 18 14 17 2-8-4-16-14-17z'};
const R={rest:'M88 80c12 4 16 14 12 22-9 0-16-8-18-16z',up:'M86 84c14-6 22-18 20-28-10 2-20 10-24 20z',hold:'M88 84c6 8 2 18-14 17-2-8 4-16 14-17z'};
const EYE={
 open:`<g class="v-ey" stroke="none"><circle cx="41" cy="43" r="5.5" fill="${K}"/><circle cx="79" cy="43" r="5.5" fill="${K}"/><circle cx="42.8" cy="40.5" r="2" fill="#fff"/><circle cx="80.8" cy="40.5" r="2" fill="#fff"/></g>`,
 joy:p('M35 45q6-8 12 0M73 45q6-8 12 0'),nap:p('M35 43q6 6 12 0M73 43q6 6 12 0'),
 sad:`<g stroke="none"><circle cx="41" cy="45" r="5.5" fill="${K}"/><circle cx="79" cy="45" r="5.5" fill="${K}"/><circle cx="42.5" cy="43" r="2.2" fill="#fff"/><circle cx="80.5" cy="43" r="2.2" fill="#fff"/></g>${p('M33 35l10-4M87 35l-10-4','none','','stroke-width="3.5"')}`};
const BEAK={
 smile:p('M44 54q16-9 32 0-5 11-16 11T44 54z',O)+p('M47 55.5q13 5 26 0','none','','stroke-width="2.5"'),
 open:p('M45 51q15-8 30 0-4 17-15 17T45 51z',O)+p('M50 57q10 5 20 0','none','','stroke-width="3"'),
 sad:p('M46 60q14-13 28 0-7 3-14 3t-14-3z',O),
 talk:g('v-jaw',p('M47 55q13 4 26 0-3 14-13 14T47 55z','#d9702a'))+p('M44 55q16-11 32 0-16 6-32 0z',O)};
/* b: sau lưng, f: trước bụng, h: trên đầu, t: trước mặt, a: lớp trên cùng */
const duck=({l='rest',r='rest',e='open',k='smile',b='',f='',h='',t='',a='',wf=0})=>{
 const w=wing(L[l],'v-wl')+wing(R[r],'v-wr');
 return b+g('v-du',g('v-ft',`<g class="v-f1">${p('M34 113q8-9 18 0z',O)}</g><g class="v-f2">${p('M68 113q10-9 18 0z',O)}</g>`)+
 g('v-bd',`<ellipse cx="60" cy="91" rx="32" ry="21" fill="${Y}"/><ellipse cx="60" cy="96" rx="17" ry="11" fill="${C}" stroke="none"/>`+(wf?f+w:w+f))+
 g('v-hd',p('M58 13q-8-3-7-11 8 1 9 9 2-8 11-9 0 8-8 11',Y,'v-tf')+p('M60 11c26 0 40 14 40 33S85 77 60 77 20 63 20 44s14-33 40-33z',Y)+
 `<g fill="#ffb27a" stroke="none" opacity=".75"><circle cx="30" cy="57" r="5.5"/><circle cx="90" cy="57" r="5.5"/></g>`+EYE[e]+BEAK[k]+h)+t)+a};
const star=(x,y,s,c='')=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="v-st ${c}" d="M0-12l3.6 7.6 8.4 1-6.200 5.800 1.700 8.300L0 6.600l-7.500 4.100 1.700-8.300L-12-3.400l8.400-1z" fill="${G}" stroke-width="3.2"/></g>`;
const note=(x,y,c)=>`<g transform="translate(${x} ${y})"><g class="${c}">${p('M0 0v-17l12-4v17','none','','stroke-width="3.5"')}<circle cx="-4" cy="0" r="4" fill="${G}" stroke-width="3"/><circle cx="8" cy="-4" r="4" fill="${G}" stroke-width="3"/></g></g>`;
const txt=(x,y,s,t,c='')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${K}" stroke="none" class="${c}">${t}</text>`;
const ART={
hatch:()=>duck({l:'up',r:'up',e:'open',k:'open',
 h:p('M38 14c0-16 10-26 22-26s22 10 22 26l-7-6-7 6-8-6-8 6-7-6z','#fff','v-hat'),
 a:g('v-egg',p('M22 88C22 50 40 10 60 10s38 40 38 78l-10-9-10 9-9-9-9 9-9-9-9 9-10-9z','#fff','v-cap')+
 g('v-bowl',p('M22 88l10-9 10 9 9-9 9 9 9-9 9 9 10-9 10 9c0 17-17 27-38 27S22 105 22 88z','#fff')+`<g fill="${P}" stroke="none"><circle cx="40" cy="98" r="5"/><circle cx="62" cy="104" r="4"/><circle cx="82" cy="96" r="5.5"/></g>`))}),
listen:()=>duck({e:'joy',h:p('M17 42C17 13 36 1 60 1s43 12 43 41','none','v-bn','stroke-width="9"')+`<rect x="8" y="31" width="17" height="29" rx="8" fill="${C}"/><rect x="95" y="31" width="17" height="29" rx="8" fill="${C}"/>`,
 a:note(-4,16,'v-n1')+note(118,22,'v-n2')+note(112,86,'v-n3')}),
speak:()=>duck({r:'hold',k:'talk',l:'rest',
 a:g('v-mic',p('M92 74l6 22','none','','stroke-width="9"')+`<circle cx="90" cy="67" r="10" fill="${C}"/>`+p('M82 63l14 9M85 73l9-13','none','','stroke-width="2"')+wing('M88 86c16 2 22 8 18 16-10 2-20-2-24-12z',''))+
 g('v-bub',p('M96-25h30a11 11 0 0 1 11 11v9a11 11 0 0 1-11 11h-17l-13 9 3-10a11 11 0 0 1-14-10v-9a11 11 0 0 1 11-11z','#fff')+`<g stroke="${K}" stroke-width="5" fill="none"><path class="v-q1" d="M101-14v9"/><path class="v-q2" d="M111-17v15"/><path class="v-q3" d="M121-14v9"/></g>`)+
 g('v-wv',p('M9 50q-6 8 0 16','none','','stroke-width="3.5"')+p('M0 43q-10 15 0 30','none','','stroke-width="3.5"'))}),
read:()=>duck({l:'hold',r:'hold',wf:1,
 h:g('v-gl',`<g fill="none" stroke-width="3.5"><circle cx="41" cy="43" r="12"/><circle cx="79" cy="43" r="12"/>${p('M53 42q7-5 14 0')}</g>`),
 f:`<g stroke-width="3.500">${p('M60 88c-9-6-18-6-27-3v24c9-3 18-3 27 3 9-6 18-6 27-3V85c-9-3-18-3-27 3z','#fff')}<g class="v-pg">${p('M60 88c9-6 18-6 27-3v24c-9-3-18-3-27 3z',P)}</g>${p('M60 88v24')}</g>`,
 a:txt(2,30,24,'A','v-l1')+txt(120,20,22,'b','v-l2')+txt(114,78,20,'c','v-l3')}),
write:()=>duck({r:'rest',l:'hold',
 a:`<g><rect x="20" y="84" width="48" height="34" rx="6" fill="#fff" stroke-width="3.5"/><g stroke-width="3.500" fill="none"><path class="v-w1" d="M28 94h31"/><path class="v-w2" d="M28 102h31"/><path class="v-w3" d="M28 110h19"/></g></g>`+
 g('v-pen',`<g transform="translate(58 102) rotate(-27)">${p('M0 0l12-7h32v14H12z',G)}${p('M0 0l12-7v14z',C)}${p('M44-7h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6z',O)}</g>`+wing('M95 84c-12-5-21-3-23 6 7 8 18 7 25 1z',''))+
 g('v-tick',`<circle cx="112" cy="4" r="16" fill="${P}"/>`+p('M104 4l6 6 10-12','none','','stroke-width="4.5"'))}),
card:()=>duck({l:'hold',r:'hold',wf:1,e:'open',
 f:g('v-c1',`<rect x="38" y="74" width="44" height="42" rx="8" fill="#fff"/>`+txt(60,101,19,'9'))+g('v-c2',`<rect x="38" y="74" width="44" height="42" rx="8" fill="${P}"/>`+star(60,95,1.05)),
 a:star(8,14,.8,'v-s1')+star(114,10,1,'v-s2')}),
boss:()=>duck({l:'up',r:'rest',
 f:p('M44 76l16 12 16-12-6 18-10-6-10 6z','#fff','','stroke-width="3"')+p('M55 84h10l-2 6 4 13-7 8-7-8 4-13z',K,'v-tie','stroke-width="2"'),
 a:g('v-bag',p('M96 94v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5')+`<rect x="86" y="93" width="36" height="24" rx="6" fill="${O}"/>`+p('M86 103h36','none','','stroke-width="3"')+`<rect x="100" y="100" width="8" height="7" rx="2" fill="${P}" stroke-width="2.500"/>`)}),
right:()=>duck({l:'up',r:'up',e:'joy',k:'open',a:star(2,16,1.05,'v-s1')+star(118,12,1.25,'v-s2')+star(6,84,.7,'v-s3')+star(116,80,.8,'v-s1')}),
wrong:()=>duck({e:'sad',k:'sad',
 t:p('M90 52c5 6 5 11 0 11s-5-5 0-11z','#fff','v-tear','stroke-width="2.5"'),
 a:`<g stroke-width="2.500" fill="#fff">${[[20,1],[60,2],[99,3]].map(([x,n])=>p(`M${x} 6c4 5 4 9 0 9s-4-4 0-9z`,'#fff','v-r'+n)).join('')}</g>`+g('v-cl',p('M40 0a11 11 0 0 1 1-22 15 15 0 0 1 28-4 12 12 0 0 1 15 11 8 8 0 0 1-4 15z','#fff'))}),
fire:()=>duck({l:'up',r:'up',k:'open',
 h:g('v-fl',p('M60-30c4 12 20 16 20 32a20 17 0 0 1-40 0c0-8 5-12 8-16 1 5 3 7 6 8-2-8 0-17 6-24z',O)+g('v-fi',p('M60-6c2 6 9 8 9 15a9 7 0 0 1-18 0c0-6 6-8 9-15z',Y,'','stroke="none"'))),
 a:`<g stroke-width="3" fill="${G}"><circle class="v-k1" cx="24" cy="4" r="4"/><circle class="v-k2" cx="98" cy="0" r="5"/><circle class="v-k3" cx="108" cy="22" r="3.500"/></g>`}),
win:()=>duck({l:'up',r:'up',e:'joy',k:'open',
 h:g('v-gc',p('M38 9v12q22 9 44 0V9z',K)+p('M60-7l38 13-38 13-38-13z','#35322b')+p('M60 6l27 6v13','none','','stroke="#ffcf3f" stroke-width="3.500"')+`<circle cx="87" cy="27" r="4" fill="${G}" stroke-width="2.500"/>`),
 a:`<g stroke-width="2.500">${[[-8,0],[10,1],[24,2],[96,3],[112,0],[126,1],[2,2],[120,3]].map(([x,i],n)=>`<rect class="v-cf" style="--n:${n}" x="${x}" y="${[8,-14,-24,-24,-8,16,46,52][n]}" width="8" height="${n%2?8:11}" rx="${n%2?4:2}" fill="${[P,O,'#fff',G][i]}"/>`).join('')}</g>`}),
sleep:()=>duck({e:'nap',
 h:p('M27 25C32 2 56-14 82-6c18 5 26 18 25 30-7-9-14-12-20-10l5 11z',P)+p('M24 29c6-19 66-19 72 0 2 7-5 9-9 6-15-8-39-8-54 0-4 3-11 1-9-6z','#fff')+`<circle cx="107" cy="27" r="7.500" fill="#fff"/>`,
 t:`<circle class="v-bb" cx="76" cy="66" r="9" fill="#ffffffb0" stroke-width="3"/>`,
 a:txt(114,4,17,'z','v-z1')+txt(124,-8,22,'z','v-z2')+txt(108,-16,27,'Z','v-z3')+g('v-mn',p('M6-24a15 15 0 1 0 14 22A14 14 0 0 1 6-24z',G))})};
return (k,{once=0}={})=>{const a=(ART[k]||ART.right)();return`<svg class="va va-${k}${once?' va-once':''}" viewBox="0 0 160 156" aria-hidden="true" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(20 34)"><ellipse class="v-sh" cx="60" cy="116" rx="36" ry="4.500" fill="#16161626" stroke="none"/><g class="v-halo">${a}</g>${a}</g></svg>`}})();
const vit=VIT;
const VITS=['hatch','listen','speak','read','write','card','boss','right','wrong','fire','win','sleep'];
