/* Trang Practice: chia theo kỹ năng. Nói gồm cả trò chuyện với Claude */
/* 18 hội thoại không thuộc bài nào, xếp theo nhóm của tình huống AI */
const storyList=()=>uniq(TALK.map(t=>t[0]),x=>x).map(g=>{const l=TALK.map((t,i)=>[t,i+1]).filter(x=>x[0][0]===g);return lz(esc(g),`${l.filter(x=>S.done['vt'+x[1]]).length}/${l.length} done. ${esc(l.slice(0,2).map(x=>ENT[x[1]-1]).join(', '))}…`,()=>l.map(([t,n])=>stop('vt'+n,n,ENT[n-1],t[3],0,chips('vt'+n,1))).join(''))}).join('');
const EXS={
 l:['listen','Listening','Fast speech, dictation and sounds',()=>[grp('umb','Real-life listening','',drl(['fast','real'])+fastList()),grp('clock','Listen and write','',drl(['dict','dgap','dword','evs'])),grp('egg','Sounds','',drl(['pair'])),grp('cup','IELTS','',ieOne('l'))]],
 s:['speak','Speaking','From one sentence to a three-minute talk',()=>[palCard(),grp('cup','One sentence at a time','',drl(['shad','use','say','rep'])),grp('egg','Full conversations','',drl(['conv','ways'])+storyList()),grp('star','Long talks',`2 to 3 minutes, ${LONG.length} talks`,drl(['long'])+longList()),grp('bag','At work','',drl(['boss','pol'])),
  grp('bag','Role-play with Claude','',`<p class="dim sm">Open this page in claude.ai and sign in. The first time, it will ask you to allow Claude and the microphone. To role-play an everyday topic, go to Course, then Everyday.</p>${segm('lv',S.set.lv||'c1',Object.entries(LVL).map(([k,v])=>[k,v[0]]))}`),ownCard(),ieTalk()]],
 w:['card','Words','Words you’ve learned come first',()=>[grp('book','Remember and use','',drl(['mix','type'])),grp('umb','Idioms and word families','',drl(['idm','fam','wf']))]],
 g:['read','Grammar','Mix of every point you’ve learned',()=>[grp('book','Grammar and patterns','',drl(['gram','pat','pv']))]],
 r:['write','Read and write','Whole sentences, then IELTS tasks',()=>[grp('cup','Write sentences','',drl(['join','kwt'])),grp('book','IELTS','',ieOne('r')+ieOne('w')+scene('list','All IELTS practice','Mock tests and every skill','iego'))]]};
T.ex=()=>{const k=EXS[view.sub_e]?view.sub_e:'l',[p,t,s,f]=EXS[k];return`${hero(p,t,s,segm('sube',k,[['l','Listen'],['s','Speak'],['w','Words'],['g','Grammar'],['r','Write']]))}<div class="in"><div class="flow">${f().join('')}</div><p class="dim sm c">5 to 10 minutes a round, always new questions.</p></div>`};
A.sube=({n})=>{hush();view.sub_e=n;draw(1)};
