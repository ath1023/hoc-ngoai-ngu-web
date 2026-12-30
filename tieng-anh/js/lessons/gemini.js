/* Chỉ có ở bản web: Mia trả lời bằng Google Gemini, dùng key miễn phí của chính người học.
   Key chỉ nằm trong localStorage của máy này: không vào file sao lưu, không vào kho code. Bản trong Claude không có tệp này (tools/ban-claude.js bỏ đi) */
const GEM=(()=>{
 /* Model đứng trước hết lượt hoặc đang bận thì thử model sau: mỗi model có hạn mức riêng */
 const K=KEY+'-gemini',API='https://generativelanguage.googleapis.com/v1beta/models/',ML=['gemini-helium','gemini-4-hydrogen'];
 let key='';try{key=localStorage.getItem(K)||''}catch{}
 const err=(m,x)=>Object.assign(Error(m),{mine:1,...x}),NET='Couldn’t reach Gemini. Check your connection and try again.';
 const msg=(s,t)=>s===429?'You’ve used up Gemini’s free messages for now. Wait a minute and try again. If it still doesn’t work, the daily limit resets at midnight Pacific time.':s===401||/API_KEY_INVALID/.test(t)?'Google didn’t accept your key. If it’s brand new, wait a minute and try again. If not, change it in Settings.':s===403?'Google won’t let this key use Gemini. Create a new key, then change it in Settings.':s>=500?'Gemini is busy right now. Wait a minute and try again.':`Gemini couldn’t answer. Please try again. (${s})`;
 /* Đọc câu trả lời đang viết dở: mỗi dòng "data:" là một mẩu JSON. Phần Gemini tự nghĩ (thought) thì bỏ */
 async function read(r,on){const d=r.body.getReader(),u=new TextDecoder;let b='',t='',stop='';const line=l=>{if(!l.startsWith('data:'))return;let j;try{j=JSON.parse(l.slice(5))}catch{return}const c=j.candidates?.[0];stop=j.promptFeedback?.blockReason||c?.finishReason||stop;const s=(c?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(s){t+=s;on?.(t)}};
  for(;;){const{done,value}=await d.read();b+=done?u.decode():u.decode(value,{stream:true});const l=b.split(/\r?\n/);b=l.pop();l.forEach(line);if(done){line(b);return{t,stop}}}}
 async function ask(input,on){const c=new AbortController;let late=0;const tm=setTimeout(()=>{late=1;c.abort()},12e4);AIS.add(c);
  try{let last;for(const m of ML){const r=await fetch(API+m+':streamGenerateContent?alt=sse',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{role:'user',parts:[{text:input}]}],generationConfig:{responseMimeType:'application/json',thinkingConfig:{thinkingLevel:'low'}}})});
    if(!r.ok){last=err(msg(r.status,await r.text()));if([404,429].includes(r.status)||r.status>=500)continue;throw last}
    const{t,stop}=await read(r,on),v=loose(t);if(v?.en)return v;throw err(!t&&stop&&stop!=='STOP'?'Gemini couldn’t answer this message. Change it a little and try again.':'Gemini’s answer came back broken. Please try again.')}
   throw last}
  catch(e){throw e.mine?e:late?err('Gemini is taking too long. Please try again.'):c.signal.aborted?err('Stopped.'):err(NET)}
  finally{clearTimeout(tm);AIS.delete(c)}}
 /* Hỏi Google xem key có dùng được không. Việc này không tốn lượt chat */
 async function check(k){let r;try{r=await fetch(API+ML[0],{headers:{'x-goog-api-key':k}})}catch{throw err(NET)}if(!r.ok)throw err(msg(r.status,await r.text()).replace('change it in Settings','copy it again'))}
 const put=k=>{key=k;try{k?localStorage.setItem(K,k):localStorage.removeItem(K)}catch{}};
 const page=()=>`${hero('speak','Chat with Mia','Your AI friend')}<div class="in"><section class="grp"><h2>Connect Mia to Gemini</h2><p style="padding-top:8px">Here, Mia runs on Google Gemini. You need your own key. It’s free and takes about a minute.</p>
 <ol style="margin:10px 0 12px;padding-left:22px;display:grid;gap:8px"><li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:inherit;font-weight:700">Google AI Studio</a> and sign in with your Google account.</li><li>Create an API key and copy it. To keep it free, don’t turn on billing for its project.</li><li>Paste the key here.</li></ol>
 <form data-f="gkey"><label class="vh" for="gk">Your Gemini API key</label><input type="text" id="gk" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste your key"><button class="btn"><span>Connect</span></button></form><div class="note" id="gke" role="alert" style="margin-top:12px" hidden></div></section>
 <div class="note">Your key stays in this browser. On the free plan, Google can use your chats to improve its products, so don’t share anything private with Mia.</div></div>`;
 const row=f=>f('Mia',key?`<p class="dim">Mia runs on Google Gemini with your own key. On the free plan, Google can use your chats to improve its products.</p>${sv('Remove or change the key','gemx',{i:'x'})}`:`<p class="dim">Chat with Mia for free with a Google Gemini key.</p>${sv('Set up Mia','gemx',{i:'mic'})}`);
 A.gemx=()=>{put('');view.set=0;shut();view.tab='talk';view.sub_t='g';draw(1)};
 F.gkey=async()=>{const i=$('#gk'),k=i.value.trim(),e=$('#gke'),b=$('form[data-f=gkey] .btn'),say=m=>{e.textContent=m;e.hidden=!m};if(b.disabled)return;if(!k){say('Paste your key first.');return}
  /* key chỉ gồm chữ ASCII không dấu cách; khác đi là chép nhầm, và trình duyệt cũng không gửi được */if(!/^[\x21-\x7e]+$/.test(k)){say('That doesn’t look like a key. Copy it again.');return}
  say('');b.disabled=true;b.firstChild.textContent='Checking…';try{await check(k);put(k);if(i.isConnected)A.pal()}catch(x){say(x.message)}finally{b.disabled=false;b.firstChild.textContent='Connect'}};
 return{on:()=>!window.claude&&!!key,ask,page,row}})();
