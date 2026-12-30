# Bố cục mới của app tiếng Anh (12/2026)

**Vì sao:** mở app ra phải biết ngay hôm nay học gì và bài nằm ở đâu. Trước đây trang Today có 9 việc ngang nhau, chủ đề hằng ngày nằm ở 4 nơi, bài thêm không gắn với tuần nào, một bài gần 50 bước không chia phần.

**Đã chốt:** sửa ngay trên bản web. `xuat-ban.py` không ghi đè `tieng-anh/` nữa. Bản trên Claude dựng từ đây bằng `tools/ban-claude.js`.

**Không đổi:** nội dung, mã bài, tiến độ, mục yêu thích, màu sắc, file tiếng (`a2/`, `a3/`). Tiếng bài nghe đời sống nằm riêng ở `a4/`.

## Trên màn hình

| Trang | Có gì |
|---|---|
| Today | 3 bước theo thứ tự: ôn thẻ, bài hôm nay, một bài thêm ngắn. Nút lớn luôn là bước kế tiếp |
| Course | Weeks (giai đoạn → tuần → bài chính + bài thêm cùng chủ đề), Everyday, Work, Grammar, IELTS |
| Practice | Listen, Words, Grammar, Write |
| Speak | Mọi phần nói: Chat (Mia, đóng vai với Claude), Lessons (phần nói của từng bài), Drills, Talks (bài nói dài), IELTS |
| Review | Cards, Mistakes, Favorites |
| Look up | Như cũ |

- Hội thoại mở từ nút Conversation dưới bài của nó. 18 hội thoại không thuộc bài nào nằm ở Practice → Listen.
- Phần nói chỉ nằm ở tab Speak (`js/pages/speak.js`). Các bước nói (`isSay` trong `js/lessons/lesson.js`) vẫn soạn chung với bài, nhưng `noSay` bỏ chúng khi mở bài học; mã bài thêm chữ `k` (`kd12`) mở riêng các bước đó. Nói xong ghi `S.log['sk d12']`, không đụng `S.done`. Muốn bỏ hẳn phần nói thì bỏ tab này: xem ghi chú đầu `speak.js`.
- Bài Work (`c1`–`c30`, `m1`–`m9`) dựng ở `js/lessons/office.js`, đi theo tình huống: nghe hội thoại, nhặt câu, chọn cách đáp, tự viết rồi so câu mẫu, nghe chép. Tối đa 24 bước; bảng dài chia nhiều lượt, học lại gặp phần kế tiếp (`S.log.wp`). Phần nói của các bài này vẫn dựng ở `work.js` và chỉ mở từ tab Speak.
- Bài ngày, bài ôn tuần và chủ đề hằng ngày chia thành phần có tên, bấm để nhảy phần. Câu bị nhảy qua tính là "skipped".
- Dưới thanh phần có hàng tab con (Words: Set 1, Set 2, Practice, Idioms…). Tên tab và cách chia ở `SUBS` trong `js/lessons/lesson.js`, tính từ loại bước nên không phải lưu gì thêm. Phần chỉ có một loại bước thì không hiện hàng này.
- 282 bài thêm, mỗi bài thuộc đúng một tuần: `data/course/plan.js`.

## Folder

```
tieng-anh/
  js/core/      lõi, vịt, mảnh giao diện, học không mạng
  js/lessons/   từng loại bài học và bài tập
  js/pages/     mỗi trang một tệp; app.js nối tất cả
  data/course/  w01..w12 và plan.js (bài thêm của từng tuần)
  data/everyday/ work/ grammar/ listening/ speaking/ ielts/
  tools/        goi.js (cập nhật mã tệp), kiem-tra.js (kiểm tra)
```

Sửa tệp nào trong `js/` hay `data/` thì chạy `node tieng-anh/tools/goi.js`, rồi `node tieng-anh/tools/kiem-tra.js`.

## Hai cách đã cân nhắc

