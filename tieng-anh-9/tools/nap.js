// Nạp toàn bộ dữ liệu bài học cho các công cụ chạy bằng node
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../data/');
const UN=[];global.U=u=>UN.push(u);
for(let i=1;i<=12;i++)require(D+'u'+String(i).padStart(2,'0')+'.js');
const {THEM}=require(D+'them.js');UN.forEach(u=>Object.assign(u,THEM[u.n]));
const {BT}=require(D+'bt.js');if(!process.env.KHONG_BT)UN.forEach(u=>{const b=BT[u.n];b.g.forEach((g,j)=>['mc','ty','rw','er'].forEach(k=>g[k]&&u.g[j][k].push(...g[k])));u.wf.push(...b.wf);u.pr.q.push(...b.pr)});
const {NEN,BQT}=require(D+'nen.js'),{VLG}=require(D+'vl.js'),{AM}=require(D+'am.js');
const {BIEN,XEP}=require(D+'de.js');
module.exports={BIEN,XEP,UN,NEN,BQT,VLG,AM};
