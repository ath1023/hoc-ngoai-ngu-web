/* Everyday: các chủ đề giao tiếp hằng ngày (data/day.js). Mỗi chủ đề là một bài: nghe hết, luyện từng câu, trả lời nhanh, nói lại, đóng vai */
const EVG=uniq(EVD.map(t=>t.g),x=>x),sid=x=>'s:'+bare(x[0]);
/* ck: câu có đánh dấu *cụm cần nhớ* */
EVD.forEach(t=>t.s.forEach(x=>(CARD[sid(x)]??={en:bare(x[0]),ipa:'',pos:'sentence',vi:x[1],ex:[]}).ck=x[0]));
/* Câu mở đầu quá chung, câu nào cũng đáp được, nên không dùng làm đáp án nhiễu */
const GENR=/^(Perfect|That's|That sounds|That means|That explains|I see|I know|I did|I do|I'd love|Good|Okay|You're (right|the)|You got|You'd|Fair|Thank|No problem|Not |Got it|Seriously|Uh-oh|Of course|Honestly|Point|Sure|Ooh|Oh|On it|What a|What\?|Great|Totally|Sounds|Yes|No|Stop|Say no|Wow|Sorry|Always|It is|Maybe|So far|Definitely|Only)\b/;
const chunk=c=>c.ck.match(/\*([^*]+)\*/)[1],holed=c=>c.ck.replace(/\*([^*]+)\*/,'___');
Object.assign(Q,{
 /* Nghe câu, gõ cụm còn thiếu */
 gap:id=>{const c=CARD[id];return{k:'ti',h:'Listen and fill the gap',sub:c.vi,aud:c.en,q:holed(c),ans:[chunk(c)],ph:'Type the missing part',v:'',ok:null,fb:fbOf(id),fbs:c.en,id}},
 /* Tự nhớ cụm, chỉ có chữ cái đầu */
 ck:id=>{const c=CARD[id],k=chunk(c);return{k:'ti',h:'Complete the sentence',sub:c.vi,q:holed(c),ans:[k],ph:k.split(' ').map(w=>w[0]+'…').join(' '),v:'',ok:null,fb:fbOf(id),fbs:c.en,id}},
 /* Nhìn nghĩa, nói ra tiếng Anh trước khi xem câu mẫu */
 prod:id=>({k:'sp',en:CARD[id].en,vi:CARD[id].vi,hide:1,r:null,ok:null}),
 /* Người kia nói một câu, chọn câu đáp lại */
 rep:([n,j])=>{const t=EVD[n-1],a=t.d[j],b=t.d[j+1],o=cut(EVD.filter(x=>x.g!==t.g).flatMap(x=>x.d.slice(1).map(l=>l[1])).filter(x=>nw(x)>=5&&!GENR.test(x)),3);return mc({t:'rep',h:'What would you say?',sub:'Choose the reply that fits',ln:a[1],lv:a[2],op:[b[1],...o],fb:{s:[b[1],b[2]],say:b[1]}})}});
const replies=n=>[0,1,2,3,4].map(j=>[n,j]);
const evQ=(id,pool,i)=>{const c=CARD[id],n=i%5;return n===0?Q.hear(id,pool):n===1?Q.gap(id):n===2?Q.pick(id,pool):n===3?(hardOK([c.en])?Q.hard(c.en,c.vi,id):Q.prod(id)):Q.ck(id)};
function topicLesson(n){const t=EVD[n-1],ids=t.s.map(sid),pool=EVD.filter(x=>x.g===t.g).flatMap(x=>x.s.map(sid)),st=[{k:'hi',n,vi:1,on:-1},{k:'dia',h:n,on:-1,vi:0}];
 [[0,5],[5,10],[10,14]].forEach(([a,z],g)=>{st.push({k:'hs',n,a,z});shuf(ids.slice(a,z)).forEach((id,i)=>st.push(evQ(id,pool,i+g*2)))});
 cut(replies(n),3).forEach(x=>st.push(Q.rep(x)));cut(ids,3).forEach(id=>st.push(Q.prod(id)));
 /* Ghép các câu vừa học thành một hội thoại hoàn chỉnh: nghe, đọc, rồi nói phần của mình */
 st.push(...fresh_(['h'+n],3).map(Q.fd),...cvSteps('h'+n),{k:'end',d:0});return[st,ids]}
