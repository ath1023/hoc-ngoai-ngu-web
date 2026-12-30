/* Trang Practice: chia theo kỹ năng. Phần nói nằm ở tab Speak (speak.js) */
/* 18 hội thoại không thuộc bài nào, xếp theo nhóm của tình huống AI */
const storyList=()=>uniq(TALK.map(t=>t[0]),x=>x).map(g=>{const l=TALK.map((t,i)=>[t,i+1]).filter(x=>x[0][0]===g);return lz(esc(g),`${l.filter(x=>S.done['vt'+x[1]]).length}/${l.length} done. ${esc(l.slice(0,2).map(x=>ENT[x[1]-1]).join(', '))}…`,()=>l.map(([t,n])=>stop('vt'+n,n,ENT[n-1],t[3])).join(''))}).join('');
const EXS={
 l:['listen','Listening','Fast speech, dictation and sounds',()=>[grp('star','Everyday stories','3 to 4 minutes, with questions and dictation',storyLs()),grp('umb','Real-life listening','',drl(['fast','real'])+fastList()),grp('clock','Listen and write','',drl(['dict','dgap','dword','evs'])),grp('cup','Conversations','',drl(['conv','rep'])+storyList()),grp('egg','Sounds','',drl(['pair'])),grp('cup','IELTS','',ieOne('l'))]],
 w:['card','Words','Words you’ve learned come first',()=>[grp('book','Remember and use','',drl(['mix','type'])),grp('umb','Idioms and word families','',drl(['idm','fam','wf'])),grp('bag','At work','',drl(['pol']))]],
 g:['read','Grammar','Mix of every point you’ve learned',()=>[grp('book','Grammar and patterns','',drl(['gram','pat','pv']))]],
 r:['write','Read and write','Whole sentences, then IELTS tasks',()=>[grp('cup','Write sentences','',drl(['join','kwt'])),grp('book','IELTS','',ieOne('r')+ieOne('w')+scene('list','All IELTS practice','Mock tests and every skill','iego'))]]};
T.ex=()=>{const k=EXS[view.sub_e]?view.sub_e:'l',[p,t,s,f]=EXS[k];return`${hero(p,t,s,segm('sube',k,[['l','Listen'],['w','Words'],['g','Grammar'],['r','Write']]))}<div class="in"><div class="flow">${f().join('')}</div><p class="dim sm c">5 to 10 minutes a round, always new questions.</p></div>`};
A.sube=({n})=>{hush();view.sub_e=n;draw(1)};
