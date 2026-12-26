// Cập nhật mã và số KB của từng tệp trong index.html, và danh sách tệp lưu sẵn trong sw.js.
// Chạy sau mỗi lần sửa js/ hay data/:  node tools/goi.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};// giống hàm hash trong index.html
const walk=d=>fs.readdirSync(path.join(R,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):e.name.endsWith('.js')?[d+'/'+e.name]:[]);
let h=rd('index.html');const re=/\[\/\*FILES\*\/[\s\S]*?\/\*\/FILES\*\/\]/,list=[...h.match(re)[0].matchAll(/\['([^']+)'/g)].map(m=>m[1]),all=[...walk('js'),...walk('data')];
const miss=all.filter(f=>!list.includes(f)),gone=list.filter(f=>!all.includes(f));if(miss.length||gone.length){console.error('FILES trong index.html thiếu:',miss,'thừa:',gone);process.exit(1)}
h=h.replace(re,()=>`[/*FILES*/\n${list.map(f=>{const s=rd(f);return`['${f}','${hash(s)}',${Math.max(1,Math.round(s.length/1024))}]`}).join(',\n')}/*/FILES*/]`);fs.writeFileSync(path.join(R,'index.html'),h);
const w=rd('sw.js').replace(/LIST=\[[^\]]*\]/,()=>`LIST=${JSON.stringify(['./','icon.svg','index.html','tien-do.html','icon.png','sao-luu.js','manifest.json','css/app.css','css/vit.css',...list]).replace(/,/g,', ')}`);fs.writeFileSync(path.join(R,'sw.js'),w);
console.log(`Xong: ${list.length} tệp`);
