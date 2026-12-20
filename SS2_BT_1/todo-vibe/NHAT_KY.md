# Nhật ký chỗ hỏng của app Todo

Bản tham khảo có AI hỗ trợ. Codex thực hiện cả bước chuẩn bị, viết mã, kiểm thử, ghi nhật ký và commit. Chặng 1 có AI hỗ trợ nên không đáp ứng điều kiện AI-0.

- Họ tên: Huỳnh La Tiến Lộc
- Lớp: ADV-k24 (mã trên LMS)
- Bản Claude Code (`claude --version`): 2.1.321 (Claude Code), chỉ kiểm tra phiên bản
- Chế độ đã dùng: Codex, không chạy phiên Claude Code Manual
- Ngày làm: 16/12/2026
- Môi trường: Node v24.15.0, Git 2.55.0.windows.4

## 1. Nhật ký

Ở commit chuẩn bị, `node ../starter/kiem_thu/chay.js 0` chạy 8 test, qua 0 vì chưa có `todo.js`. Trước mỗi lần triển khai, `git status --short` không in gì. Mỗi lần chỉ thay đổi một tệp mã, sau khi kiểm tra mới cập nhật nhật ký.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Cả 8 test dừng khi Node truy cập đường dẫn tạm trong AppData. | `node ../starter/kiem_thu/chay.js 0` báo 0/8, cùng lỗi `EPERM: operation not permitted, lstat`. Chạy lại với quyền truy cập thư mục tạm đạt 8/8, 0 lỗi. | Giữ mã vì lần chạy lại cùng phiên bản đã qua đủ 8 test. Các lần sau dùng thư mục tạm có quyền ghi. |
| 0 | Không thấy chỗ hỏng khi thử add, list và done. | `node todo.js done 2` rồi `node todo.js list` in `#1 [ ] Đặt phòng họp` và `#2 [x] Gửi lịch demo cho khách`. `node todo.js done 9` báo `Không có việc #9.`, mã 1. | Giữ cách tìm theo số việc và báo lỗi trước khi ghi dữ liệu. |
| 1 | Không thấy chỗ hỏng. Đổi tên giữ nguyên số và trạng thái. | `node todo.js rename 1 "Đặt phòng A"`, `node todo.js rename 2 "Gửi lịch cho khách"` rồi `node todo.js list` cho `#1 [ ] Đặt phòng A` và `#2 [x] Gửi lịch cho khách`. `node todo.js rename 2 "   "` trả mã 1. `node ../starter/kiem_thu/chay.js 1` đạt 12/12, 0 lỗi. | Giữ vì chỉ trường tên thay đổi, 8 test cũ vẫn qua. |
| 2 | Không thấy chỗ hỏng khi thêm có hạn hoặc không hạn. | `node todo.js add "In tài liệu" --due 2026-12-10` và `node todo.js add "Thử máy chiếu"` tạo #3 và #4. `node todo.js list` in `#3 [ ] In tài liệu (hạn 2026-12-10)` và `#4 [ ] Thử máy chiếu`. | Giữ cách lưu hạn dưới dạng chuỗi để hiển thị đúng ngày đã nhập. |
| 2 | Phân biệt đúng ngày nhuận và ngày không tồn tại. | `node todo.js add "Ngày sai" --due 2026-02-29` báo `Ngày không tồn tại.`, mã 1. `node todo.js add "Ngày nhuận" --due 2028-02-29` tạo #5. `node ../starter/kiem_thu/chay.js 2` đạt 19/19, gồm test 2.3 ở Việt Nam, UTC và New York. | Giữ phép kiểm tra ngày theo UTC trước khi cấp số. |
| 3 | Không thấy chỗ hỏng khi xóa giữa danh sách và xóa việc có số lớn nhất. | Sau khi thêm A, B, C, `node todo.js delete 7` rồi `node todo.js list` còn `#6 [ ] A`, `#8 [ ] C` và các việc #1–#5. Sau `node todo.js delete 8`, `node todo.js add "D"` tạo #9. | Giữ bộ đếm nextId độc lập với số việc còn lại. |
| 3 | Xóa lặp và nhập sai đều giữ nguyên dữ liệu. | `node todo.js delete 7` lần hai, `node todo.js delete 6abc`, `node todo.js delete 6 8` và các số 0, -1, 1.5 đều trả mã 1. `Get-FileHash todos.json` trước và sau giống nhau. `node ../starter/kiem_thu/chay.js 3` báo # tests 25, # pass 25, # fail 0. | Giữ bước kiểm tra số lượng tham số và tìm đúng việc trước khi xóa. |

## 2. Số liệu từng lần

Số lượt gửi tính theo tin nhắn riêng giao tính năng cho agent. Codex thực hiện bốn yêu cầu có sẵn trong một đề, không có lượt gửi riêng cho từng tính năng. Cột đầu về test ghi kết quả lần chạy đầu, kể cả sự cố thư mục tạm.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`?? todo.js`) | 0/8 | 8/8 | 0 | 0 |
| 1 | 1 (`M todo.js`) | 12/12 | 12/12 | 0 | 0 |
| 2 | 1 (`M todo.js`) | 19/19 | 19/19 | 0 | 0 |
| 3 | 1 (`M todo.js`) | 25/25 | 25/25 | 0 | 0 |
