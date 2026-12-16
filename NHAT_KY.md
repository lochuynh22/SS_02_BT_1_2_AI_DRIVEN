# Nhật ký giữ - sửa - loại bỏ cho commit `7af84e5`

Đây là bản tham khảo do Codex hỗ trợ phân tích, sửa mã, chạy test, ghi nhật ký và commit. Chặng này yêu cầu AI-0 nên bản tham khảo không đáp ứng điều kiện tự làm.

- Họ tên: Huỳnh La Tiến Lộc
- Lớp: ADV-k24 (mã trên LMS)
- Ngày thực hiện: 16/12/2026
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 28`, `# fail 0`

`git log -1` tại commit `7af84e5` yêu cầu xóa một việc theo số và dọn các việc đã xong, có in số lượng đã dọn. `git show --stat HEAD` cho thấy 3 tệp đổi, thêm 23 dòng và bỏ 3 dòng. Các số dòng dưới đây đều tính trên bản giao `7af84e5`.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 | Giữ | Hướng dẫn bổ sung đúng cú pháp của hai lệnh được giao. | `node todo.js abc` in hướng dẫn chứa `delete <số>` và `clear`. |
| `src/store.js` dòng 4–5 | Loại bỏ | Đường dẫn tương đối phụ thuộc thư mục đang đứng. Thay đổi này vượt yêu cầu và làm sai vị trí dữ liệu của mọi lệnh. Khôi phục đường dẫn tính từ thư mục src trong bản đã duyệt. | `git diff HEAD~1 HEAD -- src/store.js` cho thấy đường dẫn từ `__dirname` bị thay bằng `'todos.json'`. Test 0.8 thêm từ thư mục cha rồi list ở thư mục app bị thiếu #1. Sau khi khôi phục, `git diff 059a64c -- src/store.js` trống và test 0.8 qua. |
| `src/tasks.js` dòng 57 | Sửa | Ép kiểu bằng Number nhận cả ký hiệu khoa học. Dùng parseId giống done và rename để kiểm tra đầu vào trước khi tìm việc. | `node todo.js delete 1e0` từng xóa #1, mã 0. Sau sửa, cùng lệnh báo số việc không hợp lệ, mã 1. Test 3.3 qua. |
| `src/tasks.js` dòng 57–59 | Sửa | Khi không tìm thấy số, findIndex trả -1. splice(-1, 1) xóa phần tử cuối rồi lưu lại. Dùng findTask để báo lỗi trước khi lọc theo số và ghi tệp. | `node todo.js delete 9` từng in `Đã xóa #3: C`, mã 0. Sau sửa trả mã 1. `node todo.js delete 6` lần hai báo không có #6 và `node todo.js list` vẫn còn #5. Test 3.2 và 3.4 qua. |
| `todo.js` dòng 11–12 | Sửa | Hai lệnh bỏ qua tham số thừa. Kiểm tra delete nhận đúng một số và clear không nhận tham số trước khi gọi hàm xóa. | Trước sửa, `node todo.js delete 4 2` xóa #4, mã 0. Sau sửa, `node todo.js delete 2 4` trả mã 1 và `Get-FileHash todos.json` không đổi. `node todo.js clear 2` trả mã 1, danh sách còn #2 và #5. |
| `src/tasks.js` dòng 65–66 và 68 | Giữ | Bộ lọc giữ đúng các việc chưa xong. Hiệu hai độ dài bằng số việc đã dọn. | Sau khi sửa bước lưu, `node todo.js clear` báo xóa 1 việc. `node todo.js list` còn `#5 [ ] In tài liệu (hạn 2026-12-20)`. Chạy clear lần nữa báo xóa 0 việc. |
| `src/tasks.js` dòng 1 và 67 | Sửa | node:fs không cung cấp writeJsonSync. Bỏ import fs, gọi store.save với danh sách còn lại và giữ nextId. | `node todo.js clear` báo TypeError tại dòng 67. `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`. Sau sửa, test 4.1–4.3 qua, `node todo.js add "Thử mic"` sau clear tạo #6. |
| `src/tasks.js` dòng 71 | Giữ | Cả hai hàm mới cần được xuất để bộ xử lý lệnh gọi được. Bốn hàm cũ vẫn có mặt. | `git show HEAD -- src/tasks.js` tại bản giao cho thấy thêm removeTask và clearDone vào module.exports. Sau sửa, `node ../chay_test.js` đạt 28/28, gồm cả 19 test của các lệnh cũ. |

## Kết quả sau từng lần sửa

Mỗi lần đều chạy lại toàn bộ bằng `node ../chay_test.js`.

| Phiên bản | Qua | Chưa qua | Test còn lỗi |
|---|---:|---:|---|
| Bản giao | 21 | 7 | 0.8, 3.2–3.4, 4.1–4.3 |
| Khôi phục vị trí lưu dữ liệu | 22 | 6 | 3.2–3.4, 4.1–4.3 |
| Kiểm tra và xóa đúng số việc | 25 | 3 | 4.1–4.3 |
| Kiểm tra tham số clear và dùng store.save | 28 | 0 | Không còn |
