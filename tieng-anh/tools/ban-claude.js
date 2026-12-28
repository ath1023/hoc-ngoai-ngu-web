// Dựng bản chạy trong Claude từ bản web:  node tools/ban-claude.js <thư mục ra>
// Đoạn nằm giữa /*WEB*/ và /*/WEB*/ trong js/, và js/lessons/gemini.js, chỉ dành cho bản web nên bị bỏ ở đây.
// Khác bản web: không có tệp cài app, tệp sao lưu và sw.js, vì trong Claude tiến độ lưu theo tài khoản. Tệp tiếng (a2, a3) không đổi nên không chép.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),O=process.argv[2];if(!O||fs.existsSync(O)&&fs.readdirSync(O).length){console.error('Cần một thư mục ra còn trống');process.exit(1)}
const rd=f=>fs.readFileSync(path.join(R,f),'utf8').replace(/\/\*WEB\*\/[\s\S]*?\/\*\/WEB\*\//g,''),wr=(f,s)=>{const p=path.join(O,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const thay=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Không thấy đúng một chỗ: '+a.slice(0,60));return s.replace(a,()=>b)};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};
let h=rd('index.html');h=thay(h,'<link rel="manifest" href="manifest.json"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><meta name="robots" content="noindex"><script src="sao-luu.js"></script>\n','');
h=h.replace(/\['js\/lessons\/gemini\.js'[^\]]*\],\n/,'');
/* bỏ đoạn của bản web thì nội dung tệp đổi, nên tính lại mã */
h=h.replace(/^\['([^']+\.js)','\w+',\d+\]/gm,(_,f)=>{const s=rd(f);return`['${f}','${hash(s)}',${Math.max(1,Math.round(s.length/1024))}]`});
const F='js/pages/settings.js',cu=rd(F),moi=thay(cu,cu.match(/Saved on this device only\. .*?Save a backup file<\/button>/)[0],'Saved on this device only. Sign in to claude.ai to sync across devices.');
/* Một artifact chứa tối đa 512 tệp, nên gộp các trang trong js/pages thành một tệp, đúng thứ tự chạy */
const l=[...h.matchAll(/^\['([^']+\.js)','/gm)].map(m=>m[1]),G=l.filter(f=>f.startsWith('js/pages/')),i=l.indexOf(G[0]);if(G.some((f,k)=>l[i+k]!==f))throw Error('Các tệp js/pages phải đứng liền nhau trong FILES');
const gop=G.map(f=>f===F?moi:rd(f)).join('\n'),P='js/pages.js';
h=h.replace(new RegExp(`\\['${G[0]}'[\\s\\S]*?\\['${G.at(-1)}'[^\\]]*\\]`),()=>`['${P}','${hash(gop)}',${Math.round(gop.length/1024)}]`);
l.filter(f=>!G.includes(f)).forEach(f=>wr(f,rd(f)));wr(P,gop);['css/app.css','css/vit.css'].forEach(f=>wr(f,rd(f)));wr('index.html',h);
console.log(`Xong: ${l.length-G.length+4} tệp`);
