/* Viết cả câu, thay cho bài xếp chữ. Ba dạng xoay vòng:
   gap: câu mất 2 đến 4 từ nhỏ (giới từ, trợ động từ, từ nối), tự gõ vào từng chỗ trống
   ini: chỉ có nghĩa tiếng Việt và chữ cái đầu của từng từ, tự viết cả câu
   mem: nghe đúng hai lần rồi viết lại theo trí nhớ
   s.v là chữ đang gõ (dạng gap: các ô nối bằng dấu |), s.pl là số lần đã nghe, s.sh là đã xin gợi ý */
const HGAP=['in on at by for from with without of to into onto about over under through between against during until since off up out down away back across around behind along is are was were be been being am do does did have has had will would could should might must may can if unless although though because while when before after as than so but yet whether',
 'who that what where how why which whose it them him her me us my your his its our their myself yourself much many more most few any some no none every each all both either neither enough such too never ever even only still already just not there this these those or and'].map(x=>new Set(x.split(' ')));
const hword=w=>w.toLowerCase().replace(/’/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'');
const hgaps=en=>{const t=en.split(' '),k=Math.max(2,Math.min(4,Math.round(t.length/4))),o=[];for(const G of HGAP)shuf(t.map((_,i)=>i).filter(i=>G.has(hword(t[i])))).forEach(i=>{if(o.length<k&&!o.some(j=>Math.abs(j-i)<2))o.push(i)});return o.sort((a,b)=>a-b)};
let hardN=Math.random()*3|0;
Q.hard=(en,vi,id,md)=>{const g=hgaps(en);let m=md||['gap','ini','mem'][hardN++%3];if(m==='gap'&&g.length<2)m='ini';if(m==='ini'&&!vi)m='mem';return{k:'wr',md:m,g,en,vi,id,v:'',pl:0,r:null,ok:null}};
/* Bài đang làm dở lưu từ bản cũ còn bước xếp chữ: đổi sang dạng mới, không bỏ cả bài */
/* Bước của bài dở từ bản cũ đổi sang dạng mới. Trước 30/12/2026 bài chép (sd) và Today's words (sum) nằm chung một phần Dictation */
const oldStep=s=>s?.k==='join'?Q.hard(s.en,s.vi,s.id):s?.sec&&s.k==='sd'?{...s,sec:'Listen'}:s?.sec&&s.k==='sum'?{...s,sec:SUMT}:s;
const wrGot=s=>{const v=s.v.split('|');return s.g.map((i,n)=>hword(v[n]||'')===hword(s.en.split(' ')[i]))};
const wrVals=()=>$$('#over .wi').map(x=>x.value.replace(/\|/g,'').trim()).join('|');
STEP.wr=s=>{const dn=s.ok!==null,t=s.en.split(' '),[h,sub]={gap:['Fill in every gap','One small word goes in each gap'],ini:['Write the whole sentence','You only get the meaning and the first letters'],mem:['Write it from memory','You can play it twice, then write every word']}[s.md];
 const head=say2(dn?s.ok?'cheer':'think':s.md==='mem'?'listen':'think',h,sub),again=s.ok===false?sv('Try again','wrre',{i:'retry'}):'';
 const box=`<label class="vh" for="dv">Your sentence</label><textarea id="dv" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Write the whole sentence" ${dn?'disabled':''}>${esc(s.v)}</textarea>`,ini=`<p class="lts">${esc(lets(s.en))}</p>`;
 let b;
 if(s.md==='gap'){const v=s.v.split('|'),ok=dn&&wrGot(s);
  b=`<div class="tip big">${s.vi?`<p class="dim">${esc(s.vi)}</p>`:''}<p class="good wrg">${t.map((w,i)=>{const n=s.g.indexOf(i);if(n<0)return esc(w);const a=w.match(/^[^A-Za-z]*/)[0],z=w.match(/[^A-Za-z]*$/)[0],m=w.slice(a.length,w.length-z.length);return esc(a)+(dn?ok[n]?`<mark class="hgy">${esc(m)}</mark>`:`${v[n]?`<s class="hgn">${esc(v[n])}</s> `:''}<mark class="hgo">${esc(m)}</mark>`:`<input type="text" class="gi wi" aria-label="Gap ${n+1}" value="${esc(v[n]||'')}" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="${n<s.g.length-1?'next':'done'}">`)+esc(z)}).join(' ')}</p></div>${dn?`${fb(s.ok,{s:[s.en,s.vi]})}${s.ok?'':'<p class="dim sm c">Another word may fit too. This is what people usually say.</p>'}`:`<div class="ctr">${pl(s.en,'wide','Need help? Listen')}</div>`}`}
 else if(s.md==='ini')b=`<div class="tip big"><p class="good">${esc(s.vi)}</p>${dn?'':ini}</div>${box}${dn?dictFb(s):`<div class="ctr">${pl(s.en,'wide','Need help? Listen')}</div>`}`;
 else b=`<div class="acc"><button class="pl big" data-a="wrhear" aria-label="Listen, ${2-s.pl} left" ${!dn&&s.pl>1?'disabled':''}>${ic('play')}</button></div>${dn?'':`<p class="dim sm c">${s.pl>1?'No more plays. Write what you remember':s.pl?'You can play it once more':'Tap to play it'}</p>`}${s.sh&&!dn?`<div class="tip">${ini}</div>`:''}${box}${dn?dictFb(s):s.pl>1&&!s.sh?`<div class="ctr">${sv('Show the first letters','wrhint',{i:'eye'})}</div>`:''}`;
 return{b:head+b+again,see:1,go:()=>{if(s.md==='mem'&&!s.pl&&!dn)A.wrhear()},f:dn?{}:{t:'Check',a:'wrchk',i:'check',skip:1}}};
Object.assign(A,{
 wrhear(){const s=cur();if(s.ok===null){if(s.pl>1)return;s.pl++;const f=document.activeElement?.id==='dv';les();if(f)$('#dv')?.focus()}return say(s.en)},
 wrhint(){cur().sh=1;les()},
 wrchk(_,el){const s=cur(),gap=s.md==='gap';if(gap){s.v=wrVals();const e=$$('#over .wi').find(x=>!x.value.trim());if(e){toast('Fill in every gap first.');e.focus();return}s.ok=wrGot(s).every(Boolean)}else{s.v=$('#dv')?.value||s.v;if(!s.v.trim()){toast('Write the sentence first.');$('#dv')?.focus();return}s.r=score2(s,s.v);s.ok=s.r.pct>=90}
  const at=el?.getBoundingClientRect?.();if(!s.ok&&s.id&&(gap||s.r.pct<60))lapse(s.id);save(1);les();if(s.ok&&at)burst(at);say(s.en)},
 /* Làm lại: giữ các ô đúng, chỉ xoá ô sai; dạng nghe thì được nghe thêm một lần */
 wrre(){const s=cur();if(s.md==='gap'){const v=s.v.split('|');s.v=wrGot(s).map((y,i)=>y?v[i]:'').join('|')}s.ok=null;s.r=null;s.pl=Math.min(s.pl,1);les();(s.md==='gap'?$$('#over .wi').find(x=>!x.value):$('#dv'))?.focus()},
 /* Enter trong một ô: sang ô trống kế tiếp, hết ô trống thì chấm */
 wrnext(el){const l=$$('#over .wi'),i=l.indexOf(el),e=[...l.slice(i+1),...l.slice(0,i)].find(x=>!x.value.trim());if(!el.value.trim())return;e?e.focus():A.wrchk({},$('#over .foot [data-a=wrchk]'))}});