/* Câu để luyện thêm: đã học đứng trước, thiếu thì lấy từ chủ đề chưa học */
const evMine=n=>{const a=learnt(k=>CARD[k].ck).slice(0,n*2),l=cut(a,Math.min(n,a.length));if(l.length<n){const t=EVD[(nextH()||1)-1].s.map(sid).filter(k=>!l.includes(k));l.push(...cut(t,n-l.length))}return l};
const nextH=()=>EVD.findIndex((_,i)=>!S.done['h'+(i+1)])+1;
const doneH=()=>EVD.map((_,i)=>i+1).filter(n=>S.done['h'+n]);
Object.assign(DR,{
 say:['mic','Say it in English','See the meaning, say it, then check',()=>evMine(10).map(Q.prod)],
 rep:['chat','Quick replies','Someone talks to you. What do you say?',()=>{const d=doneH(),l=(d.length>1?d:EVD.map((_,i)=>i+1)).flatMap(replies);return cut(l,10).map(Q.rep)}],
 evs:['head','Everyday sentences','Listen, choose, build and type',()=>{const l=evMine(12);return l.map((id,i)=>evQ(id,l.concat(EVD[0].s.map(sid)),i))}]});
const evLines=(l,s={vi:1,on:-1})=>l.map((x,i)=>`<div class="eg ${s.on===i?'on':''}"><p>${hl(x[0])}</p>${s.vi?`<p>${esc(x[1])}</p>`:''}${ps(x[0],x[1])}</div>`).join('');
Object.assign(STEP,{
 hi(s){const t=EVD[s.n-1];return{b:`${say2('listen',esc(t.t),esc(t.vi))}${redo('h'+s.n)}<div class="acc"><button class="pl wide" data-a="hplay">${ic(s.on>=0?'stop':'head')}<span>${s.on>=0?'Stop':'Play all'}</span></button><button class="sv" data-a="dvi" aria-pressed="${!!s.vi}" aria-label="Show or hide the meaning" title="Show or hide the meaning">${ic('eye')}</button>${sv('Role-play','hrp',{i:'chat',at:`data-n="${s.n}"`})}</div><div class="tip exs evl">${evLines(t.s,s)}</div>`,f:{t:S.done['h'+s.n]?'Practice again':'Practice'}}},
 hs(s){const t=EVD[s.n-1];return{b:`${say2('listen','Say these out loud','Tap to listen, then copy the speaker')}<div class="tip exs">${evLines(t.s.slice(s.a,s.z))}</div>`,f:{}}}});
Object.assign(A,{
 async hplay(){const s=cur(),L=EVD[s.n-1].s;if(s.on>=0){hush();s.on=-1;les();return}await saySeq(L.map(x=>bare(x[0])),i=>{if(view.les&&cur()!==s)return;s.on=i;les();if(i>=0)$$('.evl .eg')[i]?.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})});if(view.les&&cur()===s&&s.on!==-1){s.on=-1;les()}},
 hrp({n}){const t=EVD[n-1],tab=exTab();if(view.les)A.lx();startChat(t.t,t.r,t.o||t.d[0][1],{cv:'h'+n,tab,use:t.s.map(x=>chunk({ck:x[0]}))})}});
/* Trang Daily trong Path, và phần Everyday trong Look up, AI talk */
const evOf=g=>EVD.map((t,i)=>[t,i+1]).filter(x=>x[0].g===g);
function dayPath(){const nx=nextH(),l=EVG.map(g=>{const T_=evOf(g),d=T_.filter(x=>S.done['h'+x[1]]).length;return lz(esc(g),`${d}/${T_.length} done. ${esc(T_.map(x=>x[0].t).slice(0,3).join(', '))}…`,()=>T_.map(([t,n])=>stop('h'+n,n,t.t,t.vi,n===nx)).join(''),T_.some(x=>x[1]===nx))}),h=4;
 return`<div class="cols two2c"><div>${grp('cup','Topics',`${doneH().length}/${EVD.length} done`,l.slice(0,h).join(''))}</div><div>${grp('heart','More topics','',l.slice(h).join(''))}${grp('star','Quick practice','',drl(['say','rep','evs']))}</div></div>`}
const evBody=(t,n,l=t.s)=>`<div class="exs">${evLines(l)}</div><details class="gx"><summary>Dialogue</summary><div class="exs">${t.d.map(x=>`<div class="eg"><p>${x[0]}: ${esc(x[1])}</p><p>${esc(x[2])}</p>${ps(x[1],x[2])}</div>`).join('')}</div>${sv('Full conversation','go',{i:'chat',at:`data-id="vh${n}"`})}</details><div class="x2">${btn('Practice','go',{i:'next',g:1,at:`data-id="h${n}"`})}${btn('Role-play','hrp',{i:'chat',g:1,at:`data-n="${n}"`})}</div>`;
const dayTalk=()=>grp('cup','Everyday topics',`${EVD.length} role-plays`,EVG.map(g=>lz(esc(g),esc(evOf(g).map(x=>x[0].t).slice(0,3).join(', '))+'…',()=>evOf(g).map(([t,n])=>hrow(scene(ICON[t.i]?t.i:'chat',esc(t.t),esc(t.vi),'hrp',`data-n="${n}"`),'L:vh'+n)).join(''))).join(''));
