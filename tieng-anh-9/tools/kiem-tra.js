// Kiểm tra dữ liệu bài học: đủ ô, đáp án hợp lệ, không trùng. Chạy: node tools/kiem-tra.js
const {UN,NEN,BQT,VLG}=require('./nap.js');let n=0;const loi=(...a)=>{n++;console.log('LỖI',...a)};
const vn=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const mc=(w,q)=>{if(q.length!==3)loi(w,'thiếu ô',q);if(q[1].length!==4)loi(w,'không đủ 4 lựa chọn',q[0]);if(new Set(q[1].map(x=>x.toLowerCase())).size!==q[1].length)loi(w,'lựa chọn trùng',q[0]);if(!q[2])loi(w,'thiếu giải thích',q[0])};
const ng=(w,g)=>{g.mc.forEach(q=>mc(w,q));(g.ty||[]).forEach(q=>{if((q[0].match(/___/g)||[]).length!==1)loi(w,'ty cần đúng 1 chỗ trống',q[0]);if(!q[1].length)loi(w,'ty thiếu đáp án',q[0])});(g.rw||[]).forEach(q=>{if(q.length!==4||!Array.isArray(q[2]))loi(w,'rw sai dạng',q[0]);if(q[2].some(a=>a.toLowerCase().startsWith(q[1].toLowerCase()+' ')))loi(w,'rw lặp phần đầu',q[0])});(g.er||[]).forEach(q=>{const c=(q[0].match(/\{/g)||[]).length;if(c<3||c>5||q[1]>=c)loi(w,'er sai',q[0],c)})};
const tu=(w,W)=>W.forEach(x=>{if(x.length!==6)loi(w,'từ thiếu ô',x[0]);if(!/\*[^*]+\*/.test(x[4]))loi(w,'ví dụ chưa đánh dấu',x[0]);if(vn.test(x[0]))loi(w,'từ có dấu Việt',x[0]);if(!vn.test(x[3])&&!/^[a-z ,()]+$/i.test(x[3]))loi(w,'nghĩa lạ',x[3]);if(W.filter(y=>y[3]===x[3]).length>1)loi(w,'nghĩa trùng',x[3])});
const all={};for(const u of UN){const w='U'+u.n;tu(w,u.w);if(u.w.length!==18)loi(w,'không đủ 18 từ',u.w.length);u.w.forEach(x=>{const k=x[0];if(all[k])console.log('trùng từ',k,all[k],w);all[k]=w});
 [u.d.q,u.pr.q,u.c.q,u.r.q,u.ls.q].flat().forEach(q=>mc(w,q));u.g.forEach(g=>ng(w+' '+g.t,g));u.cz.q.forEach(q=>mc(w,['cz',...q]));if((u.cz.t.match(/\(\d\) ___/g)||[]).length!==u.cz.q.length)loi(w,'cz lệch số chỗ trống');
 (u.r2||[]).concat(u.ls2||[]).forEach(r=>r.q.forEach(q=>mc(w,q)));
 const c=(u.wr.m.match(/[\w'’-]+/g)||[]).length;if(c<75||c>140)console.log(w,'bài mẫu',c,'từ');
 u.wf.forEach(q=>{if(!/\([A-Z]+\)/.test(q[0]))loi(w,'wf thiếu từ gốc',q[0])});
 u.d.l.forEach(l=>{if(l.length!==3)loi(w,'d.l',l)});u.c.l.forEach(l=>{if(l.length!==3)loi(w,'c.l',l)})}
NEN.forEach(g=>ng(g.t,g));VLG.forEach(v=>{tu(v.k,v.w);v.q.forEach(q=>mc(v.k,q))});BQT.forEach(b=>b.length!==4&&loi('bqt',b));
const {BIEN,XEP}=require('./nap.js');BIEN.forEach(b=>{if(b.length!==6||!vn.test(b[2]))loi('biển',b[1]);mc('biển',b.slice(3))});XEP.forEach(x=>{if(x.length!==3||x[1].length<4||new Set(x[1]).size!==x[1].length)loi('xếp',x[1])});
/* Đáp án đúng không nên lộ vì luôn dài nhất */
let dai=0,t=0;for(const u of UN)for(const q of [u.r.q,u.ls.q,u.d.q].flat()){t++;if(q[1].slice(1).every(o=>o.length<q[1][0].length*.72))dai++}console.log('đáp án dài hẳn:',dai+'/'+t);
/* iPhone cũ (dưới iOS 16.4) không hiểu lookbehind: cả tệp sẽ không chạy */
const fs=require('fs'),P=require('path').join(__dirname,'..');for(const d of['js','data'])for(const f of fs.readdirSync(P+'/'+d))if(f.endsWith('.js')&&/\(\?<[!=]/.test(fs.readFileSync(`${P}/${d}/${f}`,'utf8')))loi(f,'có lookbehind, iPhone cũ không chạy');
console.log(n?n+' lỗi':'Dữ liệu ổn');process.exit(n?1:0);
