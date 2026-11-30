# EduVision AI Math Lab — Sổ tay kiến trúc

- Trang học công khai: https://minhnhatdepzai.github.io/EduVisionAI-Math-Lab/ai-guide/
- Sơ đồ tổng: https://minhnhatdepzai.github.io/EduVisionAI-Math-Lab/ai-guide/full-flow.html
- Ứng dụng local phiên này: http://127.0.0.1:5174/ (5173 đang do Hair Salon sử dụng).

12 bài cho người mới, 8 luồng/48 bước có đầu vào–xử lý–đầu ra–lý do, 3 lab mô phỏng và 48 câu phỏng vấn Junior–Middle. Sơ đồ chung 33 thành phần/33 liên kết có motion, zoom, sáng/tối và export PNG/SVG. Có search không dấu, tiến độ local, đồng hồ luyện 90 giây, quiz và in/PDF.

## Snapshot và nguồn

Bản cục bộ ngày 01/12/2026 đã có Playground mới, khác source GitHub tại `2fcd753f008e3f1628a5780422f0b121e4ed6d12`. Không copy toàn bộ source cục bộ lên GitHub để hợp thức hóa link. `source-notes.html` chứa trích đoạn có số dòng, hash toàn file và giải thích phạm vi. Sơ đồ được kiểm với snapshot Git nội bộ local-only `f81af63a5b42787ddc8b95397f11d878f63d4504`; revision này không được giả thành commit public. Gói công khai không có `.env`, database, model weight hoặc dữ liệu học sinh.

- Hiện tại: main → MathLabPage export QuizPage → quiz và WordProblemLab.
- Quiz: toán/biểu thức xác định, decision tree JSON/luật chọn view, IndexedDB và localStorage.
- Hệ phù hợp grammar: fast-path định thức/phép thế trước model; có giới hạn parser và số JavaScript.
- Đề chữ/ảnh: generate/review, có thể repair/review một lượt. Reviewer mặc định cùng model. Schema gửi provider, sau đó frontend parse JSON; chưa có validator toàn shape tại call site này.
- Ảnh: ≤50 MiB, cạnh dài ≤2048, JPEG .92, TIFF trang đầu. Timeout chung text/ảnh 120/180 giây khi API trình duyệt hỗ trợ.
- Backend semantic/planner/scene/auth/history có trong đường tích hợp khác, chưa chạy toàn stack trong phiên.
- RAG, LangGraph, Langfuse là khả năng mở rộng được giải thích và gắn nhãn đề xuất. Không có integration trong đường Playground đã truy.
- Training/LoRA/QLoRA và ledger không đồng nghĩa model đã promote. Metric lịch sử không được gọi là kết quả mới đo.

## Chạy và xem offline

Ứng dụng trên máy đã có dependencies và model `qwen3.5:9b-q8_0`. Khi cổng mặc định bị ứng dụng khác giữ:

```sh
cd frontend
VITE_FRONTEND_PORT=5174 npm run dev -- --host 127.0.0.1 --port 5174
```

Để xem riêng guide:

```sh
python3 -m http.server 4313 --bind 127.0.0.1 --directory docs/ai-guide
```

Hoặc mở `index.html` bằng file://. Không cần API key, không gọi model từ guide. Không JavaScript vẫn đọc được 12 bài và SVG; lab/câu hỏi cần JS. URL loopback chỉ dùng trên máy có dịch vụ, không phải URL AI công khai.

## Kiểm chứng

`npm test`: 27 tests hiện hành pass; `npm run build` pass (có cảnh báo chunk HEIC lớn). Không sửa runtime/model để tạo guide. Các ca UI thật dùng dữ liệu synthetic:

- Hệ x+y=5; x-y=1: x=3;y=2, không có model request.
- Bài 15 quyển vở bán 6: đáp số 9, hai calls qwen3.5:9b-q8_0. Bảng dữ kiện mất giá trị và phần kiểm/tip chưa đủ chặt, dù reviewer đồng ý. Đây là hạn chế được công khai, không gọi toàn lời giải là đạt.
- Ảnh 3x+5=20: x=5, hai calls cùng model. Một ảnh đơn giản không xác nhận mọi loại ảnh hoặc mọi đề.

Guide kiểm các bước, labs, bộ lọc/progress, timer/quiz, print/PDF, file://, JS-disabled và layout 320/390/768/1024/1440. Browser mobile là bằng chứng browser, không phải app native. Sơ đồ qua validate/deliver/check/browser-check; screenshot desktop/mobile được đọc trước bàn giao. Evidence local tại `output/playwright/ai-guide/`, không đóng gói vào Pages.

## Xuất bản

Workflow `ai-guide-pages.yml` chạy trên nhánh bàn giao `FE-update-and-remove-`, không push main. `package-public.mjs` dùng danh sách 9 asset chính xác, thêm version.json chứa commit/hash/bytes, root index và favicon. Exclude candidate, receipt, README, backend, training và runtime data. `deploy-pages.mjs` deploy đúng artifact ID trả từ upload qua Pages API/OIDC.

Candidate `full-flow.architecture.json` có thể sửa để sinh lại bằng Archify. Giữ nguyên HTML/SVG renderer xuất để không làm mất provenance; các dòng whitespace trong artifact là của renderer.
