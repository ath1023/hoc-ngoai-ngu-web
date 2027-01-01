/* Trang Today: ba bước theo thứ tự. Nút lớn luôn là bước kế tiếp */
const wotd=()=>{const p=DAYS.flatMap(d=>words(d.d)),a=nextD(),l=a&&DAYBY[a]?words(a):p;return CARD[l[today()%l.length]]};
/* Một bước: số thứ tự, hoặc dấu xong */
const tstep=(n,t,s,a,at,e,ok,now,dis)=>`<button data-a="${a}" ${at} class="${ok?'ok':''} ${now?'nw':''}" ${dis?'disabled':''}><i>${ok?ic('check'):`<b>${n}</b>`}</i><span><b>${t}</b><small>${esc(s)}</small></span><em>${e}</em></button>`;
T.home=()=>{const d=nextD(),n=due().length,w=wotd(),h=new Date().getHours(),tw=weekOf(d||LAST),half=S.log.half?.id&&S.log.half.id[0]!=='l'?S.log.half:null,did=S.act[today()]||0,sk=streak(),dt=Object.keys(S.done).filter(k=>isT(S.done[k])),ld=dt.filter(k=>k[0]==='d').sort((a,b)=>S.done[b]-S.done[a])[0],xd=dt.filter(k=>XWK[k]).sort((a,b)=>S.done[b]-S.done[a])[0],x=nextX(tw);
 /* now: bước đang tới lượt, 0 là đã xong cả ba */
 const now=n?1:!ld&&d?2:!xd&&x?3:0,hd=half?.id==='d'+d,hx=half&&half.id===x,pc=half&&half.n?Math.round(half.i/half.n*100):0;
 const go=half?btn(`Continue, ${pc}% done<small>${esc(half.title)}</small>`,'half',{i:'next'}):now===1?btn(`Step 1: Review<small>${n} card${n===1?'':'s'} due</small>`,'rv',{i:'next'}):now===2?btn(`${d===1?'Start':'Learn'} day ${d}<small>${esc(dname(d))}</small>`,'go',{i:'next',at:`data-id="d${d}"`}):now===3?btn(`Step 3: One short extra<small>${esc(ltitle(x))}</small>`,'go',{i:'next',at:`data-id="${x}"`}):d?btn(`All done today! Go on with day ${d}<small>${esc(dname(d))}</small>`,'go',{i:'next',g:1,at:`data-id="d${d}"`}):btn('Choose any lesson','wkgo',{i:'next'});
 return`<div class="hero home"><i class="fl f1"></i><i class="fl f2"></i><i class="fl f3"></i><div class="in"><div class="row"><span class="gear" aria-label="${sk} day streak">${ic('flame')}${sk}<span class="lg">day streak</span></span><h1>Speak English</h1><button class="gear" data-a="set" aria-label="Settings">${ic('gear')}<span class="lg">Settings</span></button></div>
  <div class="mas">${bird(sk>1?'fire':'wave')}<button class="box" data-a="say" data-t="${esc(wkey(w.en))}"><small>${h<11?'Morning!':h<18?'Hey there!':'Evening!'} Word of the day</small><b>${ttl(w.en)}</b><span class="ipa">/${esc(w.ipa)}/</span><span class="df">${esc(w.df)}</span><span>${esc(w.vi)}</span></button>${ht(wordK(w.en),{v:w.vi,i:w.ipa})}</div>
  <div class="now"><div class="wkc"><p><b>Week ${tw}</b> ${esc(ENW[tw-1])}</p><div class="wkb">${Array.from({length:7},(_,i)=>(tw-1)*7+i+1).map(y=>`<button data-a="go" data-id="d${y}" class="${S.done['d'+y]?'d':y===d?'n':''}" aria-label="Day ${y}: ${esc(dname(y))}${S.done['d'+y]?', done':''}">${S.done['d'+y]?ic('check'):y%7===0?ic('rev'):y}</button>`).join('')}</div></div>
  ${go}</div></div></div>
  <div class="in">${dt.length?'':'<p class="tip sm">Tap any word or sentence to hear it. Hold a word to see its meaning.</p>'}<div class="cols two2c"><div>${grp('clock','Today, step by step',did?`${did} exercise${did===1?'':'s'} done`:'',`<div class="todo stps">
  ${tstep(1,'Review cards',n?`${n} card${n===1?'':'s'} due`:doneToday()?'Done for today':Object.keys(S.srs).length?'No cards due':'Finish a lesson to get your first cards','rv','',n?'Review':'None due',!n&&doneToday()>0,now===1,!n)}
  ${d||ld?(y=>tstep(2,ld?'Today’s lesson':`Today’s lesson: day ${d}`,ld?ltitle(ld):`${dname(d)}. 45 to 60 minutes`,hd?'half':ld?'again':'go',`data-id="${y}"`,ld?'Again':hd?`${pc}%`:'Learn',!!ld,now===2))(ld||'d'+d):''}
  ${xd||x?(y=>tstep(3,'One short extra',ltitle(y),hx&&!xd?'half':xd?'again':'go',`data-id="${y}"`,xd?'Again':hx?`${pc}%`:'Learn',!!xd,now===3))(xd||x):''}</div>
  <button class="more" data-a="wkgo">${ic('route')}See everything in week ${tw}</button>`)}</div>
  <div>${grp('star','Progress','',stat3())}</div></div>
  <p class="dim sm c">You can stop a lesson halfway any time and pick it up later. Extras are optional.</p></div>`};
A.wkgo=()=>{hush();view.tab='path';view.sub_p='w';draw(1)};
