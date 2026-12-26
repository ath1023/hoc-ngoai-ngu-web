/* Nghe người Mỹ nói nhanh (data/fast.js): 24 cách nói bị rút gọn, và 24 cảnh nói đúng tốc độ thật, có tiếng ồn, có nói chen */
const BRF=/\{(\*?)([^=}]+)=([^}]+)\}/g,tidy=s=>cap1(s.replace(/\s+/g,' ').trim());
/* fsF: chữ đầy đủ, fsS: đúng như nghe thấy, fk: mã tiếng nói nhanh, fsH: tô sáng chỗ bị rút gọn */
const fsF=r=>tidy(r.replace(BRF,(m,a,b,c)=>c)),fsS=r=>tidy(r.replace(BRF,(m,a,b)=>b==='~'?'':b)),fk=r=>'f:'+fsS(r);
const fsH=r=>{const l=r.split(/(\{[^}]+\})/).map(x=>{const m=x.match(/^\{\*?([^=}]+)=/);return m?m[1]==='~'?'':`<mark>${esc(m[1])}</mark>`:esc(x)}).join('').trim();return l[0]==='<'?l.replace(/^<mark>./,c=>c.toUpperCase()).replace(/^<MARK>/,'<mark>'):cap1(l)};
const spd=(r,vi='')=>`<div class="acc l">${wbtn(fk(r),'Fast')}${wbtn(fsF(r),'Clear')}${ht(sentK(fsF(r)),{v:vi,a:AT.has(h36(fk(r)))?fk(r):''})}</div>`;
const fsRow=(r,vi,on='')=>`<div class="fsr ${on}"><p class="t">${fsH(r)}</p>${/\{/.test(r)?`<p class="dim">${esc(fsF(r))}</p>`:''}${vi?`<p class="vn">${esc(vi)}</p>`:''}${spd(r,vi)}</div>`;
const fsLine=r=>`<div class="fsl"><small class="dim">What you hear</small><p>${fsH(r)}</p>${pl(fk(r),'s','Hear it fast')}</div>`;
const BGT={street:'On a busy street',party:'At a loud party',cafe:'In a coffee shop',home:'At home',car:'In the car',airport:'At the airport',store:'In a store',phone:'On the phone',office:'At the office',bar:'In a crowded bar',kitchen:'In the kitchen',rain:'On a rainy day'};
const fsN=n=>'F'+String(n+1).padStart(2,'0');
Object.assign(Q,{
 /* Nghe câu nói nhanh, chọn chữ đầy đủ */
 fh:(n,i)=>{const[r,vi,o]=FSP[n].e[i],m=r.match(/\{\*([^=}]+)=([^}]+)\}/),F=fsF(r);return mc({t:'hear',h:'What are the full words?',sub:'This is real American speed',say:fk(r),q:fsF(r.replace(m[0],'___')),op:[m[2],...cut(o,2)],fb:{s:[F,vi],fs:r,seq:[F,fk(r)]}})},
 /* Nghe chép câu nói nhanh: viết đủ chữ hay viết y như nghe đều được */
 fc:(r,vi)=>({k:'dict',en:fsF(r),alt:fsS(r),ak:fk(r),fs:r,vi,v:'',ok:null}),
 fr:(r,vi)=>({k:'sp',en:fsF(r),alt:fsS(r),ak:fk(r),fs:r,vi,r:null,ok:null}),
 /* Bắt đúng mấy chữ khó nghe trong một câu của cảnh */
 fw:(n,i)=>{const[,r,vi]=FSC[n].l[i],F=fsF(r),b=cut([...r.matchAll(BRF)],1)[0];let q,a;if(b){q=fsF(r.replace(b[0],'___'));a=[b[3],b[2]]}else{const w=F.split(' '),c=shuf(w.map((_,j)=>j)).find(j=>j>0&&/^[a-z']+$/i.test(w[j])&&/^[a-z']+[.,?!]?$/i.test(w[j+1]||'')&&(w[j]+w[j+1]).length>=6);if(c===undefined)return null;a=[bareP(w[c]+' '+w[c+1])];q=F.replace(a[0],'___')}
  return{k:'ti',h:'Catch the missing words',sub:vi,aud:fk(r),q,ans:a,ph:'Type what you hear',v:'',ok:null,fb:{s:[F,vi],fs:r},fbs:F}}});
