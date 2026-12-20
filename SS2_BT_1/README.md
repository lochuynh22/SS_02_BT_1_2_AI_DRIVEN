# Session 02 · Bài tập 1 · Todo dòng lệnh

**Bản tham khảo có AI hỗ trợ** cho Huỳnh La Tiến Lộc, ADV-k24, ngày 16/12/2026. Codex thực hiện các chặng 1–6, gồm cả thao tác Git và phản biện. Bản này không đáp ứng yêu cầu tự làm AI-0 ở chặng 1 và 6 hoặc quy trình tự duyệt từng thao tác trong Claude Code Manual. Phần nâng cao tùy chọn chưa thực hiện.

## Mã nguồn và lịch sử Git

| Phần | Mã nguồn | Nhật ký | Lịch sử gốc |
|---|---|---|---|
| Todo dòng lệnh | [todo.js](todo-vibe/todo.js) | [Nhật ký 4 lần](todo-vibe/NHAT_KY.md) | [5 commit](https://github.com/lochuynh22/SS_02_BT_1_2_AI_DRIVEN/commits/codex/todo-vibe/) |
| Phản biện | [todo-ai](phan_bien_ma_ai/todo-ai/) | [Nhật ký phản biện](phan_bien_ma_ai/todo-ai/NHAT_KY.md) | [4 commit](https://github.com/lochuynh22/SS_02_BT_1_2_AI_DRIVEN/commits/codex/todo-ai/) |

**[Tải ZIP bài 1 có đủ hai thư mục .git](https://github.com/lochuynh22/SS_02_BT_1_2_AI_DRIVEN/raw/refs/heads/main/ADV-k24_AIDD_Session02_Lab.zip)**. Để kiểm tra lịch sử, giải nén tệp này và mở terminal tại thư mục chứa `kiem_tra.mjs`. Bản tải bằng nút Download ZIP của GitHub chỉ có mã nguồn của nhánh đang xem.

## Chạy thử

Dùng Node.js 22 trở lên và Git. Mở terminal trong thư mục chứa README này. Mỗi app có tệp dữ liệu riêng. Khi mới giải nén, cả hai danh sách đều trống.

```powershell
cd todo-vibe
node todo.js add "Đặt phòng họp" --due 2026-12-20
node todo.js add "Gửi lịch demo"
node todo.js rename 2 "Gửi lịch cho khách"
node todo.js done 2
node todo.js list
node todo.js delete 1
cd ..
```

Trước khi xóa việc số 1, danh sách có hai dòng.

```text
#1 [ ] Đặt phòng họp (hạn 2026-12-20)
#2 [x] Gửi lịch cho khách
```

Bản [todo-ai](phan_bien_ma_ai/todo-ai/) còn hỗ trợ `node todo.js clear` để xóa các việc đã xong. Xem [nhật ký phát triển](todo-vibe/NHAT_KY.md) và [nhật ký phản biện](phan_bien_ma_ai/todo-ai/NHAT_KY.md) để đối chiếu từng kết quả với lệnh đã chạy.

## Kiểm tra lại

Giữ nguyên hai thư mục `.git` khi giải nén. Chạy từ thư mục chứa README này.

```powershell
node starter/kiem_thu/chay.js 3 todo-vibe
node phan_bien_ma_ai/chay_test.js phan_bien_ma_ai/todo-ai
node kiem_tra.mjs todo-vibe
node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai
```

| Repo | Commit cuối | Test | Tự kiểm |
|---|---|---:|---:|
| todo-vibe | `64b396e` | 25/25 | 21/21 |
| phan_bien_ma_ai/todo-ai | `4d1d0f9` | 28/28 | 13/13 |

Phép thử đáng chú ý là xóa cùng một số hai lần. Trong bản giao `7af84e5`, lần thứ hai có thể xóa nhầm việc cuối. Bản sửa trả mã 1 và giữ nguyên các việc còn lại.
