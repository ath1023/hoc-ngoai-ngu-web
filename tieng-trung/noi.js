/* Nối các âm rời thành một từ nghe liền như khi nói (khoá '@ni3+men5'). Dùng trong joinw của index.html.
   Âm rời được thu đọc chậm, đủ dài; dán thẳng vào nhau thì nghe rời rạc. Ở đây: âm không đứng cuối ngắn lại, thanh 3 đứng trước
   chỉ còn nửa thấp, thanh nhẹ ngắn, nhỏ và đổi cao độ theo âm trước, chỗ nối không còn khoảng lặng.
   NOI.join([Float32Array...], ['ni3','men5'], sr) -> Float32Array. Đổi dài và cao độ bằng cách xếp lại từng chu kỳ giọng (PSOLA). */
const NOI=(()=>{
const med=a=>{const b=[...a].sort((x,y)=>x-y);return b[b.length>>1]};
// Cao độ mỗi 5 ms: 0 là không có giọng
function pitch(x,sr){const H=sr*.005|0,lo=sr/420|0,hi=sr/75|0,W=hi,n=Math.max(0,Math.floor((x.length-W-hi)/H)),f=new Float32Array(n);let mx=0;const e=[];
 for(let k=0;k<n;k++){let s=0;for(let i=0;i<W;i++)s+=x[k*H+i]**2;e.push(s);mx=Math.max(mx,s)}
 for(let k=0;k<n;k++){if(e[k]<mx*.004)continue;const o=k*H,r=new Float32Array(hi+1);let b=0;
  for(let l=lo;l<=hi;l++){let s=0,q=0;for(let i=0;i<W;i+=2){s+=x[o+i]*x[o+i+l];q+=x[o+i+l]**2}r[l]=s/Math.sqrt(e[k]/2*q+1e-9);b=Math.max(b,r[l])}
  if(b<.55)continue;for(let l=lo+1;l<hi;l++)if(r[l]>b*.88&&r[l]>=r[l-1]&&r[l]>=r[l+1]){f[k]=sr/l;break}}
 return{f,H}}
function syl(x,sr){let m=0;for(const v of x)m=Math.max(m,Math.abs(v));let i=0,j=x.length-1;while(i<j&&Math.abs(x[i])<m*.015)i++;while(j>i&&Math.abs(x[j])<m*.03)j--;i=Math.max(0,i-(sr*.008|0));
 const D=sr>3e4?2:1,xd=D>1?Float32Array.from({length:x.length>>1},(_,k)=>(x[2*k]+x[2*k+1])/2):x,P=pitch(xd,sr/D),f=P.f,H=P.H*D,v=[];f.forEach((q,k)=>q&&k*H>=i-H*2&&k*H<=j&&v.push(k));if(v.length<12)return null;
 // bỏ mẩu lẻ ở hai đầu, nối khoảng khàn ở giữa, làm mượt
 let a=0,b=v.length-1;while(a<b&&v[Math.min(b,a+4)]-v[a]>6)a++;while(b>a&&v[b]-v[Math.max(a,b-4)]>6)b--;const g=[],A=v[a],B=v[b];for(let k=A;k<=B;k++)if(f[k])g[k-A]=f[k];else{let p=k,q=k;while(!f[p])p--;while(!f[q])q++;g[k-A]=f[p]+(f[q]-f[p])*(k-p)/(q-p)}
 const c=med(g),h=g.map(q=>q>c*1.7?q/2:q<c*.42?q*2:q),s=h.map((_,k)=>med(h.slice(Math.max(0,k-3),k+4)));
 // vài khung sát hai đầu hay đo nhầm: kéo về giá trị ngay bên trong
 const E=Math.min(6,s.length>>2);for(let k=E-1;k>=0;k--)if(Math.abs(Math.log(s[k]/s[k+1]))>.05)s[k]=s[k+1];for(let k=s.length-E;k<s.length;k++)if(Math.abs(Math.log(s[k]/s[k-1]))>.05)s[k]=s[k-1];
 return{x,i,j,a:Math.max(i,A*H),b:Math.min(j,B*H+(sr/s.at(-1)|0)),f:s,at:p=>{const k=Math.max(0,Math.min(s.length-1.001,(p-A*H)/H)),q=k|0;return s[q]+(s[q+1]-s[q])*(k-q)}}}
function marks(s,sr){const o=[];let p=s.a,T=sr/s.at(p),b=p;for(let q=p;q<p+T;q++)if(s.x[q]>s.x[b])b=q;p=b;while(p<s.b){o.push(p);T=sr/s.at(p);let c=p+T|0,w=T*.18|0,z=c;for(let q=c-w;q<=c+w;q++)if((s.x[q]||0)>(s.x[z]||0))z=q;p=Math.max(p+(T*.6|0),z)}return o}
// đoạn có giọng từ p0 đến p1 của âm gốc, đọc lại trong len mẫu với cao độ F(u), u 0-1
function voiced(s,sr,p0,p1,len,F){const M=marks(s,sr),pad=sr/70|0,y=new Float32Array(len+pad*2),w=new Float32Array(len+pad*2);let k=0;
 for(let t=0;t<len;){const u=t/len,p=p0+(p1-p0)*u;while(k<M.length-1&&Math.abs(M[k+1]-p)<=Math.abs(M[k]-p))k++;const m=M[k],T=sr/s.at(m),R=T|0,f=F(u,p);
  for(let i=-R;i<=R;i++){const q=.5+.5*Math.cos(Math.PI*i/R),z=t+pad+i|0;y[z]+=(s.x[m+i]||0)*q;w[z]+=q}t+=sr/f}
 for(let i=0;i<y.length;i++)if(w[i]>.02)y[i]/=Math.max(w[i],.5);return y.subarray(pad,pad+len)}
const LEN={1:.82,2:.85,3:1.1,4:1,5:.55},END={1:.9,2:.95,3:.9,4:.95,5:.62};
// thanh nhẹ: vị trí trong quãng giọng (0 thấp nhất, 1 cao nhất) lúc đầu và lúc cuối, theo thanh đứng trước
const NEU={1:[.5,.15],2:[.6,.25],3:[.55,.4],4:[.3,.02]};
function join(xs,ks,sr,rng){const ts=ks.map(k=>+(k.match(/\d/)||[5])[0]),S=xs.map(x=>syl(x,sr));if(S.some(s=>!s))return null;const[lo,hi]=rng||[145,305],P=[];let pf=0,full=1;
 S.forEach((s,i)=>{const t=ts[i],last=i===S.length-1;let p0=s.a,p1=s.b,d=last?END[t]:LEN[t];
  if(t===3&&!last){let k=0;const f=s.f;for(let q=0;q<f.length;q++)if(f[q]<f[k])k=q;k=Math.max(f.length*.4,Math.min(k,f.length*.6));p1=s.a+(s.b-s.a)*k/f.length}
  const len=(p1-p0)*d|0,B=t===5?.35:.18,n=NEU[full],fr=pf,put=v=>lo*(hi/lo)**v,on=s.a-s.i,linked=i&&/^[mnlrywaeo]/.test(ks[i]);
  const F=(u,p)=>{let f=t===5?put(n[0]+(n[1]-n[0])*u):s.at(p);if(linked&&u<B)f=fr*(f/fr)**(.5-.5*Math.cos(Math.PI*u/B));return f};
  const v=voiced(s,sr,p0,p1,len,F),g=t===5?.62:last?.95:1,on2=t===5&&/^[zcsjqxhf]/.test(ks[i])?on*.8|0:on,tail=last?Math.min(s.j-s.b,sr*.04|0):0,y=new Float32Array(on2+len+Math.max(0,tail));
  for(let q=0;q<on2;q++)y[q]=s.x[s.a-on2+q]*g;for(let q=0;q<len;q++)y[on2+q]=v[q]*g;for(let q=0;q<tail;q++)y[on2+len+q]=s.x[s.b+q]*g*(1-q/tail)**2;
  const rel=sr*(last?.05:.02)|0;for(let q=0;q<rel&&q<len;q++)y[on2+len-1-q]*=last?.35+.65*q/rel:q/rel;if(last)for(let q=0;q<tail;q++)y[on2+len+q]*=.35;
  const at=sr*(linked?.02:.003)|0;for(let q=0;q<at;q++)y[q]*=q/at;
  pf=F(1,p1);if(t<5)full=t;P.push({y,gap:!i?0:linked?-sr*.02|0:sr*(/^[bdgptkzcjq]/.test(ks[i])?.03:.008)|0,a:0})});
 let n=0;for(const p of P){p.a=Math.max(0,n+p.gap);n=p.a+p.y.length}const o=new Float32Array(n);for(const p of P)for(let i=0;i<p.y.length;i++)o[p.a+i]+=p.y[i];return o}
return{join,syl,pitch,voiced}})();
if(typeof module!=='undefined')module.exports=NOI;
