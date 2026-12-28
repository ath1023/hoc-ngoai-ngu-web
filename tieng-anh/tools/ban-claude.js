// Dựng bản chạy trong Claude từ bản web:  node tools/ban-claude.js <thư mục ra>
// Khác bản web: không có tệp cài app, tệp sao lưu và sw.js, vì trong Claude tiến độ lưu theo tài khoản. Tệp tiếng (a2, a3) không đổi nên không chép.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),O=process.argv[2];if(!O||fs.existsSync(O)&&fs.readdirSync(O).length){console.error('Cần một thư mục ra còn trống');process.exit(1)}
const rd=f=>fs.readFileSync(path.join(R,f),'utf8'),wr=(f,s)=>{const p=path.join(O,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const thay=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Không thấy đúng một chỗ: '+a.slice(0,60));return s.replace(a,()=>b)};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};
let h=rd('index.html');h=thay(h,'<link rel="manifest" href="manifest.json"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><meta name="robots" content="noindex"><script src="sao-luu.js"></script>\n','');
const F='js/pages/settings.js',cu=rd(F),moi=thay(cu,cu.match(/Saved on this device only\. .*?Save a backup file<\/button>/)[0],'Saved on this device only. Sign in to claude.ai to sync across devices.');
h=thay(h,`['${F}','${hash(cu)}'`,`['${F}','${hash(moi)}'`);
const l=[...h.matchAll(/^\['([^']+\.js)','/gm)].map(m=>m[1]);l.forEach(f=>wr(f,f===F?moi:rd(f)));['css/app.css','css/vit.css'].forEach(f=>wr(f,rd(f)));wr('index.html',h);
console.log(`Xong: ${l.length+3} tệp`);
