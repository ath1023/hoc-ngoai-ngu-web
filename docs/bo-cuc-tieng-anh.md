# Bố cục mới của app tiếng Anh (12/2026)

**Vì sao:** mở app ra phải biết ngay hôm nay học gì và bài nằm ở đâu. Trước đây trang Today có 9 việc ngang nhau, chủ đề hằng ngày nằm ở 4 nơi, bài thêm không gắn với tuần nào, một bài gần 50 bước không chia phần.

**Đã chốt:** sửa ngay trên bản web. `xuat-ban.py` không ghi đè `tieng-anh/` nữa. Bản trên Claude dựng từ đây bằng `tools/ban-claude.js`.

**Không đổi:** nội dung, mã bài, tiến độ, mục yêu thích, màu sắc, file tiếng (`a2/`, `a3/`).

## Trên màn hình

| Trang | Có gì |
|---|---|
| Today | 3 bước theo thứ tự: ôn thẻ, bài hôm nay, một bài thêm ngắn. Nút lớn luôn là bước kế tiếp |
| Course | Weeks (giai đoạn → tuần → bài chính + bài thêm cùng chủ đề), Everyday, Work, Grammar, IELTS |
| Practice | Listen, Words, Grammar, Write |
| Review | Cards, Mistakes, Favorites |
| Look up | Như cũ |

- Hội thoại mở từ nút Conversation dưới bài của nó. 18 hội thoại không thuộc bài nào nằm ở Practice → Listen.
- App không còn phần nói: tab Speak đã bỏ ngày 30/12/2026 theo ý chủ app (bản cuối còn tab: commit `3f169ab`). Bài vẫn soạn chung với các bước nói (`isSay` trong `js/lessons/lesson.js`), `noSay` bỏ chúng khi mở bài. Dữ liệu cũ của phần nói (`S.log['sk …']`, lịch sử Mia, hội thoại đã dán, bài nói dài đã học, mục đã thả tim) vẫn lưu, chỉ không hiện.
- Bài Work (`c1`–`c30`, `m1`–`m9`) dựng ở `js/lessons/office.js`, đi theo tình huống: nghe hội thoại, nhặt câu, chọn cách đáp, tự viết rồi so câu mẫu, nghe chép. Tối đa 24 bước; bảng dài chia nhiều lượt, học lại gặp phần kế tiếp (`S.log.wp`). Phần nói cũ của các bài này còn trong `work.js` nhưng không mở được nữa.
- Bài ngày, bài ôn tuần và chủ đề hằng ngày chia thành phần có tên, bấm để nhảy phần. Câu bị nhảy qua tính là "skipped".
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

## Chat với Mia (12/2026, đã bỏ cùng tab Speak)

Mã còn trong kho nhưng không trang nào mở được. Cài đặt giữ nút xóa lịch sử chat và gỡ key Gemini cho người từng dùng.

Người bạn AI để trò chuyện mọi chủ đề: `js/lessons/pal.js`, mở từ tab Speak, mục Chat (`js/pages/chat.js`). Mia nói tối đa 3 câu, hỏi tối đa 1 câu, dưới mỗi tin của bạn có hai câu gợi ý: Casual (khẩu ngữ) và Natural (đúng ngữ pháp, tự nhiên hơn), lưu câu sai vào thẻ ôn, nhớ chuyện cũ (60 tin gần nhất, 40 điều đáng nhớ). Trong Claude, Mia dùng Claude.

Ở bản web, Mia dùng Google Gemini (`js/lessons/gemini.js`). Người học tự dán key miễn phí ở tab Speak, mục Chat with Mia; key chỉ nằm trong localStorage `noi-tieng-anh-gemini` của máy đó, không vào file sao lưu. Tên model ở `ML` trong tệp này: model đầu hết lượt hoặc bận thì thử model sau. Các phần AI khác (đóng vai, chấm bài) vẫn chỉ chạy trong Claude.

Đoạn chỉ dành cho bản web đặt giữa `/*WEB*/` và `/*/WEB*/`; `ban-claude.js` bỏ các đoạn này và cả `gemini.js` khi dựng bản Claude.

Cập nhật bản trong Claude: `node tieng-anh/tools/ban-claude.js <thư mục trống>`, rồi đưa các tệp trong đó lên artifact. Tệp tiếng `a2/`, `a3/` không đổi thì không cần đưa lại.
