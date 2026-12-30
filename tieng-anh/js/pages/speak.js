/* Tab Speak: mọi phần nói của app nằm ở đây, bài học và các trang khác không còn bước nói (noSay ở js/lessons/lesson.js).
   Muốn bỏ hẳn phần nói: bỏ tệp này khỏi index.html, bỏ dòng talk trong NAV (app.js) và chỗ gọi sayTip ở bước cuối bài (lesson.js) */
const skd=id=>!!S.log['sk '+id];
/* Bài học xong gần nhất mà chưa nói; chưa có thì bài ngày đầu tiên chưa nói */
const nextK=()=>lastDone(400).find(id=>!/^(l|s|v[dhcp])/.test(id)&&!skd(id)&&kHas(id))||Array.from({length:LAST},(_,i)=>'d'+(i+1)).find(id=>!skd(id));
const halfK=()=>S.log.halfk?.id?S.log.halfk:null;
/* Một hàng: phần nói của bài id. rp là mã hội thoại để đóng vai với Claude */
const kstop=(id,n,t,s,rp='')=>`<div class="stp2"><button class="stop ${skd(id)?'d':''}" data-a="go" data-id="k${id}"><i><b>${skd(id)?ic('check'):n}</b></i><span>${esc(t)}${s&&s!==t?`<small>${esc(s)}</small>`:''}</span></button>${rp?`<div class="chs">${chip('chat','Role-play','cvr',`data-id="${rp}"`)}</div>`:''}</div>`;
/* Nhóm gập gồm nhiều hàng [mã, số, tên, dòng phụ, mã đóng vai] */
const kgrp=(t,l,op)=>lz(esc(t),`${l.filter(x=>skd(x[0])).length}/${l.length} done`,()=>l.map(x=>kstop(...x)).join(''),op);
const rpOf=k=>CONV[k]?k:'';
/* Bài nào có bước nói: bài ôn cuối tháng (c30) và vài bài thêm về công việc thì không */
const kHas=id=>{if(id==='c30')return false;if(id[0]!=='m')return true;const w=WORK.more[+id.slice(1)-1];return!!CONV[id]||w.b.some((b,i)=>['sit','core','frm','tbl','list','grp'].includes(b.k)||WAYS[`${id}.${i}`])};
const SPK={
 c:()=>`${grp('heart','Chat with Mia','Your AI friend',scene('chat','Talk about anything','Short messages, by voice or text. She fixes your English as you go','mia'))}
 ${grp('bag','Role-play with Claude','',`<p class="dim sm">Open this page in claude.ai and sign in. The first time, it will ask you to allow Claude and the microphone. To role-play a topic, go to Lessons above and tap Role-play.</p>${segm('lv',S.set.lv||'c1',Object.entries(LVL).map(([k,v])=>[k,v[0]]))}`)}${ownCard()}`,
 l:()=>{const w0=weekOf(nextD()||1),wk4=['1','2','3','4'].map(w=>kgrp(`Week ${w}`,WORK.days.filter(x=>x.w===w).map(x=>['c'+x.d,x.d,ENC[x.d-1],x.rp||'',rpOf('c'+x.d)]).filter(x=>kHas(x[0]))));
  return`<p class="dim sm">The speaking part of each lesson: use the new words, talk about yourself, then try one longer task.</p><div class="cols two2c"><div>${grp('book','Daily lessons','',ENW.map((t,i)=>kgrp(`Week ${i+1}: ${t}`,Array.from({length:7},(_,j)=>i*7+j+1).map(d=>['d'+d,d,dname(d),isRev(d)?'One free talk about your week':DAYBY[d].vi,rpOf('d'+d)]),i+1===w0)).join(''))}
  ${grp('bag','At work','',wk4.join('')+kgrp('Extra work topics',WORK.more.map((m,i)=>['m'+(i+1),i+1,ENM[i],m.s]).filter(x=>kHas(x[0]))))}</div>
  <div>${grp('cup','Everyday topics','',EVG.map(g=>kgrp(g,evOf(g).map(([t,n])=>['h'+n,n,t.t,t.vi,'h'+n]))).join(''))}${grp('star','Stories, problems and debates','',uniq(TALK.map(t=>t[0]),x=>x).map(g=>kgrp(g,TALK.map((t,i)=>[t,i+1]).filter(x=>x[0][0]===g).map(([t,n])=>['vt'+n,n,ENT[n-1],t[3],'t'+n]))).join(''))}
  ${grp('umb','Patterns, grammar and fast speech','',kgrp('Sentence patterns',PAT.map((p,i)=>['p'+(i+1),i+1,p.t,p.s,rpOf('p'+(i+1))]))+kgrp('Grammar points',GRX.map((g,i)=>['g'+(i+1),i+1,g.t,g.x]))+kgrp('Fast speech',FSP.map((p,i)=>['f'+(i+1),i+1,cap1(p.t),p.f]))+kgrp('Real scenes',FSC.map((c,i)=>['n'+(i+1),i+1,c.t,BGT[c.bg]])))}</div></div>`},
 d:()=>grp('cup','One sentence at a time','',drl(['shad','use','say']))+grp('bag','Situations','',drl(['ways','boss'])),
 t:()=>grp('star','Long talks',`2 to 3 minutes, ${LONG.length} talks`,drl(['long'])+longList()),
 i:()=>ieTalk()};
/* Trang Lessons tự chia hai cột, không đặt trong .flow: hai kiểu chia cột lồng nhau làm trình duyệt treo trên màn hình rộng */
T.talk=()=>{/*WEB*/if(view.sub_t==='g'&&!palOn()&&!window.claude)return GEM.page();/*/WEB*/
 const k=SPK[view.sub_k]?view.sub_k:'c',h=halfK(),n=nextK(),go=h?btn(`Keep speaking, ${Math.round(h.i/h.n*100)}% done<small>${esc(h.title)}</small>`,'half',{i:'next',at:'data-n="halfk"'}):n?btn(`Speak about this lesson<small>${esc(ltitle(n))}</small>`,'go',{i:'mic',at:`data-id="k${n}"`}):'';
 return`${hero('speak','Speak','All speaking practice in one place',go+segm('subk',k,[['c','Chat'],['l','Lessons'],['d','Drills'],['t','Talks'],['i','IELTS']]))}<div class="in">${k==='l'?SPK.l():`<div class="flow">${SPK[k]()}</div>`}</div>`};
/* Cuối phần nói của một bài: đóng vai với Claude theo đúng bài đó */
const sayTip=id=>{if(!/^k(d|h|c|p|vt)\d+$/.test(id))return'';const k=id.slice(id[1]==='v'?2:1);return CONV[k]?`<div class="tip"><h3>Now use it for real</h3><p>${k[0]==='c'&&wk(k).rp?esc(wk(k).rp):'Have the same kind of conversation with Claude, in your own words.'}</p>${sv('Start role-play','cvr',{i:'chat',at:`data-id="${k}"`})}</div>`:''};
A.subk=({n})=>{hush();view.sub_k=n;draw(1)};
