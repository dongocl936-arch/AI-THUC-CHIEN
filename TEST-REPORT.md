# AI THỰC CHIẾN V20.0.9 FREE

Kế thừa V20.0.8. Khôi phục nút kiểm tra phát hành trong danh mục và nút tạo học liệu trong bài AI. Đồng bộ kiểm thử trang chủ với 6 phân hệ và 2 nút phụ hiện hành; giữ bản sao hai bộ kiểm thử trước khi chỉnh điều kiện. Cập nhật định danh cache và các kiểm tra phiên bản. Giữ nạp PPTX lúc khởi động, vì vậy V8.2 vẫn không đạt tiêu chí tải theo nhu cầu.

Kết quả Node.js: 50/51 bộ đạt, 1679 tiêu chí PASS trong các bộ đạt. Chạy theo hai lượt do giới hạn thời gian. Không kiểm thử trình duyệt, thiết bị thật, Google Form hay triển khai GitHub. Không thẩm định lại học liệu.

## Nhật ký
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
FAIL TEST-V8.2.cjs
AssertionError [ERR_ASSERTION]: PPTX script not in startup HTML
    at check (/tmp/ai209/TEST-V8.2.cjs:6:76)
    at /tmp/ai209/TEST-V8.2.cjs:9:1
    at Object.<anonymous> (/tmp/ai209/TEST-V8.2.cjs:49:3)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at Function._load (node:internal/modules/cjs/loader:1282:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5) {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: false,
  expected: true,
  operator: '=='
}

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

```
