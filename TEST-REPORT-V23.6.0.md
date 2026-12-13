# Báo cáo V23.6.0 FREE

- Nguồn: V23.5.0 FREE. Sửa lab23.js, sw.js, README, CHANGELOG và kỳ vọng kiểm thử.
- Lượt hồi quy đầu: 58/69 bộ đạt; 11 bộ lỗi do kỳ vọng 96 tài nguyên cache trong khi có 97 tài nguyên duy nhất (thêm lab23.js từ V23.0.0). Cập nhật số lượng kỳ vọng, giữ kiểm tra tồn tại và duy nhất. Chạy lại 11 bộ: tất cả đạt.
- Cập nhật kỳ vọng phiên bản cache trong 26 bộ.
- Kiểm thử mới: 7/7 đạt (giới hạn Prompt, hồ sơ, bản nháp Python, bảo vệ CSV khi chuyển trang, 8 phòng, tài nguyên cache). Hai kiểm tra là đối chiếu mã tĩnh.
- Tổng hợp qua các lượt: 70/70 bộ đạt, 1778 dòng PASS (một số dòng gộp nhiều assertion). Không phải một lượt chạy sạch duy nhất.
- node --check lab23.js và sw.js: đạt.
- Không kiểm thử thiết bị/trình duyệt thật, Pyodide thực tế, ngoại tuyến thực tế, kiểm toán bảo mật toàn diện hoặc triển khai GitHub. Không bổ sung API.