1. Sửa ở kho riêng rồi xuất ra: hai bản luôn giống nhau, nhưng phải cấp quyền kho.
2. Sửa trên bản web (đã chọn): làm được ngay, đổi lại hai bản tách nhau.

## Bài nghe đời sống (12/2026)

Phần Listen của mỗi bài ngày là một bài nghe 3–4 phút về đời sống, thay cho phần nói (phần nói vẫn ở tab Speak). 84 bài, mỗi ngày một bài, mở lại được ở Practice → Listen → Everyday stories.

- Nguồn: chương trình Words and Their Stories của VOA Learning English, tài sản công, có ghi nguồn và đường dẫn trong bài. Không dùng bài có ghi AP, Reuters, AFP hay có đoạn nhạc, phim có bản quyền (bài 76 đã cắt đoạn hát). Nhạc giới thiệu đầu bài đã cắt.
- Thứ tự: nghe và làm 8–11 câu hỏi kiểu IELTS → chấm, nghe lại đúng chỗ có đáp án → lời bài và nút hiện nghĩa → Dictation (tab con ngay sau Real story), mỗi lượt 10 câu.
- Mã: `js/lessons/story.js` (bước `ls` và `sd`). Dữ liệu: `data/listening/story.js`, cách đọc ghi ở đầu tệp mã. Mốc giây tính từ đầu bài.
- Tiếng: `a4/st01.mp3`…`st12.mp3`, mỗi tệp là 7 bài của một tuần ghép liền (32 kbps, 24 kHz), bảng byte nằm ở đầu tệp dữ liệu, cùng kiểu với `audio-index.js`.
- Bản Claude: một artifact chứa tối đa 256 MB, nên tiếng ở đó là `a4/stNN.mp4` (HE-AAC mono 12 kbps, mã hoá bằng `fdkaac -p 5 -b 12000 --moov-before-mdat`, mỗi bài một hộp mp4 rồi ghép liền). Bảng byte ở `tools/a4-claude.json`, `ban-claude.js` tự thay vào. Đổi tiếng một bài thì phải làm lại cả hai bản. Artifact chỉ còn trống khoảng 1 MB.
- Thay một bài: sửa lời, nghĩa, câu hỏi trong tệp dữ liệu; nếu đổi tiếng thì ghép lại tệp tuần đó và sửa bảng byte. `kiem-tra.js` soát đủ 84 ngày: mốc giây tăng dần, đáp án nằm trong câu chứng cứ, câu chép khớp lời bài.

## Chat với Mia (12/2026)

Người bạn AI để trò chuyện mọi chủ đề: `js/lessons/pal.js`, mở từ tab Speak, mục Chat (`js/pages/chat.js`). Mia nói tối đa 3 câu, hỏi tối đa 1 câu, dưới mỗi tin của bạn có hai câu gợi ý: Casual (khẩu ngữ) và Natural (đúng ngữ pháp, tự nhiên hơn), lưu câu sai vào thẻ ôn, nhớ chuyện cũ (60 tin gần nhất, 40 điều đáng nhớ). Trong Claude, Mia dùng Claude.

Ở bản web, Mia dùng Google Gemini (`js/lessons/gemini.js`). Người học tự dán key miễn phí ở tab Speak, mục Chat with Mia; key chỉ nằm trong localStorage `noi-tieng-anh-gemini` của máy đó, không vào file sao lưu. Tên model ở `ML` trong tệp này: model đầu hết lượt hoặc bận thì thử model sau. Các phần AI khác (đóng vai, chấm bài) vẫn chỉ chạy trong Claude.

Đoạn chỉ dành cho bản web đặt giữa `/*WEB*/` và `/*/WEB*/`; `ban-claude.js` bỏ các đoạn này và cả `gemini.js` khi dựng bản Claude.

Cập nhật bản trong Claude: `node tieng-anh/tools/ban-claude.js <thư mục trống>`, rồi đưa các tệp trong đó lên artifact. Tệp tiếng `a2/`, `a3/`, `a4/` không đổi thì không cần đưa lại.
