# AI THỰC CHIẾN V20.0.8 FREE
- Kế thừa V20.0.7. Khôi phục mmHub gốc (trình chiếu, sơ đồ, thẻ ôn tập), thêm đường dẫn từ Bài giảng, dừng phiên đa phương tiện khi chuyển trang chính.
- Giữ giọng Việt cục bộ; bỏ liên kết MP3 cũ trong màn hình đa phương tiện, giữ video và hướng dẫn chữ. Thêm kiểm tra thành phần DOM và hỗ trợ giọng đọc.
- Sửa mô tả số bài Python ở trang chủ cũ; cập nhật kiểm thử 500 bài và 560 mục tổng cộng; cập nhật URL video có query phiên bản.
- Khôi phục hai tài liệu hướng dẫn trong cache PWA, 96 tài nguyên; đồng bộ kỳ vọng số lượng và phiên bản trong kiểm thử.
- Node: 47/51 bộ đạt, 1597 tiêu chí PASS trong các bộ đạt. Trước đó 42/51. Một phần cải thiện do đồng bộ kiểm thử lịch sử.
- 4 bộ còn lỗi: V8.0 (nút readiness sidebar), V8.2 (PPTX nạp sẵn), V9.5 (nút bài học tích hợp), V10.1 (trang chủ hiện hành khác bố cục lịch sử). Giữ nguyên các điều kiện này để tiếp tục phân tích.
- Giữ nạp PPTX khi khởi động để không làm hỏng xuất tài liệu hiện có; chưa đo hiệu năng. Không sửa dữ liệu học liệu, cấu hình Google Form hoặc khóa lưu tiến độ.
- Chưa kiểm thử trình duyệt/thiết bị thật, Google Form, xuất tài liệu thực tế, triển khai GitHub hay thẩm định học liệu.

## Nhật ký Node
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
FAIL TEST-V8.0.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: sidebar readiness button
    at check (/tmp/v208/TEST-V8.0.cjs:6:76)
    at Object.<anonymous> (/tmp/v208/TEST-V8.0.cjs:44:1)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at Function._load (node:internal/modules/cjs/loader:1282:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:36:49 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: false,
  expected: true,
  operator: '=='
}

Node.js v22.16.0

PASS TEST-V8.1.cjs — 47
FAIL TEST-V8.2.cjs
AssertionError [ERR_ASSERTION]: PPTX script not in startup HTML
    at check (/tmp/v208/TEST-V8.2.cjs:6:76)
    at /tmp/v208/TEST-V8.2.cjs:9:1
    at Object.<anonymous> (/tmp/v208/TEST-V8.2.cjs:49:3)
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
FAIL TEST-V9.5.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: script referenced and lesson buttons available
    at check (/tmp/v208/TEST-V9.5.cjs:6:76)
    at Object.<anonymous> (/tmp/v208/TEST-V9.5.cjs:47:1)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at Function._load (node:internal/modules/cjs/loader:1282:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:36:49 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: false,
  expected: true,
  operator: '=='
}

Node.js v22.16.0

PASS TEST-V9.6.cjs — 38
PASS TEST-V9.7.cjs — 26
PASS TEST-V9.8.cjs — 31
PASS TEST-V9.9.cjs — 18
PASS TEST-V10.0.cjs — 22
FAIL TEST-V10.1.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: student landing has five routes
    at check (/tmp/v208/TEST-V10.1.cjs:6:76)
    at Object.<anonymous> (/tmp/v208/TEST-V10.1.cjs:8:1)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at Function._load (node:internal/modules/cjs/loader:1282:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:36:49 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: false,
  expected: true,
  operator: '=='
}

Node.js v22.16.0

PASS TEST-V20.0.1.cjs — 6
PASS TEST-V20.0.3.cjs — 7
PASS TEST-V20.0.5.cjs — 5
PASS TEST-V20.0.6.cjs — 6
47/51 suites passed; 1597 numbered PASS checks in passing suites.

```
