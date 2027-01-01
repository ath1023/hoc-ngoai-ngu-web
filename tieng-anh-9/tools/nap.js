// Nạp toàn bộ dữ liệu bài học cho các công cụ chạy bằng node
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../data/');
const UN=[];global.U=u=>UN.push(u);
for(let i=1;i<=12;i++)require(D+'u'+String(i).padStart(2,'0')+'.js');
const {THEM}=require(D+'them.js');UN.forEach(u=>Object.assign(u,THEM[u.n]));
const {NEN,BQT}=require(D+'nen.js'),{VLG}=require(D+'vl.js'),{AM}=require(D+'am.js');
module.exports={UN,NEN,BQT,VLG,AM};
