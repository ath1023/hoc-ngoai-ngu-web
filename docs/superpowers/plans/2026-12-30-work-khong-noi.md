# Work theo tình huống: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bài Work (`c1`–`c30`, `m1`–`m9`) thành tình huống 5 phần, tối đa 24 bước, không bước nói.

**Architecture:** `js/lessons/office.js` mới dựng bước bài học. `startWork` trong `work.js` rẽ nhánh: đang mở từ tab Speak (`saying`) thì dựng như cũ, còn lại gọi `officeSteps`. Dùng lại các câu hỏi và dữ liệu sẵn có.

**Tech Stack:** JS thuần, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-30-work-khong-noi-design.md`

## Global Constraints

- Không đổi nội dung, mã bài, `S.done`, tiếng ghi sẵn, tab Speak.
- Giao diện tiếng Anh, nghĩa tiếng Việt.
- File mới có trong `FILES` (`index.html`) và `sw.js`; chạy `tools/goi.js`.

## Review Focus

- Bài không có hội thoại (`m…`, ôn tuần): vẫn có tình huống mở đầu, không bước rỗng.
- Bài dài (`c26`, `m5`): học lại nhiều lượt phải gặp hết các phần câu.
- Người mới mở thẳng bài ôn hay `m…` khi chưa học bài nào: vẫn có câu nghe chép.
- Bấm xem đáp án khi chưa viết gì: vẫn hiện câu mẫu, không tính là làm đúng.
- Bài Work đang dở từ bản cũ: mở lại được đúng chỗ.

### Task 1: Bộ dựng bài và bước tự viết

**Files:** Create `tieng-anh/js/lessons/office.js`; Modify `js/lessons/work.js`, `js/lessons/lesson.js`, `js/core/titles.js`, `index.html`, `sw.js`; Test `tools/kiem-tra.js`

**Interfaces:** Produces `officeParts(id) → [{key,n,a?,z?,p?,pn?}]`, `officeSteps(id, cards) → step[]`, bước `rp` `{k:'rp',t,ln?,lv?,lk?,bad?,why?,w:[[en,vi,nhãn?]],v,ok}`, `A.rpsh`, `A.rpai`.

- [ ] Viết các mục kiểm tra trong `kiem-tra.js` theo Goal và Review Focus; chạy, phải hỏng.
- [ ] Dựng `office.js`, nối vào `startWork`; đổi "Speaking check" thành "Final check".
- [ ] `node tools/goi.js`, chạy đủ `kiem-tra.js 1/3 2/3 3/3`; xem màn ở 360px.
- [ ] Commit.

### Task 2: Tài liệu và đăng

- [ ] Cập nhật `docs/bo-cuc-tieng-anh.md`, `CLAUDE.md` ở kho `hoc-ngoai-ngu`.
- [ ] Push nhánh, đăng bản Claude theo quy trình trong `CLAUDE.md`.
