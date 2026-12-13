# Báo cáo V20.0.6 FREE

Kế thừa V20.0.5. Cập nhật cache 20.0.6; 94 tài nguyên. Điều chỉnh 40 bộ kiểm thử có định danh hoặc số tài nguyên lỗi thời; lưu bản gốc. Không coi tỷ lệ tăng là bằng chứng đã sửa mọi lỗi ứng dụng. 38/51 bộ đạt, 13 chưa đạt; 1263 tiêu chí trong bộ đạt. 6/6 kiểm thử PWA mới đạt trong Node VM. Không kiểm thử thiết bị thật, Google Form, triển khai GitHub hay toàn bộ học liệu. Không thay đổi dữ liệu học tập hoặc cấu hình Google Form.

## Nhật ký
```text
PASS TEST-V4.3.cjs — 22
PASS TEST-V4.4.cjs — 22
PASS TEST-V4.5.cjs — 33
PASS TEST-V5.0.cjs — 26
PASS TEST-V5.1.cjs — 29
FAIL TEST-V5.2.cjs
performance-monitor.js:14
function pfRequireSlides(){if(pfSlidesReady())return true;pfLoadSlides();throw Error('Đang chuẩn bị mẫu PowerPoint. Hãy bấm xuất lại sau khi tải xong. Nếu chưa tải được, kiểm tra mạng hoặc PWA rồi thử lại.');}
                                                                         ^

Error: Đang chuẩn bị mẫu PowerPoint. Hãy bấm xuất lại sau khi tải xong. Nếu chưa tải được, kiểm tra mạng hoặc PWA rồi thử lại.
    at pfRequireSlides (performance-monitor.js:14:80)
    at ecoPptx (ecosystem.js:21:217)
    at evalmachine.<anonymous>:1:1
    at Script.runInContext (node:vm:149:12)
    at Object.runInContext (node:vm:301:6)
    at run (/tmp/atc206/TEST-V5.2.cjs:6:17)
    at /tmp/atc206/TEST-V5.2.cjs:38:46
    at check (/tmp/atc206/TEST-V5.2.cjs:6:89)
    at Object.<anonymous> (/tmp/atc206/TEST-V5.2.cjs:38:1)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)

Node.js v22.16.0

PASS TEST-V5.3.cjs — 34
PASS TEST-V5.4.cjs — 34
PASS TEST-V5.5.cjs — 44
PASS TEST-V6.0.cjs — 41
PASS TEST-V6.1.cjs — 30
PASS TEST-V6.2.cjs — 30
FAIL TEST-V6.3.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: voice filter rejects nonlocal and non-Vietnamese
    at check (/tmp/atc206/TEST-V6.3.cjs:6:82)
    at Object.<anonymous> (/tmp/atc206/TEST-V6.3.cjs:19:1)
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

PASS TEST-V6.4.cjs — 40
PASS TEST-V6.5.cjs — 40
PASS TEST-V7.0.cjs — 36
FAIL TEST-V7.1.cjs
tin-hoc-110.js:16
function thVoicePanel(root,content){if(!root)return;root.classList.add('th-voice');root.innerHTML='<label>Giọng đọc tiếng Việt<select aria-label="Chọn giọng tiếng Việt"></select></label><label>Tốc độ đọc<select class="atc-rate" aria-label="Tốc độ đọc"><option value="0.85">Chậm</option><option value="1" selected>Vừa</option><option value="1.1">Nhanh</option></select></label><div class="th-buttons"><button type="button">Nghe thử</button><button type="button">Dừng</button></div><p role="status">Chỉ phát khi bạn nhấn nút. Nếu không có giọng tiếng Việt, hãy đọc nội dung trên màn hình.</p>';const select=root.querySelector('select'),status=root.querySelector('p'),buttons=root.querySelectorAll('button');let voices=[];const refresh=()=>{try{voices=window.speechSynthesis.getVoices().filter(v=>/^vi(?:-|_)/i.test(v.lang)||v.lang==='vi')}catch{voices=[]}select.replaceChildren(...voices.map((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v.name;return o}));if(!voices.length){const o=document.createElement('option');o.textContent='Chưa có giọng tiếng Việt';select.append(o)}buttons[0].disabled=!voices.length};refresh();if(window.speechSynthesis){const listener=()=>{if(!root.isConnected){speechSynthesis.removeEventListener('voiceschanged',listener);return}refresh()};speechSynthesis.addEventListener?.('voiceschanged',listener)}buttons[0].onclick=()=>{thStop();const v=voices[Number(select.value)];if(!v){status.textContent='Thiết bị chưa có giọng tiếng Việt.';return}const epoch=thEpoch,u=new SpeechSynthesisUtterance(content);u.voice=v;u.lang=v.lang;u.rate=Number(root.querySelector(".atc-rate")?.value)||1;u.pitch=1;u.onstart=()=>{if(epoch===thEpoch)status.textContent='Đang đọc.'};u.onend=()=>{if(epoch===thEpoch)status.textContent='Đã đọc xong.'};u.onerror=()=>{if(epoch===thEpoch)status.textContent='Không phát được giọng đọc. Hãy thử Safari hoặc đọc nội dung.'};thUtterance=u;speechSynthesis.speak(u)};buttons[1].onclick=()=>{thStop();stat
PASS TEST-V7.2.cjs — 35
FAIL TEST-V7.3.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: approved DOCX and PPTX blobs generated
    at check (/tmp/atc206/TEST-V7.3.cjs:6:82)
    at Object.<anonymous> (/tmp/atc206/TEST-V7.3.cjs:40:1)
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

PASS TEST-V7.4.cjs — 40
PASS TEST-V7.5.cjs — 43
FAIL TEST-V7.6.cjs
performance-monitor.js:14
function pfRequireSlides(){if(pfSlidesReady())return true;pfLoadSlides();throw Error('Đang chuẩn bị mẫu PowerPoint. Hãy bấm xuất lại sau khi tải xong. Nếu chưa tải được, kiểm tra mạng hoặc PWA rồi thử lại.');}
                                                                         ^

Error: Đang chuẩn bị mẫu PowerPoint. Hãy bấm xuất lại sau khi tải xong. Nếu chưa tải được, kiểm tra mạng hoặc PWA rồi thử lại.
    at pfRequireSlides (performance-monitor.js:14:80)
    at ecoPptx (ecosystem.js:21:217)
    at evalmachine.<anonymous>:1:1
    at Script.runInContext (node:vm:149:12)
    at Object.runInContext (node:vm:301:6)
    at run (/tmp/atc206/TEST-V7.6.cjs:6:17)
    at /tmp/atc206/TEST-V7.6.cjs:38:41
    at Object.<anonymous> (/tmp/atc206/TEST-V7.6.cjs:59:3)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)

FAIL TEST-V7.7.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: 180 Python items
    at check (/tmp/atc206/TEST-V7.7.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V7.7.cjs:11:1)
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

FAIL TEST-V7.8.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: approved word and slides blob
    at check (/tmp/atc206/TEST-V7.8.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V7.8.cjs:42:1)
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

PASS TEST-V7.9.cjs — 44
FAIL TEST-V8.0.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: sidebar readiness button
    at check (/tmp/atc206/TEST-V8.0.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V8.0.cjs:44:1)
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

FAIL TEST-V8.1.cjs
AssertionError [ERR_ASSERTION]: only local Vietnamese voices
    at check (/tmp/atc206/TEST-V8.1.cjs:6:76)
    at /tmp/atc206/TEST-V8.1.cjs:23:1
    at Object.<anonymous> (/tmp/atc206/TEST-V8.1.cjs:58:3)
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

PASS TEST-V8.2.cjs — 36
PASS TEST-V8.3.cjs — 49
PASS TEST-V8.4.cjs — 42
PASS TEST-V8.5.cjs — 49
PASS TEST-V8.6.cjs — 49
PASS TEST-V8.7.cjs — 54
PASS TEST-V8.8.cjs — 47
PASS TEST-V8.9.cjs — 26
FAIL TEST-V9.0.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: launch learn step 2 mmHub
    at check (/tmp/atc206/TEST-V9.0.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V9.0.cjs:29:89)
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

PASS TEST-V9.1.cjs — 39
PASS TEST-V9.2.cjs — 40
PASS TEST-V9.3.cjs — 37
PASS TEST-V9.4.cjs — 35
FAIL TEST-V9.5.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: script referenced and lesson buttons available
    at check (/tmp/atc206/TEST-V9.5.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V9.5.cjs:47:1)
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
FAIL TEST-V10.0.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: PWA assets unique and present
    at check (/tmp/atc206/TEST-V10.0.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V10.0.cjs:28:1)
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

FAIL TEST-V10.1.cjs
node:internal/assert/utils:281
    throw err;
    ^

AssertionError [ERR_ASSERTION]: student landing has five routes
    at check (/tmp/atc206/TEST-V10.1.cjs:6:76)
    at Object.<anonymous> (/tmp/atc206/TEST-V10.1.cjs:8:1)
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
38/51 suites passed; 1263 numbered PASS checks in passing suites.

```
