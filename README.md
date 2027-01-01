# Học ngoại ngữ

Ba app web tĩnh cho người Việt, chạy trên GitHub Pages: https://ath1023.github.io/hoc-ngoai-ngu-web/

- `tieng-anh/`: Speak English B2–C2
- `tieng-trung/`: Nói tiếng Trung HSK 1-4
- `tieng-anh-9/`: Tiếng Anh 9 cho học sinh lớp 9 ở Vĩnh Long

Tiến độ học nằm trong trình duyệt của người dùng, không gửi lên máy chủ nào. Trò chuyện với AI chỉ có trong bản chạy trên Claude, trừ Mia ở app tiếng Anh: bản web dùng Google Gemini với key của người dùng, nên nội dung chat được gửi tới Google.

- `tieng-trung/` do `xuat-ban.py` tạo ra từ kho nguồn. Đừng sửa tay trong đó.
- `tieng-anh/` sửa thẳng ở đây, `xuat-ban.py` không ghi đè. Bố cục và cách sửa: [docs/bo-cuc-tieng-anh.md](docs/bo-cuc-tieng-anh.md).
- `tieng-anh-9/` cũng sửa thẳng ở đây. Cách sửa và kiểm tra: [tieng-anh-9/README.md](tieng-anh-9/README.md).

`mau-sao-luu.js` là phần chỉ có ở bản web: nhắc sao lưu tiến độ, và nút tải hết tiếng của app tiếng Trung. `xuat-ban.py` chép nó vào app tiếng Trung; bản của app tiếng Anh là `tieng-anh/sao-luu.js`.

## Nguồn tiếng và dữ liệu

Không dùng cho mục đích thương mại.

- Tiếng Anh: Pocket TTS của Kyutai (CC BY 4.0), từ bản thu của bộ dữ liệu EARS (CC BY-NC 4.0); từ đơn, câu ví dụ của từ và câu hỏi "Now about you" dùng Kokoro, giọng Heart, câu mẫu "Now about you" dùng Kokoro, giọng Michael (Apache 2.0); một giọng nữ trong hội thoại dùng Kokoro v1.1, giọng Maple (Apache 2.0).
- Tiếng Anh 9: Kokoro-82M (Apache 2.0).
- Tiếng Trung: từ đơn của Yue Tan và Chen Wang, dự án audio-cmn (CC BY-SA); câu và bài nghe dùng Kokoro v1.1 (Apache 2.0).
- Nét chữ: Hanzi Writer, Make Me a Hanzi, phông Arphic; giấy phép ở `tieng-trung/strokes-license.txt`.