const fastLesson=n=>{const e=FSP[n].e,o=shuf([0,1,2,3,4]);return[{k:'fi',n},...o.map(i=>Q.fh(n,i)),...o.slice(0,2).map(i=>Q.fc(...e[i])),...o.slice(2,4).map(i=>Q.fr(...e[i])),{k:'end',d:0}]};
const fsQ=n=>({k:'fl',n,sp:1,q:FSC[n].q.map(()=>({o:shuf([0,1,2]),p:null}))});
function sceneSteps(n){const L=FSC[n].l,all=shuf(L.map((_,i)=>i)),br=all.filter(i=>/\{/.test(L[i][1])),w=i=>nw(fsF(L[i][1])),pick=uniq([...br.slice(0,3),...all.filter(i=>w(i)>4)],x=>x),d=all.find(i=>w(i)>=4&&w(i)<=11),s=[...br,...all].filter((i,j,a)=>a.indexOf(i)===j&&i!==d&&w(i)>=4&&w(i)<=13).slice(0,2);
 return[fsQ(n),...pick.map(i=>Q.fw(n,i)).filter(Boolean).slice(0,4),{k:'ft',n,on:-1,vi:1},...(d===undefined?[]:[Q.fc(L[d][1],L[d][2])]),...s.map(i=>Q.fr(L[i][1],L[i][2]))]}
const nextF=()=>FSP.findIndex((_,i)=>!S.done['f'+(i+1)]),nextN=()=>FSC.findIndex((_,i)=>!S.done['n'+(i+1)]);
Object.assign(STEP,{
 fi(s){const p=FSP[s.n];return{b:`${say2('listen',esc(cap1(p.t)),`Full words: ${esc(p.f)}`)}${redo('f'+(s.n+1))}<div class="tip"><p>${esc(p.x)}</p><p class="vn">${esc(p.vi)}</p></div><div class="tip fsx"><h3>Hear it fast, then clear</h3>${p.e.map(x=>fsRow(x[0],x[1])).join('')}</div>`,go:()=>auto(fk(p.e[0][0])),f:{t:'Practice'}}},
 fl(s){const c=FSC[s.n],all=s.q.every(q=>q.p!=null);return{b:`${say2('listen',esc(c.t),all?'Now catch the words you missed':`${BGT[c.bg]}. Don’t chase every word, listen for the main idea`)}<div class="tip"><div class="row"><button class="pl big" data-a="fplay" aria-label="${s.pl?'Stop':'Play the scene'}">${ic(s.pl?'stop':'play')}</button><div class="grow lst"><div class="bar" id="lp" style="border-color:var(--soft);background:var(--soft)"><i style="width:0"></i></div><div class="seg" style="background:var(--soft)">${[[.8,'Slower'],[1,'Real speed']].map(([n,x])=>`<button data-a="lsp" data-n="${n}" aria-pressed="${s.sp===n}">${x}</button>`).join('')}</div></div></div></div>${c.q.map((q,j)=>`<h3>${esc(q[0])}</h3>${opts({op:q.slice(1),o:s.q[j].o,p:s.q[j].p},'lq',`data-q="${j}"`)}`).join('')}`,f:{dis:!all,t:all?'Continue':'Answer both questions first',skip:!all}}},
 ft(s){const c=FSC[s.n],a=c.l[0][0];return{b:`${say2('read','What they really said','The yellow words are the short forms. Tap Fast, then Clear')}<div class="acc"><button class="pl wide" data-a="fplay">${ic(s.pl?'stop':'head')}<span>${s.pl?'Stop':'Play the scene'}</span></button>${sv(s.vi?'Hide meaning':'Show meaning','dvi',{i:'eye'})}</div>${c.l.map(([v,r,vi],i)=>`<div class="ln fsn ${v===a?'':'me'}" data-i="${i}">${fsRow(r,s.vi?vi:'')}</div>`).join('')}`,f:{}}}});
Object.assign(A,{
 fplay(){const s=cur();if(!au.paused&&s.pl){hush();s.pl=0;les();return}s.pl=1;les();playTrack(fsN(s.n),s.sp||1,(i,f)=>{const b=$('#lp i');if(b)b.style.width=f*100+'%';$$('#over .fsn').forEach(e=>{const on=+e.dataset.i===i;if(on&&!e.classList.contains('on'))e.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});e.classList.toggle('on',on)})},()=>{s.pl=0;if(view.les&&cur()===s)les()})}});
Object.assign(DR,{
 fast:['flame','Fast speech quiz','gonna, whaddaya, shoulda: find the full words',()=>{const d=FSP.map((_,i)=>i).filter(i=>S.done['f'+(i+1)]),l=rot('fs',(d.length>1?d:FSP.map((_,i)=>i)).flatMap(n=>FSP[n].e.map((_,i)=>n+'.'+i)),10);return l.map((x,j)=>{const[n,i]=x.split('.').map(Number);return j%3===2?Q.fc(...FSP[n].e[i]):Q.fh(n,i)})}],
 real:['head','A real scene','Full speed, noise, and people talking over each other',()=>{const n=nextN();return sceneSteps(n<0?+rot('fn',FSC.map((_,i)=>String(i)),1)[0]:n)}]});
const fastList=()=>lz('Fast speech',`${FSP.filter((_,i)=>S.done['f'+(i+1)]).length}/${FSP.length} done. gonna, whaddaya, shoulda…`,()=>uniq(FSP.map(p=>p.g),x=>x).map(g=>`<h3 class="gh">${esc(g)}</h3>${FSP.map((p,i)=>p.g===g?stop('f'+(i+1),i+1,cap1(p.t),p.f,i===nextF()):'').join('')}`).join(''))
 +lz('Real scenes',`${FSC.filter((_,i)=>S.done['n'+(i+1)]).length}/${FSC.length} done. Noise, phone calls, interruptions`,()=>uniq(FSC.map(p=>p.g),x=>x).map(g=>`<h3 class="gh">${esc(g)}</h3>${FSC.map((c,i)=>c.g===g?stop('n'+(i+1),i+1,c.t,BGT[c.bg],i===nextN()):'').join('')}`).join(''));
