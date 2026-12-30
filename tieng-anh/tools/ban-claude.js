// Dựng bản chạy trong Claude từ bản web:  node tools/ban-claude.js <thư mục ra>
// Đoạn nằm giữa /*WEB*/ và /*/WEB*/ trong js/, và js/lessons/gemini.js, chỉ dành cho bản web nên bị bỏ ở đây.
// Khác bản web: không có tệp cài app, tệp sao lưu và sw.js, vì trong Claude tiến độ lưu theo tài khoản. Tệp tiếng a2, a3 không đổi nên không chép.
// Tiếng bài nghe đời sống: một artifact chứa tối đa 256 MB, nên bản Claude dùng a4/stNN.mp4 (HE-AAC 12 kbps, bảng byte ở tools/a4-claude.json) thay cho a4/stNN.mp3.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),O=process.argv[2];if(!O||fs.existsSync(O)&&fs.readdirSync(O).length){console.error('Cần một thư mục ra còn trống');process.exit(1)}
const thay=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Không thấy đúng một chỗ: '+a.slice(0,60));return s.replace(a,()=>b)};
const DOI={'js/core/core.js':s=>thay(thay(s,"adir(k))+k+'.mp3'","adir(k))+k+(k.startsWith('st')?'.mp4':'.mp3')"),"{type:'audio/mpeg'}","{type:AT.get(h)?.startsWith('st')?'audio/mp4':'audio/mpeg'}"),
 'data/listening/story.js':s=>thay(s,s.match(/^Object\.assign\(AIDX,.*$/m)[0],`Object.assign(AIDX,${JSON.stringify(JSON.parse(fs.readFileSync(path.join(__dirname,'a4-claude.json'),'utf8')))});`)};
const rd=f=>{const s=fs.readFileSync(path.join(R,f),'utf8').replace(/\/\*WEB\*\/[\s\S]*?\/\*\/WEB\*\//g,'');return DOI[f]?DOI[f](s):s},wr=(f,s)=>{const p=path.join(O,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};
let h=rd('index.html');h=thay(h,'<link rel="manifest" href="manifest.json"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><meta name="robots" content="noindex"><script src="sao-luu.js"></script>\n','');
h=h.replace(/\['js\/lessons\/gemini\.js'[^\]]*\],\n/,'');
/* bỏ đoạn của bản web thì nội dung tệp đổi, nên tính lại mã */
h=h.replace(/^\['([^']+\.js)','\w+',\d+\]/gm,(_,f)=>{const s=rd(f);return`['${f}','${hash(s)}',${Math.max(1,Math.round(s.length/1024))}]`});
const F='js/pages/settings.js',cu=rd(F),moi=thay(cu,cu.match(/Saved on this device only\. .*?Save a backup file<\/button>/)[0],'Saved on this device only. Sign in to claude.ai to sync across devices.');
/* Một artifact chứa tối đa 512 tệp, nên gộp js/lessons thành một tệp và js/pages thành một tệp, đúng thứ tự chạy */
const l=[...h.matchAll(/^\['([^']+\.js)','/gm)].map(m=>m[1]);let G=[];
for(const D of['js/lessons','js/pages']){const g=l.filter(f=>f.startsWith(D+'/')),i=l.indexOf(g[0]);if(g.some((f,k)=>l[i+k]!==f))throw Error(`Các tệp ${D} phải đứng liền nhau trong FILES`);
 const gop=g.map(f=>f===F?moi:rd(f)).join('\n'),P=D+'.js';h=h.replace(new RegExp(`\\['${g[0]}'[\\s\\S]*?\\['${g.at(-1)}'[^\\]]*\\]`),()=>`['${P}','${hash(gop)}',${Math.round(gop.length/1024)}]`);wr(P,gop);G=G.concat(g)}
l.filter(f=>!G.includes(f)).forEach(f=>wr(f,rd(f)));['css/app.css','css/vit.css'].forEach(f=>wr(f,rd(f)));wr('index.html',h);
console.log(`Xong: ${l.length-G.length+5} tệp`);
