/* Tab Chat mở thẳng cuộc nói chuyện với Mia (js/lessons/pal.js). Trang này chỉ hiện khi app chạy ngoài Claude */
T.talk=()=>/*WEB*/!window.claude?GEM.page():/*/WEB*/`${hero('speak','Chat with Mia','Your AI friend')}<div class="in"><div class="note">Mia needs Claude. Open this app in Claude to chat with her.</div></div>`;
