/* Mở cuộc nói chuyện với Mia (js/lessons/pal.js) từ tab Speak. Bản web chưa có key Gemini thì hiện trang dán key */
A.mia=()=>{/*WEB*/if(!palOn()&&!window.claude){view.sub_t='g';return draw(1)}/*/WEB*/A.pal()};
