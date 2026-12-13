# Báo cáo V20.1.0 FREE

- Nguồn: V20.0.9 FREE.
- Bỏ script mẫu PPTX khỏi HTML khởi động (148067 byte chưa nén); giữ nguyên 96 tài nguyên precache. Không đo thời gian tải thực tế.
- Đổi cache sang 20.1.0; cập nhật định danh trong các kiểm thử. Bốn bộ kiểm thử xuất tệp nạp mẫu trước khi kiểm tra Blob; V8.2 kiểm tra tải theo nhu cầu, lỗi và thử lại. Bản gốc các test chỉnh sửa nằm trong test-backups-v20.1.0.
- Lần đầu xuất PPTX có thể phải bấm lại sau khi mẫu tải xong.
- Kiểm tra cú pháp JS: 83/83; lỗi: []
- Không sửa học liệu, khóa lưu trữ hoặc Google Form. Chưa kiểm thử trình duyệt, thiết bị, Google Form, triển khai GitHub hoặc thẩm định học liệu.

```
PASS TEST-V4.3.cjs — 22
PASS TEST-V4.4.cjs — 22
PASS TEST-V4.5.cjs — 33
PASS TEST-V5.0.cjs — 26
PASS TEST-V5.1.cjs — 29
PASS TEST-V5.2.cjs — 32
PASS TEST-V5.3.cjs — 34
PASS TEST-V5.4.cjs — 34
PASS TEST-V5.5.cjs — 44
PASS TEST-V6.0.cjs — 41
PASS TEST-V6.1.cjs — 30
PASS TEST-V6.2.cjs — 30
PASS TEST-V6.3.cjs — 31
PASS TEST-V6.4.cjs — 40
PASS TEST-V6.5.cjs — 40
PASS TEST-V7.0.cjs — 36
PASS TEST-V7.1.cjs — 28
PASS TEST-V7.2.cjs — 35
PASS TEST-V7.3.cjs — 36
PASS TEST-V7.4.cjs — 40
PASS TEST-V7.5.cjs — 43
PASS TEST-V7.6.cjs — 42
PASS TEST-V7.7.cjs — 37
PASS TEST-V7.8.cjs — 43
PASS TEST-V7.9.cjs — 44
PASS TEST-V8.0.cjs — 38
PASS TEST-V8.1.cjs — 47
PASS TEST-V8.2.cjs — 36
PASS TEST-V8.3.cjs — 49
PASS TEST-V8.4.cjs — 42
PASS TEST-V8.5.cjs — 49
PASS TEST-V8.6.cjs — 49
PASS TEST-V8.7.cjs — 54
PASS TEST-V8.8.cjs — 47
PASS TEST-V8.9.cjs — 26
PASS TEST-V9.0.cjs — 52
PASS TEST-V9.1.cjs — 39
PASS TEST-V9.2.cjs — 40
PASS TEST-V9.3.cjs — 37
PASS TEST-V9.4.cjs — 35
PASS TEST-V9.5.cjs — 35
PASS TEST-V9.6.cjs — 38
PASS TEST-V9.7.cjs — 26
PASS TEST-V9.8.cjs — 31
PASS TEST-V9.9.cjs — 18
PASS TEST-V10.0.cjs — 22
PASS TEST-V10.1.cjs — 9
PASS TEST-V20.0.1.cjs — 6
PASS TEST-V20.0.3.cjs — 7
PASS TEST-V20.0.5.cjs — 5
PASS TEST-V20.0.6.cjs — 6
51/51 suites passed; 1715 numbered PASS checks in passing suites.
```
