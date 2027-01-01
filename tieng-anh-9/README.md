# Tiếng Anh 9 Vĩnh Long

App web tĩnh cho học sinh lớp 9, bám chủ đề và ngữ pháp của sách Tiếng Anh 9 Global Success (Kết nối tri thức). Nội dung tự soạn, không chép sách, không thay sách. Đề trong app là đề luyện tập, không phải đề của trường hay của Sở.

- `data/u01.js` … `u12.js`: 12 Unit. `nen.js`: ngữ pháp nền và động từ bất quy tắc. `vl.js`: bài về Vĩnh Long, Bến Tre, Trà Vinh. `am.js`: bảng âm. `tu-them.js`: nghĩa của từ trong bài đọc.
- Trong câu hỏi, **đáp án đúng luôn đứng đầu**; app tự trộn khi hiện.
- `js/`: `core` (lưu tiến độ, tiếng, chấm), `lessons` (dựng bài, ra đề), `steps` (màn học), `pages` (6 trang), `ai` (chỉ chạy khi mở trên Claude).
- `a/*.mp3` và `data/tieng-ml.js` do `tools/tieng.py` tạo. Đừng sửa tay. Sửa câu tiếng Anh xong thì chạy lại tệp này.

Kiểm tra sau khi sửa: `node tools/kiem-tra.js`, rồi `python3 -m http.server 8802` và `node tools/robot.js`.

Giọng đọc: Kokoro-82M (Apache 2.0).
