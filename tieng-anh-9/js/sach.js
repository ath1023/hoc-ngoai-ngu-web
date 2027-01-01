/* Làm sạch câu trước khi đọc, và khoá tiếng. Dùng chung cho app và tools/tieng.js */
const VIETHOA=new Set(['TV','UK','USA','UNESCO','AI','A','I','IELTS','DIY','OK','CD','ID','GPS','US','EU','UN','PC','DNA','VR','PE','IT']);
const sach=t=>String(t).replace(/[*_]/g,'').replace(/\/[^/]*\//g,'').replace(/[↗↘→↔]/g,' ').replace(/…/g,' ').replace(/[“”]/g,'"')
 .replace(/[A-Za-z']+/g,w=>/[A-Z]{2}/.test(w)&&!VIETHOA.has(w)?w.toLowerCase():w).replace(/\s+/g,' ').trim();
const bam=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(36)};
/* v: 0 nữ, 1 nam, 2 nữ thứ hai, 3 nam thứ hai */
const khoa=(t,v=0)=>bam(v+'|'+sach(t).toLowerCase());
if(typeof module!=='undefined')module.exports={sach,bam,khoa};
