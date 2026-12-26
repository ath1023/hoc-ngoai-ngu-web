/* Chấm thanh điệu ngay trên máy: tiếng nói 8 kHz -> phổ mel và cao độ -> mạng nhỏ -> thanh của từng âm.
   Tiếng ghi âm chỉ nằm trong bộ nhớ của trang, không lưu và không gửi đi. */
const THANH=(()=>{
const SR=8000,HOP=80,NF=1024,WM=256,WP=480,NM=24,FLO=65,FHI=560;
const cos=new Float64Array(NF/2),sin=new Float64Array(NF/2),rev=new Uint16Array(NF);
for(let i=0;i<NF/2;i++){cos[i]=Math.cos(2*Math.PI*i/NF);sin[i]=-Math.sin(2*Math.PI*i/NF)}
for(let i=0,b=Math.log2(NF);i<NF;i++){let r=0;for(let j=0;j<b;j++)r|=(i>>j&1)<<(b-1-j);rev[i]=r}
function fft(re,im){for(let i=0;i<NF;i++){const j=rev[i];if(j>i){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let s=2;s<=NF;s*=2){const h=s/2,k=NF/s;for(let i=0;i<NF;i+=s)for(let j=0;j<h;j++){const c=cos[j*k],d=sin[j*k],a=i+j,b=a+h,x=re[b]*c-im[b]*d,y=re[b]*d+im[b]*c;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y}}}
const hann=n=>Float64Array.from({length:n},(_,i)=>.5-.5*Math.cos(2*Math.PI*(i+.5)/n)),hm=hann(WM),hp=hann(WP);
// Bộ lọc mel 80-3800 Hz
const mel=f=>1127*Math.log(1+f/700),imel=m=>700*(Math.exp(m/1127)-1),FB=[];
{const a=mel(80),b=mel(3800),e=Array.from({length:NM+2},(_,i)=>imel(a+(b-a)*i/(NM+1))*NF/SR);
 for(let m=0;m<NM;m++){const w=[];for(let k=Math.ceil(e[m]);k<=e[m+2];k++){const v=k<e[m+1]?(k-e[m])/(e[m+1]-e[m]):(e[m+2]-k)/(e[m+2]-e[m+1]);if(v>0)w.push([k,v])}FB.push(w)}}
// Tự tương quan của cửa sổ, để bù chỗ biên (cách của Boersma)
const T0=Math.floor(SR/FHI),T1=Math.ceil(SR/FLO)+1,rw=new Float64Array(T1+2);
for(let t=0;t<T1+2;t++){let s=0;for(let i=0;i+t<WP;i++)s+=hp[i]*hp[i+t];rw[t]=s}for(let t=T1+1;t>=0;t--)rw[t]/=rw[0];
const VT=.42,OC=.012,OJ=.45,VU=.18,NC=5;
// x: Float32Array 8 kHz. Trả về mel (T x 24), lf: log2 cao độ, vo: có thanh hay không, st: độ rõ
function feat(x){
 let hx=0,hy=0;const y=new Float64Array(x.length);for(let i=0;i<x.length;i++){hy=.96*(hy+x[i]-hx);hx=x[i];y[i]=hy}
 const T=Math.max(1,Math.floor(x.length/HOP)),M=new Float32Array(T*NM),re=new Float64Array(NF),im=new Float64Array(NF),pk=new Float64Array(T),C=[];
 for(let t=0;t<T;t++){const c=t*HOP+HOP/2;re.fill(0);im.fill(0);
  for(let i=0;i<WM;i++){const j=c-WM/2+i;re[i]=j>=0&&j<y.length?y[j]*hm[i]:0}fft(re,im);
  for(let m=0;m<NM;m++){let s=0;for(const[k,v]of FB[m])s+=v*(re[k]*re[k]+im[k]*im[k]);M[t*NM+m]=Math.log(s+1e-7)}
  re.fill(0);im.fill(0);let mu=0;for(let i=0;i<WP;i++){const j=c-WP/2+i;if(j>=0&&j<y.length)mu+=y[j]}mu/=WP;let p=0;
  for(let i=0;i<WP;i++){const j=c-WP/2+i,v=j>=0&&j<y.length?y[j]-mu:0;if(Math.abs(v)>p)p=Math.abs(v);re[i]=v*hp[i]}pk[t]=p;
  fft(re,im);for(let i=0;i<NF;i++){re[i]=re[i]*re[i]+im[i]*im[i];im[i]=0}fft(re,im);
  const r0=re[0]||1,r=q=>re[q]/r0/rw[q],cs=[];
  if(p>1e-5)for(let q=T0;q<T1;q++){const a=r(q-1),b=r(q),d=r(q+1);if(b>.2&&b>=a&&b>d){const z=a-2*b+d,o=z?Math.max(-.5,Math.min(.5,.5*(a-d)/z)):0,l=q+o,v=Math.min(1,b-.25*(a-d)*o);cs.push([Math.log2(SR/l),v-OC*Math.log2(FLO*l/SR),v])}}
  cs.sort((a,b)=>b[1]-a[1]);cs.length=Math.min(cs.length,NC);C.push(cs)}
 const gp=[...pk].sort((a,b)=>a-b)[Math.floor(T*.98)]||1e-9;
 // Viterbi: chọn đường cao độ liền mạch nhất
 let S=null;const B=[];for(let t=0;t<T;t++){const c=[[0,VT+Math.max(0,2-pk[t]/gp/(.03/(1+VT)))],...C[t]],n=[],b=[];
  for(let j=0;j<c.length;j++){let bs=-1e9,bi=0;if(!S)bs=0;else{const q=C[t-1];for(let i=0;i<S.length;i++){const u=i?q[i-1][0]:0,v=c[j][0],k=S[i]-(!u&&!v?0:!u||!v?VU:OJ*Math.abs(u-v));if(k>bs){bs=k;bi=i}}}n.push(bs+c[j][1]);b.push(bi)}
  S=n;B.push(b)}
 const lf=new Float32Array(T),vo=new Uint8Array(T),st=new Float32Array(T);let j=S.indexOf(Math.max(...S));
 for(let t=T-1;t>=0;t--){if(j){lf[t]=C[t][j-1][0];vo[t]=1;st[t]=C[t][j-1][2]}else st[t]=C[t][0]?.[2]||0;j=B[t][j]}
 return{T,mel:M,lf,vo,st}}
/* ---------- Mạng nhỏ: 10 lớp tích chập giãn, học từ hơn 200 giọng máy tiếng Trung và bản thu audio-cmn ---------- */
const D=30,clip=(v,a,b)=>v<a?a:v>b?b:v;
function prep(f,ref){const{T,mel:M,lf,vo,st}=f,X=new Float32Array(T*D),e=new Float32Array(T);for(let t=0;t<T;t++){let s=0;for(let m=0;m<NM;m++)s+=M[t*NM+m];e[t]=s/NM}
 const th=[...e].sort((a,b)=>a-b)[Math.floor((T-1)*.95)]-5,mu=new Float64Array(NM);let n=0;for(let t=0;t<T;t++)if(e[t]>th){n++;for(let m=0;m<NM;m++)mu[m]+=M[t*NM+m]}
 for(let t=0;t<T;t++)for(let m=0;m<NM;m++)X[t*D+m]=clip((M[t*NM+m]-mu[m]/n)/2,-4,4);
 const v=[];for(let t=0;t<T;t++)if(vo[t])v.push(t);const l=new Float32Array(T);let c=null;
 if(v.length>=3){c=v.reduce((a,t)=>a+lf[t],0)/v.length;for(let t=0,k=0;t<T;t++){while(k<v.length&&v[k]<t)k++;const b=v[Math.min(k,v.length-1)],a=v[Math.max(0,b===t?k:k-1)];l[t]=k>=v.length?lf[v.at(-1)]:b===t||a===b||a>t?lf[b]:lf[a]+(lf[b]-lf[a])*(t-a)/(b-a)}
  for(let t=0;t<T;t++){X[t*D+24]=clip((l[t]-c)*4,-6,6);if(ref!=null){X[t*D+25]=clip((l[t]-ref)*4,-6,6);X[t*D+26]=1}X[t*D+27]=clip((l[Math.min(T-1,t+2)]-l[Math.max(0,t-2)])*10,-6,6)}}
 for(let t=0;t<T;t++){X[t*D+28]=vo[t];X[t*D+29]=st[t]}return{X,l,c,e,th}}
let W=null;
// Trọng số: số nguyên 8 bit, mỗi cột có một hệ số
function load(j){const b=atob(j.w),q=new Int8Array(b.length);for(let i=0;i<q.length;i++)q[i]=b.charCodeAt(i);let o=0;const t={};for(const[k,sh,sc]of j.t){const n=sh.reduce((a,b)=>a*b,1),w=new Float32Array(n),c=sh.at(-1);for(let i=0;i<n;i++)w[i]=q[o+i]*sc[i%c];o+=n;t[k]=w}W={...j,p:t}}
function conv(x,T,ci,w,b,co,d){const K=5,y=new Float32Array(T*co);for(let t=0;t<T;t++){const yo=t*co;for(let k=0;k<K;k++){const u=t+(k-2)*d;if(u<0||u>=T)continue;for(let i=0;i<ci;i++){const v=x[u*ci+i];if(!v)continue;const wo=(k*ci+i)*co;for(let c=0;c<co;c++)y[yo+c]+=v*w[wo+c]}}for(let c=0;c<co;c++){const v=y[yo+c]+b[c];y[yo+c]=v>0?v:0}}return y}
function lin(x,T,ci,w,b,co){const y=new Float32Array(T*co);for(let t=0;t<T;t++)for(let c=0;c<co;c++){let s=b[c];for(let i=0;i<ci;i++)s+=x[t*ci+i]*w[i*co+c];y[t*co+c]=s}return y}
function fwd(X,T){const p=W.p,H=W.ch;let h=conv(X,T,D,p.i0,p.i1,H,1);W.dil.forEach((d,i)=>{const u=conv(h,T,H,p[`c${i}0`],p[`c${i}1`],H,d),g=p[`c${i}2`];for(let j=0;j<h.length;j++)h[j]+=u[j]*g[j%H]});return{ph:lin(h,T,H,p.ph0,p.ph1,W.np),to:lin(h,T,H,p.to0,p.to1,6)}}
/* ---------- Chấm một câu đã biết trước chữ ----------
   syl: ['ni3','hao3',…] theo thanh viết; cm: vị trí âm đứng trước dấu câu.
   Trả về {err} hoặc {s:[{e:[thanh chấp nhận],p:[5 xác suất],a,b}],fit,ref,l,hop} */
const want=(syl,cm=[])=>syl.map((y,i)=>{const t=+y.slice(-1);return t===3&&syl[i+1]?.slice(-1)==='3'&&!cm.includes(i)?[2,3]:[t]});
const LV=7;
function grade(x,syl,{ref=null,cm=[]}={}){
 const f=feat(x),T=f.T,nv=f.vo.reduce((a,b)=>a+b,0);if(nv<8+4*syl.length*.5)return{err:'im'};
 const q=prep(f,ref),{ph,to}=fwd(q.X,T),N=W.np;const lp=new Float32Array(T*N),mx=new Float32Array(T);
 for(let t=0;t<T;t++){let m=-1e9,s=0;for(let k=0;k<N;k++)m=Math.max(m,ph[t*N+k]);for(let k=0;k<N;k++)s+=Math.exp(ph[t*N+k]-m);const z=m+Math.log(s);for(let k=0;k<N;k++)lp[t*N+k]=ph[t*N+k]-z;mx[t]=m-z}
 for(let t=0,h=q.th+1.5;t<T;t++)if(f.vo[t]&&q.e[t]>h)lp[t*N]=-9; // đoạn to và có giọng không thể là khoảng lặng
 // Trạng thái: [lặng] đầu vần [lặng] đầu vần … [lặng]; vần dài ít nhất LV khung
 const st=[[0,-1,1]];syl.forEach((y,i)=>{const[a,b]=W.lex[y.slice(0,-1)];if(a)st.push([a,i,a===1?1:0]);for(let k=0;k<LV;k++)st.push([b,i,0,k===LV-1?1:0,1]);st.push([0,-1,1])});
 const n=st.length,LO=t=>j=>Math.max(-9,lp[t*N+st[j][0]]);let S=new Float32Array(n).fill(-1e9);const B=new Int16Array(T*n);
 const skip=j=>st[j][2];S[0]=LO(0)(0);{let j=1;S[1]=LO(0)(1);if(skip(1))S[2]=LO(0)(2)}
 for(let t=1;t<T;t++){const c=new Float32Array(n),g=LO(t);for(let j=0;j<n;j++){const self=st[j][4]&&!st[j][3]?-1e9:S[j];let bs=self,bi=j;for(let k=j-1,h=0;k>=0&&h<3;k--,h++){if(S[k]>bs){bs=S[k];bi=k}if(!skip(k))break}c[j]=bs+g(j);B[t*n+j]=bi}S=c}
 let j=S[n-1]>S[n-2]?n-1:n-2;const own=new Int16Array(T).fill(-1),fin=new Uint8Array(T);let sc=0,ns=0;const sf=syl.map(()=>[0,0]);for(let t=T-1;t>=0;t--){own[t]=st[j][1];fin[t]=st[j][4]||0;if(own[t]>=0){const v=Math.max(-6,lp[t*N+st[j][0]]-mx[t]);sc+=v;ns++;sf[own[t]][0]+=v;sf[own[t]][1]++}j=B[t*n+j]}
 const E=want(syl,cm),s=syl.map((y,i)=>{const z=[0,0,0,0,0];let w=0,a=T,b=0,v=0,o=T;for(let t=0;t<T;t++)if(own[t]===i&&!fin[t])o=Math.min(o,t);else if(own[t]===i){a=Math.min(a,t);b=t+1;v+=f.vo[t];const g=1/(1+Math.exp(-to[t*6+5]));w+=g;for(let c=0;c<5;c++)z[c]+=g*to[t*6+c]}
  for(let c=0;c<5;c++)z[c]/=w||1;const m=Math.max(...z),r=z.map(k=>Math.exp(k-m)),u=r.reduce((a,b)=>a+b,0);return{y,e:E[i],p:r.map(k=>k/u),o:Math.min(o,a),a,b,v,f:sf[i][0]/(sf[i][1]||1)}});
 return{s,fit:ns?sc/ns:-9,ref:q.c,l:q.l,vo:f.vo,T}}
// Kết luận cho một âm: w thanh cần, t thanh nghe ra, lv 2 đúng, 1 gần đúng, 0 sai, 3 thanh nhẹ. Chỉ báo sai khi máy khá chắc.
// Cặp 2-3 và thanh 4 nghe thành 3 dễ lẫn cả khi người Trung nói, nên cần chắc hơn; nghe thành thanh nhẹ thì chỉ là gần đúng
const BAD=.85,BADX=.97,SOFT={23:1,32:1,43:1},FIT=n=>n>2?-2.8:-4.5;
function judge(s){const pe=s.e.reduce((a,t)=>a+s.p[t-1],0),k=s.p.indexOf(Math.max(...s.p))+1,w=s.e[0]===5?5:s.e.includes(k)?k:s.e[0];return{w,t:k,lv:w===5?3:pe>=.5?2:k<5&&s.v>2&&s.b-s.a>LV&&s.f>-4.5&&1-pe>(SOFT[w*10+k]?BADX:BAD)?0:1}}
// Đổi tần số lấy mẫu về 8 kHz, có lọc thông thấp
function resample(x,sr){if(sr===SR)return x;const r=sr/SR,n=Math.floor(x.length/r),y=new Float32Array(n),fc=Math.min(1,1/r)*.95,H=Math.ceil(16*Math.max(1,r));
 for(let i=0;i<n;i++){const c=i*r,a=Math.max(0,Math.ceil(c-H)),b=Math.min(x.length-1,Math.floor(c+H));let s=0,w=0;for(let j=a;j<=b;j++){const u=(j-c),v=Math.PI*u*fc,k=(u?Math.sin(v)/v:1)*(.5+.5*Math.cos(Math.PI*u/H));s+=x[j]*k;w+=k}y[i]=s/w}return y}
// Âm có trong bảng của mạng hay không; bảng này nằm sẵn để biết trước khi tải mạng
const can=y=>y.length>0&&y.length<=24&&y.every(s=>/^[a-z]{1,6}[1-5]$/.test(s)&&(!W||W.lex[s.slice(0,-1)]));
return{SR,HOP,NM,FIT,feat,prep,load,fwd,grade,want,judge,resample,can,ready:()=>!!W}})();
if(typeof module!=='undefined')module.exports=THANH;
