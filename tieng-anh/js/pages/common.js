/* Dùng chung cho mọi trang: bài kế tiếp, tên bài, hàng bài học, nhóm gập, ô chọn */
const STG=[['Stage 1','C1: fluent conversation'],['Stage 2','Strong C1: work and academic English'],['Stage 3','C2: nuance and persuasion']];
const nextD=()=>{for(let d=1;d<=LAST;d++)if(!S.done['d'+d])return d;return 0};
const nextC=()=>{for(let d=1;d<=30;d++)if(!S.done['c'+d])return d;return 0};
const dname=d=>isRev(d)?`Review of week ${weekOf(d)}`:DAYBY[d]?.t||'';
const isT=x=>Math.floor((x-new Date().getTimezoneOffset()*6e4)/DAY)===today();
/* Bài vừa học xong gần nhất, để mời học lại */
const lastDone=n=>Object.keys(S.done).filter(k=>LID.test(k)).sort((a,b)=>S.done[b]-S.done[a]).slice(0,n);
const ltitle=id=>{const n=+id.slice(1);return id[0]==='d'?`Day ${n}: ${dname(n)}`:id[0]==='c'?`Work day ${n}: ${ENC[n-1]}`:id[0]==='m'?ENM[n-1]:id[0]==='g'?`Grammar: ${GRX[n-1]?.t}`:id[0]==='h'?`Everyday: ${EVD[n-1]?.t}`:id[0]==='v'?`Conversation: ${cvT(id.slice(1))}`:id[0]==='f'?`Fast speech: ${FSP[n-1]?.t}`:id[0]==='n'?`Real scene: ${FSC[n-1]?.t}`:id[0]==='s'?`Listening: ${STORY[n]?.t}`:id[0]==='l'?`Long talk: ${LONG[n-1]?.t}`:PAT[n-1]?.t||''};
const known=()=>Object.keys(S.srs).filter(k=>S.srs[k][0]>=3).length;
const segm=(a,cur_,l,c='')=>`<div class="seg ${c}">${l.map(([k,t])=>`<button data-a="${a}" data-n="${k}" aria-pressed="${cur_===k}">${t}</button>`).join('')}</div>`;
/* Nhóm gập: nội dung chỉ được vẽ khi mở ra, nên trang dài vẫn nhẹ */
let LZ=[];
const lz=(t,s,f,op)=>{const i=LZ.push(op?0:f)-1;return`<details class="gd" data-z="${i}" ${op?'open':''}><summary><b>${t}</b>${s?`<small>${s}</small>`:''}</summary><div>${op?f():''}</div></details>`};
const unz=d=>{const f=d?.dataset.z!==undefined&&LZ[d.dataset.z];if(f){LZ[d.dataset.z]=0;d.lastElementChild.innerHTML=f()}};
/* Tìm kiếm: gõ không dấu vẫn ra kết quả có dấu */
const FD=new Map,fold=s=>{s=String(s??'');let r=FD.get(s);if(r===undefined){r=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');FD.set(s,r)}return r};
const stat3=()=>`<div class="stats"><div>${ic('book')}<b>${Object.keys(S.done).length}</b><span>lessons done</span></div><div>${ic('mark')}<b>${Object.keys(S.srs).filter(k=>CARD[k]).length}</b><span>words and phrases</span></div><div>${ic('heart')}<b>${known()}</b><span>remembered well</span></div></div>`;
const drl=k=>k.map(x=>hrow(scene(DR[x][0],DR[x][1],DR[x][2],'dr',`data-n="${x}"`),'D:'+x)).join('');
const wbtn=(k,t,c='')=>`<button class="sv ${c}" data-a="say" data-t="${esc(k)}">${esc(t)}</button>`;
/* Nút nhỏ dưới một bài: hội thoại của bài đó, và đóng vai với Claude (rp) */
const chip=(i,t,a,at,ok)=>`<button class="chp ${ok?'ok':''}" data-a="${a}" ${at}>${ic(ok?'check':i)}${t}</button>`;
const chips=(id,rp)=>{const k=id[0]==='v'?id.slice(1):id,c=(k!==id||!CONV[k]?'':chip('head','Conversation','go',`data-id="v${k}"`,S.done['v'+k]))+(rp?chip('chat','Role-play','cvr',`data-id="${k}"`):'');return c&&`<div class="chs">${c}</div>`};
/* Hàng bài học. n là số thứ tự hoặc biểu tượng, more là hàng nút nhỏ bên dưới */
const stop=(id,n,t,s,now,more='')=>`<div class="stp2"><button class="stop ${S.done[id]?'d':now?'n':''}" data-a="go" data-id="${id}"><i><b>${S.done[id]?ic('check'):n}</b></i><span>${esc(t)}${s&&s!==t?`<small>${esc(s)}</small>`:""}</span></button>${S.done[id]?`<button class="agn" data-a="again" data-id="${id}" aria-label="Learn again: ${esc(t)}" title="Learn again">${ic('retry')}</button>`:''}${ht(lesK(id))}${more}</div>`;
/* Các trang. Mỗi tệp trong js/pages thêm trang của mình vào đây */
const T={};
