/* 4 đáp án cùng một giọng với nút phát. Bản thu ở nút phát được giữ nguyên, chỉ âm khác đáp án đúng mới đổi:
   - khác thanh: đọc lại chính âm đó theo đường thanh chuẩn của giọng ấy (CV, lấy từ các bản thu đúng thanh);
   - khác âm, hoặc âm gốc đổi thanh nghe không rõ: lấy âm đó từ từ khác do cùng người đọc.
   Dữ liệu ở cung-data.js đã lọc bằng tools/cung/; chỉ lựa chọn đạt mới có trong đó. Đổi tiếng của từ hay câu nào thì phải chạy lại.
   Tiếng vào, ra đều 24 kHz. Mốc cắt tính từ chỗ bắt đầu có tiếng, để không lệch khi trình duyệt chừa khoảng lặng đầu khác nhau. */
const CUNG=(()=>{
const N=typeof NOI!=='undefined'?NOI:require('./noi.js'),SR=24000,U=60; // mốc cắt theo đơn vị 60 mẫu (2,5 ms)
const cl=(v,a,b)=>v<a?a:v>b?b:v,mean=a=>a.reduce((p,q)=>p+q,0)/a.length,med=a=>{const z=[...a].sort((p,q)=>p-q);return z[z.length>>1]};
const onset=x=>{let m=0;for(const v of x)m=Math.max(m,Math.abs(v));let i=0;while(Math.abs(x[i])<m*.05)i++;return i};
const surf=ts=>ts.map((t,i)=>t===3&&ts[i+1]===3?2:t);
const shape=(s,n=10)=>Array.from({length:n},(_,k)=>{const a=s.f.length*k/n|0,b=Math.max(a+1,s.f.length*(k+1)/n|0);return Math.log2(med(s.f.slice(a,b)))});
const env=(s,n=10)=>Array.from({length:n},(_,k)=>{const a=s.a+(s.b-s.a)*k/n|0,b=s.a+(s.b-s.a)*(k+1)/n|0;let e=0;for(let i=a;i<b;i++)e+=s.x[i]**2;return Math.sqrt(e/(b-a)+1e-9)});
const ip=(a,u)=>{const z=Math.max(0,Math.min(a.length-1.0001,u*a.length-.5)),q=z|0;return a[q]+(a[q+1]-a[q])*(z-q)};
// Đọc lại một âm: F đường cao độ (log2 Hz), d độ dài, G độ to
function re(x,F,d,G,last){const s=N.syl(x,SR);if(!s)return null;const len=(s.b-s.a)*d|0,v=N.voiced(s,SR,s.a,s.b,len,u=>2**ip(F,u));for(let i=0;i<len;i++)v[i]*=ip(G,i/len);
 const pre=x.subarray(0,s.a),post=last?new Float32Array(0):x.subarray(s.b),y=new Float32Array(pre.length+len+post.length);y.set(pre);y.set(v,pre.length);const g0=G[0],g1=G.at(-1),q=SR*.02|0;
 for(let i=0;i<q&&i<pre.length;i++)y[pre.length-1-i]*=g0+(1-g0)*i/q;for(let i=0;i<post.length;i++)y[pre.length+len+i]=post[i]*(i<q?g1+(1-g1)*i/q:1);if(last){const r=SR*.05|0;for(let i=0;i<r&&i<len;i++)y[y.length-1-i]*=i/r}return y}
function cat(ps){const c=SR*.004|0;let n=0;for(const p of ps)n+=p.length;n-=c*(ps.length-1);const o=new Float32Array(n);let p=0;ps.forEach((y,j)=>{for(let i=0;i<y.length;i++){let g=1;if(j&&i<c)g=i/c;if(j<ps.length-1&&i>=y.length-c)g=(y.length-i)/c;o[p+i]+=y[i]*g}p+=y.length-c});return o}
// Chỗ cắt giữa hai âm: nơi nhỏ tiếng nhất giữa hai vần. s: kết quả của THANH.grade
const cuts=(x,s)=>{const H=SR*.0025|0,W=SR*.0125|0,e=i=>{let v=0;for(let j=Math.max(0,i-W);j<Math.min(x.length,i+W);j++)v+=x[j]*x[j];return v},c=[0],F=SR/100;
 for(let i=1;i<s.length;i++){const lo=Math.max(s[i-1].a*F+(s[i-1].b-s[i-1].a)*F*.6,s[i].o*F-.05*SR),hi=Math.max(lo+H*2,s[i].a*F+.02*SR);let b=lo,m=1e9;for(let q=lo;q<=hi;q+=H){const v=e(q|0);if(v<m){m=v;b=q}}c.push(b|0)}c.push(x.length);return c};
// Đường thanh mẫu: g giọng, thanh, vị trí (z cuối, a trước âm khác), thanh đứng cạnh. ts.nx: thanh đứng ngay sau từ khi từ nằm trong câu
const key=(cv,g,ts,i)=>{const t=ts[i],z=i===ts.length-1&&!ts.nx,n=ts[i+1]??ts.nx,o=t===5?[ts[i-1],3,1]:z?['']:[n===1||n===4?'h':n===5?'0':'l','l','h'];for(const c of o){const k=cv[g+t+(z?'z':'a')+c];if(k&&k.n>=9)return k}return cv[g+(t===5?'5z4':t+(z?'z':'al'))]};
// W {x,sg,t}: bản thu ở nút phát. pl[i]: 0 giữ nguyên, hoặc {w,j} lấy âm j của bản w. t1: thanh cần đọc
function build(W,pl,t1,cv,g){t1.nx=W.t.nx;const n=W.t.length,cut=(w,j)=>w.x.subarray(w.sg[j],w.sg[j+1]),ref=W.t.map((_,i)=>N.syl(cut(W,i),SR));if(ref.some(s=>!s))return null;
 const df=(w,j,s)=>{const k=key(cv,g,w.t,j);return mean(shape(s).slice(2,8).map((v,q)=>v-k.f[q+2]))},R=W.r||.12,d0=cl(mean(ref.map((s,i)=>df(W,i,s))),-R,R),top=(y,s)=>Math.max(...env({x:y,a:s.a,b:s.b})),out=[];
 for(let i=0;i<n;i++){const p=pl[i];if(!p){out.push(cut(W,i));continue}const y=cut(p.w,p.j),s=p.w===W?ref[p.j]:N.syl(y,SR);if(!s)return null;const last=i===n-1&&!W.t.nx,dl=p.j===p.w.t.length-1,a=key(cv,g,p.w.t,p.j),b=key(cv,g,t1,i);let z;
  if(p.w!==W&&a===b&&Math.abs(df(p.w,p.j,s)-d0)<.09)z=Float32Array.from(y);else{z=re(y,b.f.map(v=>v+d0),cl(b.d/a.d*Math.sqrt(a.d/((s.b-s.a)/SR)),.6,1.7),b.e.map((v,q)=>cl(v/a.e[q],.6,1.8)),last);if(!z)return null}
  if(p.w!==W){const q=N.syl(z,SR);if(!q)return null;const r=cl(top(cut(W,i),ref[i])*Math.max(...b.e)/Math.max(...key(cv,g,W.t,i).e)/top(z,q),.4,2.5);for(let k=0;k<z.length;k++)z[k]*=r;if(dl!==last&&!last)z=z.subarray(0,Math.min(z.length,q.j+(SR*.01|0)))}
  out.push(z)}
 return cat(out)}
const need=(t0,t1,i)=>t1[i]!==t0[i]||t1[i]===5&&i>0&&t1[i-1]!==t0[i-1];
// Từ nằm trong câu: chỉ đọc lại từ đó, phần còn lại của câu giữ nguyên. cv: đường thanh tính so với giọng trung bình của câu
function sent(x,sg,t0,t1,cv){const a=sg[0],b=sg.at(-1),c=Math.log2(med([...N.pitch(x,SR).f].filter(Boolean))),C=Object.fromEntries(Object.entries(cv).map(([k,v])=>[k,{...v,f:v.f.map(q=>q+c)}])),W={x:x.subarray(a,b),sg:sg.map(v=>v-a),t:t0,r:.3};
 const o=build(W,t0.map((_,i)=>need(t0,t1,i)?{w:W,j:i}:0),t1,C,'s');return o&&cat([x.subarray(0,a),o,x.subarray(b)].filter(v=>v.length>200))}

/* ---------- Dùng trong app ----------
   CG.w[từ]=[giọng,[mốc cắt],[[[khoá âm…],[nguồn…]]…],[khoá âm của bản thu…]], nguồn: 0 giữ nguyên | [từ khác hoặc '',âm thứ mấy]; CG.c[câu]=[vị trí từ,[mốc cắt],thanh đứng sau (0 là hết vế),thanh của từ,[thanh các lựa chọn…]]
   Khoá tiếng: '~w<số thứ tự>~<từ>' và '~c<số thứ tự>~<câu>' */
const rel=(x,m,z)=>{const o=onset(x);return m.map((v,i)=>v===-1?i?x.length:0:Math.max(0,Math.min(x.length,o+v*U)))};
const parse=k=>{const m=/^~([wc])(\d+)~([\s\S]+)$/.exec(k);return m&&{m:m[1],i:+m[2],h:m[3]}};
const has=k=>{const p=parse(k);return!!(p&&typeof CG!=='undefined'&&CG[p.m][p.h]?.[p.m==='w'?2:4][p.i])};
const srcs=k=>{const p=parse(k);return p.m==='c'?[p.h]:[p.h,...CG.w[p.h][2][p.i][1].filter(q=>q&&q[0]).map(q=>q[0])]};
const tn=ks=>surf(ks.map(q=>+q.match(/\d/)[0]));
// get(từ) trả về tiếng 24 kHz của bản thu
async function make(k,get){const p=parse(k);if(p.m==='c'){const[,m,nx,t0,os]=CG.c[p.h],x=await get(p.h),T0=surf([...t0].map(Number)),T1=surf([...os[p.i]].map(Number));T0.nx=T1.nx=nx;return sent(x,rel(x,m),T0,T1,CG.cs)}
 const mk=async h=>{const e=CG.w[h],x=await get(h);return{x,sg:rel(x,e[1]),t:tn(e[3])}},e=CG.w[p.h],[ks,pl]=e[2][p.i],W=await mk(p.h);return build(W,await Promise.all(pl.map(async q=>q&&{w:q[0]?await mk(q[0]):W,j:q[1]})),tn(ks),CG.cv,e[0])}
return{build,sent,cuts,onset,surf,shape,env,key,need,parse,has,srcs,make,U,SR}})();
if(typeof module!=='undefined')module.exports=CUNG;
