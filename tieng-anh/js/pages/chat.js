/* Trang Chat: vào nói chuyện với Mia, chọn chủ đề, chọn mức tiếng Anh (js/lessons/pal.js) */
T.talk=()=>{const on=palOn(),l=PAL.log,m=l.at(-1);
 return`${hero(l.length?'wave':'speak','Chat with Mia','Your AI friend. Talk about anything',on?btn(l.length?'Continue our chat':'Say hi to Mia','pal',{i:'chat'}):'')}<div class="in">${on?'':'<div class="note">Mia needs Claude. Open this app in Claude to chat with her.</div>'}<div class="cols two2c"><div>
 ${m?grp('heart','Last message','',`<p><b>${m.r==='a'?'Mia':'You'}:</b> ${esc(m.en)}</p>`):''}${grp('star','Talk about…','',ptopics(!on))}</div>
 <div>${grp('book','Her English','',segm('lv',S.set.lv||'c1',Object.entries(LVL).map(([k,v])=>[k,v[0]])))}${grp('bag','How it works','','<p>Write in English, or in Vietnamese when you get stuck. Mia answers like a friend, and your mistakes are fixed right under your message. Fixed sentences become review cards.</p>')}</div></div></div>`};
