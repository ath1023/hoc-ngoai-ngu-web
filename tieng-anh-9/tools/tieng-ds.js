// In ra danh sách câu cần giọng đọc: {goi:[[khoá,giọng,câu]...]}
const {UN,NEN,BQT,VLG,AM}=require('./nap.js'),{sach,khoa}=require('../js/sach.js');
const P={},S=new Set();
const add=(p,t,v=0)=>{const c=sach(t);if(!/[a-z]/i.test(c))return;const k=khoa(t,v);if(S.has(k))return;S.add(k);(P[p]=P[p]||[]).push([k,v,c])};
const vn=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const gr=(p,g)=>g.b.forEach(b=>b[2].forEach(e=>{if(!vn.test(e[0])&&!/[→↔·]/.test(e[0]))add(p,e[0])}));
for(const u of UN){const p='u'+String(u.n).padStart(2,'0');
 u.w.forEach(w=>{add(p,w[0]);add(p,w[4])});
 const hv=o=>o.vo||[0,1];
 u.d.l.forEach(l=>add(p,l[1],hv(u.d)[l[0]]));
 u.pr.g.forEach(g=>g[2].forEach(w=>add(p,w)));u.pr.s.forEach(s=>add(p,s[0]));
 u.pr.q.forEach(q=>q[1].forEach(o=>{if(!vn.test(o))add(p,o)}));
 u.g.forEach(g=>gr(p,g));
 u.c.ph.forEach(x=>add(p,x[0]));u.c.l.forEach(l=>add(p,l[1],hv(u.c)[l[0]]));
 u.r.p.forEach(x=>add(p,x[0]));u.sp.m.forEach(x=>add(p,x[0]));
 u.ls.l.forEach(l=>add(p,l[1],hv(u.ls)[l[0]]));
 (u.ls2||[]).forEach(o=>o.l.forEach(l=>add(p,l[1],hv(o)[l[0]])));
 (u.r2||[]).forEach(o=>o.p.forEach(x=>add(p,x[0])));
 (u.qa||[]).forEach(x=>{add(p,x[0],1);add(p,x[2])});add(p,u.wr.m);
}
NEN.forEach(g=>gr('nen',g));BQT.forEach(b=>{add('nen',b[0]);add('nen',b.slice(0,3).map(x=>x.replace('/',' or ')).join(', '))});
AM.forEach(n=>n[1].forEach(a=>a[1].forEach(w=>add('nen',w))));
VLG.forEach(v=>{v.w.forEach(w=>{add('vl',w[0]);add('vl',w[4])});(v.l||[]).forEach(l=>add('vl',l[1],(v.vo||[0,1])[l[0]]));(v.p||[]).forEach(x=>add('vl',x[0]));v.s.forEach(x=>add('vl',x[0]))});
if(require.main===module)process.stdout.write(JSON.stringify(P));module.exports=P;
