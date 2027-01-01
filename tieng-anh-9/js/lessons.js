/* Từ dữ liệu bài học dựng ra các bước học. Mỗi câu hỏi có một mã (ref) để lưu câu sai và hỏi lại.
   Dạng bước: w từ mới · mc trắc nghiệm · ty điền từ · rw viết lại câu · er tìm lỗi · ord xếp câu · dic chép chính tả
   dlg hội thoại · gr ngữ pháp · pr phát âm · rd bài đọc · ph mẫu câu · say nói theo · talk bài nói · wr bài viết */
const UN=[];function U(o){UN.push(o)}
const R0=new Map,REF=k=>R0.get(k);
const hat=s=>{let x=parseInt(bam(s),36)||1;return()=>(x=(Math.imul(x,48271)>>>0)%2147483647)/2147483647};
const layCo=(a,n,r)=>{a=[...a];const o=[];while(a.length&&o.length<n)o.push(a.splice(Math.floor(r()*a.length),1)[0]);return o};
const gapHtml=s=>esc(s).replace(/_{3} (?=[.,?!])/g,'___').replace(/_{3}/g,'<span class="gap">&nbsp;</span>');

function dungKho(){
 const dat=(k,o)=>{o.ref=k;R0.set(k,o);return o};
 const tu=(pre,W,goi)=>W.forEach((w,i)=>{const k=`${pre}.w${i}`,bo={goi,w};dat(k,{k:'w',...bo});const r=hat(k),kh=W.filter(x=>x!==w),cung=kh.filter(x=>x[2]===w[2]),pool=cung.length>=3?cung:kh,D=layCo(pool,3,r);
  const why=`${w[0]}: ${w[3]}`,ngh={doc:w[0],goi};
  dat(k+'~m',{k:'mc',ask:'Từ này nghĩa là gì?',big:w[0],ipa:w[1],o:[w[3],...D.map(x=>x[3])],why:tron(w[4]),...ngh,hw:k});
  dat(k+'~e',{k:'mc',ask:'Chọn từ tiếng Anh đúng',big:w[3],vi:1,o:[w[0],...D.map(x=>x[0])],why,...ngh,hw:k});
  dat(k+'~l',{k:'mc',ask:'Nghe rồi chọn từ em nghe được',nghe:w[0],o:[w[0],...D.map(x=>x[0])],why,...ngh,hw:k});
  const m=(w[4].match(/\*([^*]+)\*/)||[])[1]||'';if(m===w[0])dat(k+'~g',{k:'mc',ask:'Chọn từ hợp với chỗ trống',q:w[4].replace(/\*[^*]+\*/,'___'),o:[w[0],...D.map(x=>x[0])],nh:w[5],why,...ngh,doc:tron(w[4]),hw:k});
  dat(k+'~t',{k:'ty',ask:'Gõ từ tiếng Anh',big:w[3],vi:1,hint:w[0].split(' ').map(x=>x[0]+' _'.repeat(x.length-1)).join('   '),a:[w[0]],why,...ngh,hw:k})});
 const cau=(pre,i,en,vi,goi,v=0)=>{en=tron(en);const n=en.split(/\s+/).length;if(n>=5&&n<=10&&!/["…“]/.test(en))dat(`${pre}.o${i}`,{k:'ord',ask:'Xếp các từ thành câu đúng',q:vi,a:en,doc:en,v,goi});if(n>=3&&n<=10)dat(`${pre}.c${i}`,{k:'dic',ask:'Nghe rồi gõ lại cả câu',a:en,vi,v,goi});dat(`${pre}.s${i}`,{k:'say',en,vi,v,goi})};
 const ng=(pre,g,goi)=>{dat(pre,{k:'gr',g,goi});g.mc.forEach((q,i)=>dat(`${pre}.mc${i}`,{k:'mc',ask:/^(Từ|Câu|Cách|Người|Loại)/.test(q[0])?'':'Chọn đáp án đúng',q:q[0],o:q[1],why:q[2],goi,hw:pre}));
  (g.ty||[]).forEach((q,i)=>dat(`${pre}.ty${i}`,{k:'ty',ask:'Điền vào chỗ trống',q:q[0],a:q[1],why:q[2],goi,hw:pre}));
  (g.rw||[]).forEach((q,i)=>dat(`${pre}.rw${i}`,{k:'rw',ask:'Viết lại câu sao cho nghĩa không đổi',q:q[0],dau:q[1],a:q[2],why:q[3],goi,hw:pre}));
  (g.er||[]).forEach((q,i)=>dat(`${pre}.er${i}`,{k:'er',ask:'Chạm vào phần sai trong câu',q:q[0],a:q[1],why:q[2],goi,hw:pre}))};
 const hoi=(pre,L,x)=>L.forEach((q,i)=>dat(`${pre}.q${i}`,{k:'mc',ask:'Chọn câu trả lời đúng',q:q[0],o:q[1],why:q[2],...x}));
 if(typeof THEM!=='undefined')UN.forEach(u=>Object.assign(u,THEM[u.n]));
 /* Ngân hàng câu: nối thêm vào sau câu của bài */
 if(typeof BT!=='undefined')UN.forEach(u=>{const b=BT[u.n];if(!b||u.them)return;u.them=1;b.g.forEach((g,j)=>['mc','ty','rw','er'].forEach(k=>g[k]&&u.g[j][k].push(...g[k])));u.wf.push(...b.wf);u.pr.q.push(...b.pr)});
 UN.sort((a,b)=>a.n-b.n).forEach(u=>{const p='u'+u.n,goi='u'+String(u.n).padStart(2,'0');u.goi=goi;u.id=p;
  tu(p,u.w,goi);u.w.forEach((w,i)=>cau(`${p}.w${i}`,0,w[4],w[5],goi));
  dat(p+'.d',{k:'dlg',d:u.d,goi});hoi(p+'.d',u.d.q,{goi,ctx:p+'.d'});u.d.l.forEach((l,i)=>cau(p+'.d',i,l[1],l[2],goi,(u.d.vo||[0,1])[l[0]]));
  dat(p+'.pr',{k:'pr',g:u.pr,goi});u.pr.q.forEach((q,i)=>dat(`${p}.pr.q${i}`,{k:'mc',ask:/chọn|nào|thứ mấy|KHÁC/i.test(q[0])?'':'Chọn đáp án đúng',q:q[0],o:q[1],un:1,why:q[2],goi,hw:p+'.pr'}));u.pr.s.forEach((s,i)=>cau(p+'.pr',i,s[0],s[1],goi));
  u.g.forEach((g,j)=>ng(`${p}.g${j}`,g,goi));
  u.wf.forEach((q,i)=>dat(`${p}.wf${i}`,{k:'ty',ask:'Cho dạng đúng của từ trong ngoặc',q:q[0],a:q[1],why:q[2],goi}));
  dat(p+'.ph',{k:'ph',t:u.c.t,ph:u.c.ph,goi});dat(p+'.cd',{k:'dlg',d:{t:u.c.t,vi:'Hội thoại mẫu',who:u.c.who||['A','B'],l:u.c.l,vo:u.c.vo},goi});hoi(p+'.cd',u.c.q,{goi});u.c.ph.forEach((s,i)=>cau(p+'.ph',i,s[0],s[1],goi));u.c.l.forEach((l,i)=>cau(p+'.cd',i,l[1],l[2],goi,(u.c.vo||[0,1])[l[0]]));
  dat(p+'.r',{k:'rd',r:u.r,goi});hoi(p+'.r',u.r.q,{goi,ctx:p+'.r'});
  dat(p+'.sp',{k:'talk',s:u.sp,goi});u.sp.m.forEach((s,i)=>cau(p+'.sp',i,s[0],s[1],goi));
  dat(p+'.ls',{k:'dlg',nghe:1,d:{...u.ls,l:u.ls.l.map(l=>[l[0],l[1],l[2]||''])},goi});hoi(p+'.ls',u.ls.q,{goi,nghe2:p+'.ls'});u.ls.l.forEach((l,i)=>cau(p+'.ls',i,l[1],l[2]||'',goi,(u.ls.vo||[0,1])[l[0]]));
  dat(p+'.wr',{k:'wr',w:u.wr,goi});
  u.cz.q.forEach((q,i)=>dat(`${p}.cz.q${i}`,{k:'mc',ask:`Chọn từ cho chỗ trống (${i+1})`,cz:u.cz.t,ci:i,o:q[0],why:q[1],goi}));
  (u.r2||[]).forEach((r,j)=>{dat(`${p}.r2${j}`,{k:'rd',r,goi});hoi(`${p}.r2${j}`,r.q,{goi,ctx:`${p}.r2${j}`})});
  (u.ls2||[]).forEach((r,j)=>{dat(`${p}.l2${j}`,{k:'dlg',nghe:1,d:r,goi});hoi(`${p}.l2${j}`,r.q,{goi,nghe2:`${p}.l2${j}`})});
  (u.qa||[]).forEach((q,i)=>dat(`${p}.qa${i}`,{k:'qa',q:q[0],vi:q[1],m:q[2],mv:q[3],goi}));
 });
 NEN.forEach(g=>ng('n.'+g.k,g,'nen'));
 BIEN.forEach((b,i)=>dat('b.q'+i,{k:'mc',ask:'Đọc rồi chọn câu trả lời đúng',bien:[b[0],b[1]],q:b[3],o:b[4],why:`${b[5]} Nghĩa: ${b[2]}`,goi:'nen'}));
 XEP.forEach((x,i)=>{const r=hat('xep'+i);r();r();r();const n=x[1].length,dau=/thư/.test(x[0])&&n>5;/* thư: lời chào và chữ kí giữ nguyên chỗ */
  const giua=[...Array(n).keys()].slice(dau?1:0,dau?-1:n),hv=layCo(giua,giua.length,r);if(hv.every((v,j)=>v===giua[j]))hv.reverse();const chu=Object.fromEntries(hv.map((v,j)=>[v,'abcdef'[j]])),viet=L=>L.map(v=>chu[v]).join(' – '),O=new Set([viet(giua)]);
  /* đáp án nhiễu gần đúng: đổi chỗ hai câu liền nhau, để không đoán được từ câu đầu */
  for(const z of[1,giua.length-2]){const y=[...giua];[y[z],y[z+1]]=[y[z+1],y[z]];O.add(viet(y))}
  for(let z=0;O.size<4&&z<200;z++)O.add(viet(layCo(giua,giua.length,r)));
  dat('x.q'+i,{k:'mc',ask:`Chọn thứ tự đúng để thành ${x[0]}`,xep:{dau:dau?x[1][0]:'',cuoi:dau?x[1][n-1]:'',l:hv.map(v=>x[1][v])},q:'',o:[...O],why:x[2],goi:'nen'})});
 VLG.forEach(v=>{const p='v.'+v.k;tu(p,v.w,'vl');if(v.l)dat(p+'.d',{k:'dlg',d:{t:v.t,vi:v.vi,who:v.who,l:v.l,vo:v.vo},goi:'vl'});else dat(p+'.d',{k:'rd',r:{t:v.t,p:v.p},goi:'vl'});hoi(p+'.d',v.q,{goi:'vl',ctx:p+'.d'});v.s.forEach((s,i)=>cau(p+'.s',i,s[0],s[1],'vl'));v.w.forEach((w,i)=>cau(`${p}.w${i}`,0,w[4],w[5],'vl'))});
}
const co=(...L)=>L.flat().filter(k=>R0.has(k));
const day=(p,n,a=0)=>Array.from({length:n},(_,i)=>p+(a+i)).filter(k=>R0.has(k));
/* Câu xếp/chép lấy từ một nhóm câu, mỗi lần học lấy câu khác nhau */
const nhat=(mau,n)=>lay([...R0.keys()].filter(k=>mau.test(k)),n);

/* ---------- 7 bài của mỗi Unit, đặt tên như SGK ---------- */
const TENB=[['Getting Started','Từ mới và hội thoại mở đầu','listen'],['A Closer Look 1','Từ vựng và phát âm','speak'],['A Closer Look 2','Ngữ pháp','write'],['Communication','Giao tiếp hằng ngày','boss'],['Skills 1','Đọc và nói','read'],['Skills 2','Nghe và viết','listen'],['Looking Back','Ôn cả Unit','win']];
function onTu(p,a,n){/* học n từ, xen câu hỏi để nhớ ngay */const o=[];for(let i=a;i<a+n;i+=3){const b=[i,i+1,i+2].filter(x=>x<a+n&&R0.has(`${p}.w${x}`));o.push(...b.map(x=>`${p}.w${x}`));o.push(...xao(b).map((x,j)=>`${p}.w${x}~${['m','l','e'][j%3]}`))}
 const all=Array.from({length:n},(_,i)=>a+i).filter(x=>R0.has(`${p}.w${x}`));o.push(...co(lay(all,3).map(x=>`${p}.w${x}~g`)),...lay(all,2).map(x=>`${p}.w${x}~t`));return o}
function baiUnit(u,d){const p=u.id,P=[],ph=(t,...k)=>{k=co(...k);if(k.length)P.push({t,k})};
 if(d===1){ph('Từ mới',onTu(p,0,6));ph('Hội thoại',p+'.d',day(p+'.d.q',5));ph('Luyện câu',nhat(RegExp(`^${p}\\.(d|w[0-5])\\.o`),3),nhat(RegExp(`^${p}\\.d\\.c`),1));ph('Nói theo',nhat(RegExp(`^${p}\\.d\\.s`),3))}
 if(d===2){ph('Từ mới',onTu(p,6,6));ph('Phát âm',p+'.pr',day(p+'.pr.q',4),day(p+'.pr.s',4));ph('Dạng của từ',day(p+'.wf',5));ph('Luyện câu',nhat(RegExp(`^${p}\\.w([6-9]|1[01])\\.o`),2),nhat(RegExp(`^${p}\\.(pr|w([6-9]|1[01]))\\.c`),1))}
 if(d===3)u.g.forEach((g,j)=>{const q=`${p}.g${j}`;ph(j?'Ngữ pháp 2':'Ngữ pháp 1',q,day(q+'.mc',5));ph(j?'Luyện tập 2':'Luyện tập 1',day(q+'.ty',4),day(q+'.er',1),day(q+'.rw',3))});
 if(d===4){ph('Từ mới',onTu(p,12,6));ph('Mẫu câu',p+'.ph',p+'.cd',day(p+'.cd.q',5));ph('Luyện câu',nhat(RegExp(`^${p}\\.(cd|w1[2-7])\\.o`),2),nhat(RegExp(`^${p}\\.(cd|ph)\\.c`),2));ph('Nói theo',nhat(RegExp(`^${p}\\.(cd|ph)\\.s`),3))}
 if(d===5){ph('Đọc',p+'.r',day(p+'.r.q',6));(u.r2||[]).forEach((_,j)=>ph('Đọc thêm',`${p}.r2${j}`,day(`${p}.r2${j}.q`,6)));ph('Nói',day(p+'.qa',4),day(p+'.sp.s',4),p+'.sp')}
 if(d===6){ph('Nghe',p+'.ls',day(p+'.ls.q',6));(u.ls2||[]).forEach((_,j)=>ph('Nghe thêm',`${p}.l2${j}`,day(`${p}.l2${j}.q`,6)));ph('Chép chính tả',nhat(RegExp(`^${p}\\.ls\\.c`),3));ph('Viết',p+'.wr')}
 if(d===7){const a=n=>lay([...Array(18).keys()],n);ph('Từ vựng',co(a(5).map((i,j)=>`${p}.w${i}~${'mgetl'[j]}`)),nhat(RegExp(`^${p}\\.w\\d+~g$`),2));ph('Ngữ pháp',nhat(RegExp(`^${p}\\.g\\d\\.mc`),4),nhat(RegExp(`^${p}\\.g\\d\\.(ty|er)`),2),nhat(RegExp(`^${p}\\.g\\d\\.rw`),2));ph('Điền đoạn văn',day(p+'.cz.q',5));ph('Phát âm',day(p+'.pr.q',4))}
 return{id:`${p}.${d}`,t:TENB[d-1][0],vi:TENB[d-1][1],sub:`Unit ${u.n}: ${u.t}`,bird:TENB[d-1][2],P,goi:u.goi,hoc:moTa(u,d),the:d===1?day(p+'.w',6):d===2?day(p+'.w',6,6):d===4?day(p+'.w',6,12):[]}}
const moTa=(u,d)=>[`Biết 6 từ về chủ đề ${u.vi.toLowerCase()} và hiểu hội thoại “${u.d.t}”.`,`Biết thêm 6 từ, đọc đúng: ${u.pr.t.toLowerCase().replace(/^phát âm /,'')}.`,`Dùng được: ${u.g.map(g=>g.t).join('; ')}.`,`Biết thêm 6 từ và các câu dùng để ${u.c.t[0].toLowerCase()+u.c.t.slice(1)}.`,`Đọc hiểu bài “${u.r.t}” và nói được về chủ đề này.`,`Nghe hiểu “${u.ls.t}” và viết được một đoạn văn ngắn.`,'Ôn lại từ vựng, ngữ pháp, phát âm của cả Unit.'][d-1];
/* Tìm bài theo mã */
function BAI(id){let m;
 if(m=id.match(/^u(\d+)\.([1-7])$/))return baiUnit(UN[m[1]-1],+m[2]);
 if(m=id.match(/^n\.(\w+)$/)){const g=NEN.find(x=>x.k===m[1]);if(!g)return;const p='n.'+g.k,P=[{t:'Học',k:co(p,day(p+'.mc',9))},{t:'Luyện tập',k:co(day(p+'.ty',6),day(p+'.er',4),day(p+'.rw',8))}].filter(x=>x.k.length);return{id,t:g.t,vi:'Ngữ pháp nền',sub:'Ngữ pháp nền',bird:'write',P,goi:'nen',hoc:g.x,the:[]}}
 if(m=id.match(/^v\.(\w+)$/)){const v=VLG.find(x=>x.k===m[1]);if(!v)return;const p='v.'+v.k;return{id,t:v.t,vi:v.vi,sub:'Vĩnh Long quê mình',bird:v.ic==='think'||v.ic==='wave'||v.ic==='home'||v.ic==='bag'?'speak':v.ic,P:[{t:'Từ mới',k:onTu(p,0,6)},{t:v.l?'Hội thoại':'Bài đọc',k:co(p+'.d',day(p+'.d.q',5))},{t:'Nói',k:co(nhat(RegExp(`^v\\.${v.k}\\.(s|w\\d)\\.o`),2),day(p+'.s.s',4))}],goi:'vl',hoc:`Kể được cho khách nước ngoài nghe về: ${v.vi}.`,the:day(p+'.w',6)}}
}
const DSU=()=>UN.flatMap(u=>[1,2,3,4,5,6,7].map(d=>`${u.id}.${d}`));
const tiep=()=>DSU().find(k=>!S.done[k]);

/* ---------- Đề kiểm tra: lấy ngẫu nhiên từ kho câu, mỗi lần một đề khác ---------- */
const DE={...Object.fromEntries(Array.from({length:12},(_,i)=>['t'+(i+1),{t:`Kiểm tra 15 phút, Unit ${i+1}`,u:[i+1],ph:15}])),
 g1:{t:'Giữa học kì 1',s:'Unit 1 đến 3',u:[1,2,3],ph:60},c1:{t:'Cuối học kì 1',s:'Unit 1 đến 6',u:[1,2,3,4,5,6],ph:60},g2:{t:'Giữa học kì 2',s:'Unit 7 đến 9',u:[7,8,9],ph:60},c2:{t:'Cuối học kì 2',s:'Unit 7 đến 12',u:[7,8,9,10,11,12],ph:60},cn:{t:'Ôn cả năm, thi vào 10',s:'Cả 12 Unit và ngữ pháp nền',u:[1,2,3,4,5,6,7,8,9,10,11,12],ph:60,nen:1}};
function raDe(id){const d=DE[id],V=`u(${d.u.join('|')})`,g=(s,n)=>nhat(RegExp(`^${V}\\.${s}$`),n),o=[],ph=(t,k)=>{if(k.length)o.push({t,k})};
 if(id[0]==='t'){ph('Từ vựng',g('w\\d+~g',4));ph('Phát âm',g('pr\\.q\\d',2));ph('Ngữ pháp',g('g\\d\\.mc\\d',4));ph('Viết',[...g('wf\\d',2),...g('g\\d\\.er\\d',1),...g('g\\d\\.rw\\d',2)])}
 else{const L=lay(d.u,4),[a,b,c,e]=[L[0],L[1]||L[0],L[2]||L[0],L[3]||L[0]],doc2=rnd(2);
  ph('Nghe',[...lay(day(`u${a}.ls.q`,5),4),...lay(day(`u${b}.l20.q`,5),4)]);ph('Phát âm, trọng âm',d.nen?[...g('pr\\.q\\d',2),...nhat(/^n\.pa\.mc/,2)]:g('pr\\.q\\d',4));
  ph('Từ vựng, ngữ pháp',[...g('w\\d+~g',2+doc2),...(d.nen?[...g('g\\d\\.mc\\d',3),...nhat(/^n\.(?!pa)\w+\.mc/,2)]:g('g\\d\\.mc\\d',5))]);ph('Giao tiếp, thông báo',[...g('cd\\.q\\d',2),...nhat(/^b\.q/,2)]);ph('Điền đoạn văn',day(`u${c}.cz.q`,5));ph('Đọc hiểu',day(`u${e}.r${doc2?'20':''}.q`,5));
  ph('Viết',[...nhat(/^x\.q/,1),...g('wf\\d',2),...g('g\\d\\.er\\d',1),...(d.nen?[...g('g\\d\\.rw\\d',1),...nhat(/^n\.\w+\.rw/,2)]:g('g\\d\\.rw\\d',3))])}
 return o}
