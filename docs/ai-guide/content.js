window.EDUVISION_GUIDE = {
  "revision": "f81af63a5b42787ddc8b95397f11d878f63d4504",
  "chapters": [
    {
      "title": "EduVision AI Math Lab giúp học sinh làm gì?",
      "subtitle": "Đi từ đề bài đến cách hiểu, phép tính và hình minh họa.",
      "paragraphs": [
        "Một học sinh nhập “Có 15 quyển vở, bán 6 quyển, còn bao nhiêu?”. Đáp số 9 chưa đủ: em cần thấy 15 là ban đầu, 6 là phần bớt và phép trừ biểu diễn phần còn lại. Dự án dùng câu hỏi, lời giải từng bước và hình trực quan để hỗ trợ cách hiểu đó.",
        "Giao diện hiện được mở từ main.jsx → MathLabPage.jsx → QuizPage.jsx. Nó có hai khu: đố vui số học và phòng giải đề chữ/ảnh lớp 1–9. Khu đố vui chủ yếu chạy trong trình duyệt. Khu đề tự nhập có nhánh giải trực tiếp bằng code và nhánh gọi model local.",
        "Bản trên máy đã có Playground mới hơn bản GitHub hiện tại. Sổ tay này ghi snapshot mã cục bộ ngày 01/12/2026, kèm đoạn mã và SHA-256. Không dùng commit cũ trên GitHub làm bằng chứng cho một file chưa có ở commit đó.",
        "Trang đang đọc là tài liệu tĩnh để học kiến trúc, không phải cổng giải toán thật. Các bàn thực hành là mô phỏng; ứng dụng local đang chạy ở cổng 5174 cần Ollama khi dùng AI."
      ],
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    },
    {
      "title": "Frontend, proxy, Ollama và backend khác nhau thế nào?",
      "subtitle": "Theo một yêu cầu HTTP thay vì học thuộc tên công cụ.",
      "paragraphs": [
        "Frontend là giao diện React trong trình duyệt: ô nhập, nút giải, hình, trạng thái chờ và lỗi. Vite phục vụ giao diện khi phát triển. Khi code gọi /ollama/api/chat, proxy của Vite chuyển yêu cầu sang Ollama local và bỏ tiền tố /ollama.",
        "Ollama là tiến trình chạy model, mặc định ở 127.0.0.1:11434. Từ “local” ở đây chỉ máy chạy dịch vụ. Nó không có nghĩa mỗi điện thoại mở trang sẽ tự có model, cũng không có nghĩa model nằm trong file JavaScript tải xuống.",
        "Backend Python FastAPI của Math Lab đầy đủ là đường tích hợp khác, có TeacherUser, analyze, plan, history và feedback. Playground hiện tại không đi qua các route đó cho mọi lượt giải. Không được ghép hai đường thành một request tưởng tượng.",
        "GitHub Pages chỉ phục vụ file HTML/CSS/JS. Nó không chạy Python hoặc proxy Vite và không thay Ollama trên máy. Muốn triển khai ứng dụng AI thật phải thiết kế backend, quyền truy cập, giới hạn request và nơi chạy model riêng."
      ],
      "source": "frontend/vite.config.js"
    },
    {
      "title": "Đố vui số học hoạt động mà không cần LLM",
      "subtitle": "Code sinh câu, tính kết quả, dựng lựa chọn và ghi lượt chơi.",
      "paragraphs": [
        "createQuestion chọn câu từ kho đã lọc hoặc sinh toán hạng theo phép tính/mức độ. Danh sách câu gần đây giúp giảm lặp. Phép chia trong trò chơi mặc định có thương nguyên và mẫu khác 0; bài chia cho 0 vẫn có thể được giải thích trong khu biểu thức tự nhập.",
        "gameReducer quản lý trạng thái: đang trả lời, trình diễn, kết quả và câu tiếp theo. Bộ đếm trả lời khác thời gian xem hình: hết thời gian trả lời không đồng nghĩa phải đóng lời giải. requestAnimationFrame cập nhật tiến độ hoạt cảnh, không tự tính lại đáp án bằng AI.",
        "recommendView thử cây quyết định trong visual-model.json sau các nhánh ưu tiên, rồi kiểm kiểu hình có hợp lệ. Nếu không có cây hoặc nhãn không phù hợp, code có fallback. Cây chọn cách trình bày, không phải LLM giải bài.",
        "Lượt quiz lưu trong IndexedDB; cài đặt nằm ở localStorage. Thống kê trên máy này không phải tài khoản học tập đồng bộ. Không được nói mọi lời giải chữ/ảnh cũng đã lưu vào database vì code quiz có hàm saveAttempt."
      ],
      "source": "frontend/src/features/arithmetic-quiz/engine.js"
    },
    {
      "title": "Biểu thức và hệ phương trình: ưu tiên kiểm toán học",
      "subtitle": "Parser giữ cấu trúc; solver kiểm lại bằng phép thế.",
      "paragraphs": [
        "Khu biểu thức tự nhập dùng BigInt và phân số hữu tỉ trong code để giữ độ chính xác với số nguyên lớn. Parser phải hiểu toàn bộ chuỗi, tôn trọng ngoặc và thứ tự nhân/chia trước cộng/trừ. Chuỗi không hiểu phải báo lỗi thay vì bỏ phần khó.",
        "Với hệ hai phương trình tuyến tính phù hợp grammar, solveWordProblem gọi solveLinearSystemDeterministic trước model. Ví dụ x+y=5; x-y=1 cho D=-2, x=3, y=2. Hai phép thế 3+2=5 và 3-2=1 là bằng chứng số học cho nghiệm này.",
        "Nhánh hệ hiện dùng số JavaScript và ngưỡng gần 0 cho định thức, không phải thư viện đại số ký hiệu vô hạn chính xác. Grammar hệ không bao phủ mọi cách viết. Nếu không nhận được, code có thể đi tiếp sang LLM; cần xem nhánh thực tế mới biết yêu cầu có gọi AI không.",
        "Không nhầm “có bộ giải tất định” với “mọi lời giải LLM đều đã được solver chứng minh”. Hai nhánh có giới hạn khác nhau. Tình huống suy biến hoặc hệ số quá lớn vẫn cần ca kiểm riêng."
      ],
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "title": "Một lần gọi LLM/VLM gồm những gì?",
      "subtitle": "Prompt + schema + context → JSON dự kiến → parse.",
      "paragraphs": [
        "LLM sinh văn bản; VLM còn nhận ảnh. Prompt là chỉ dẫn và đề bài gửi vào một lần gọi. Context là phần nội dung model được nhìn thấy ở lần đó. Token là đơn vị của bộ tách, không mặc định một từ tiếng Việt bằng một token.",
        "chat gửi model, messages, format JSON Schema, stream:false, think:false, temperature:0, seed cố định, num_ctx:8192 và num_predict:2048. Schema mô tả givens, steps, answer, visual và trường cần soát. Ngữ pháp JSON giúp cấu trúc đầu ra; nó không chứng minh đáp án đúng.",
        "Code nhận message.content hoặc message.thinking/response tùy bản Ollama, bỏ hàng rào markdown rồi JSON.parse. Tại call site này chưa có validator runtime đầy đủ như Zod/Ajv để kiểm lại toàn bộ cấu trúc sau parse. Không được gán cơ chế Pydantic của backend cũ cho đường frontend này.",
        "Model cấu hình mặc định là qwen3.5:9b-q8_0. Trang ghi riêng bằng chứng chạy thử, vì tên mặc định trong source chưa đủ xác nhận một server đang nạp model nào. Q8 nói tới lượng tử hóa, không tự chứng minh model đã fine-tune theo dự án."
      ],
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "title": "Giải, soát, sửa, soát lại: vì sao vẫn có thể sai?",
      "subtitle": "Hai lượt tối thiểu; thêm hai lượt nếu cần sửa, không lặp vô hạn.",
      "paragraphs": [
        "Đề chữ không đi fast-path được gửi tới model để tạo solution. Lượt thứ hai nhận đề gốc và solution, rồi trả review gồm verdict, answer_matches, corrected_answer và issues. Reviewer được yêu cầu tự giải lại; tuy vậy mặc định REVIEW_MODEL bằng chính MODEL.",
        "Nếu verdict khác correct, answer_matches=false hoặc solution.requires_review=true, code gọi sửa toàn bộ lời giải một lượt rồi review lại. Tổng thường là 2 hoặc 4 model calls. Đây là điều phối bằng hàm JavaScript hiện tại, chưa phải LangGraph.",
        "Model tự soát có thể lặp lại cùng lỗi. Trường confidence là số model tự báo, chưa được hiệu chỉnh để đọc như xác suất đúng thực nghiệm. UI “Đã giải lại khớp” là trạng thái hai lượt đồng ý, không phải xác nhận độc lập của giáo viên hoặc chứng minh toán học.",
        "Sau một lượt sửa, nếu vẫn không khớp, giao diện cảnh báo “Cần kiểm tra thêm”. Khi reviewer đề xuất đáp số khác, cả đáp số và phần đang đối chiếu được hiển thị. Không nên giấu mâu thuẫn để tạo cảm giác luôn thành công."
      ],
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "title": "Ảnh đề toán đi qua những bước nào?",
      "subtitle": "Kiểm tệp → giải mã → thu nhỏ → JPEG → VLM đọc và soát từ ảnh gốc.",
      "paragraphs": [
        "prepareMathImage từ chối tệp rỗng hoặc lớn hơn 50 MiB. Nó nhận diện container TIFF/HEIC bằng byte đầu và tên/MIME; TIFF dùng trang đầu, HEIC có bước chuyển đổi. Các ảnh khác thử createImageBitmap rồi Image.decode. Khả năng nhận nhiều định dạng không bảo đảm đọc được mọi tệp hỏng/mã hóa.",
        "Ảnh được giữ tỷ lệ, cạnh dài tối đa 2048px, vẽ lên nền trắng rồi xuất JPEG quality .92 và base64. Chuyển định dạng giúp thống nhất đầu vào, nhưng có thể làm mất chi tiết chữ nhỏ, nét mờ hoặc nội dung trong trang TIFF khác. Base64 là biểu diễn dữ liệu, không phải mã hóa bảo mật.",
        "VLM được yêu cầu chép đề vào problem, đọc phân số/số mũ/hình và đặt requires_review nếu không đọc rõ. Reviewer và lượt sửa đều nhận lại ảnh gốc đã chuẩn hóa, giúp đối chiếu OCR thay vì chỉ tin bản chép của lần đầu.",
        "Luồng chữ có tổng thời gian chờ 120 giây, ảnh 180 giây nếu AbortSignal.any/timeout được hỗ trợ; đây là ngân sách chung cho các calls, không phải 180 giây cho mỗi lần. Timeout hay lỗi parse phải được ghi nhận là thất bại, không phải một bài giải sai được coi như đúng."
      ],
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "title": "Hình được vẽ bằng code, dữ liệu hình vẫn cần kiểm",
      "subtitle": "React dựng cảnh có giới hạn; AI không tự xuất ảnh minh họa tùy ý.",
      "paragraphs": [
        "Mỗi step chứa visual.type, values, labels, title và relation. Component Visual chọn nhánh SVG/HTML tương ứng như objects, bar, number_line, fraction, geometry, graph, table hoặc formula; fast-path hệ có linear_system. Đây là cảnh được lập trình, không phải diffusion tạo ảnh.",
        "Ví dụ phép trừ cần giữ nghĩa ban đầu/phần bớt/phần còn lại. Một hàng chấm đẹp mà đặt sai số hoặc đổi sai đơn vị vẫn là hình sai. Sự đồng bộ giữa narration, expression, result và hình quan trọng hơn hiệu ứng trang trí.",
        "Ở renderer đề chữ hiện tại, values được đổi sang số, giới hạn 30 phần tử và có giá trị thay thế cho một số dữ liệu không hữu hạn. Cách phòng lỗi UI này không phải kiểm chứng toán học. Nó cần được đánh giá nếu giá trị nguồn bị thiếu hoặc sai.",
        "Người dùng có nút chuyển bước, tạm dừng và đọc không giới hạn thời gian. Tự động qua bước sau 3,6 giây chỉ điều khiển trình bày. Backend MathScene/VisualPlan và bộ renderer legacy phong phú hơn không phải cùng component Visual đang chạy ở Playground."
      ],
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "title": "Pipeline Math Lab tích hợp đầy đủ nằm ở đâu?",
      "subtitle": "Có trong mã nguồn, tách với đường Playground đã chạy hôm nay.",
      "paragraphs": [
        "FastAPI math_lab.py có capabilities, analyze/text, analyze/image và plan. Các route cần TeacherUser. Analyzer nhận đầu vào, grammar/model provider tạo semantic data; Foundation dùng decision engine, pedagogy planner và VisualPlanBuilder để tạo scene trung lập với renderer.",
        "MathSemanticModel tách thực thể, đại lượng đã biết, ẩn cần tìm và quan hệ. PedagogyPlan mô tả cách giải; MathScene/MathWorldState mô tả trạng thái hình. Sự phân lớp cho phép kiểm dữ liệu trước khi dựng cảnh và thay renderer mà không để model điều khiển DOM tùy ý.",
        "History/feedback backend theo user và đi qua storage. Feedback không tự trở thành dữ liệu huấn luyện. Một hệ thống lớp học cần quyền sở hữu, lưu trữ và kiểm soát dữ liệu học sinh; IndexedDB của quiz không thay thế lớp đó.",
        "Checkout bàn giao hiện thiếu một số thành phần dùng chung để chạy cả stack như bản EduVision gốc. Phiên này chạy Playground và Ollama, không tuyên bố đã khởi động auth, PostgreSQL, NATS, MinIO hay toàn bộ backend bằng cách chỉ mở giao diện."
      ],
      "source": "master_be/app/api/math_lab.py"
    },
    {
      "title": "RAG, LangGraph, Langfuse: đặt đúng vai trò",
      "subtitle": "Giải thích khả năng mở rộng; chưa gắn nhãn những thứ chưa có trong đường chạy.",
      "paragraphs": [
        "RAG là truy xuất nguồn rồi thêm vào context trước khi sinh đáp án. Nếu bổ sung học liệu, luồng đề xuất là tài liệu có quyền → chia đoạn → embedding/chỉ mục → tìm theo câu hỏi/lớp → chọn đoạn → LLM trả lời kèm nguồn. RAG giúp có căn cứ học liệu, không thay phép kiểm số học hoặc tự biến nguồn thành sự thật.",
        "LangGraph mô hình hóa điều phối bằng state, node, edge và điều kiện chuyển. Có thể chuyển solve → review → repair một lượt → review thành graph để dễ quan sát. Muốn resume phải cấu hình checkpointer và quản lý state; không được nói import thư viện là tự có checkpoint.",
        "Langfuse quan sát lần chạy: một trace cha, các observation cho chuẩn hóa ảnh, generate, review, repair, cùng model, token, độ trễ và kết quả kiểm. Đó là thiết kế đề xuất ở đây. Không có bằng chứng Playground hiện gửi trace thật chỉ từ log Ollama hoặc tên framework.",
        "Trong đường main → QuizPage → wordProblemService đã truy, chưa có RAG, LangGraph hoặc Langfuse. Bàn kiến trúc dùng nhãn “đề xuất”, không gọi dịch vụ hay gửi ảnh học sinh. Chỉ thêm công cụ khi có vấn đề cụ thể và phép đo trước/sau."
      ],
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "title": "Training, LoRA, QLoRA và model được đưa vào dùng",
      "subtitle": "Giảm loss chưa đủ; cần artifact nạp lại được và holdout.",
      "paragraphs": [
        "Cây quyết định chọn visual được train và export thành JSON; đó là machine learning cho nhiệm vụ chọn kiểu hình. DistilBERT LoRA cho chọn kiểu hình và QLoRA VLM là các thí nghiệm khác; không được nói chúng đều chạy chỉ vì cùng thư mục training.",
        "LoRA học adapter nhỏ; QLoRA thường kết hợp lượng tử hóa base với adapter để tiết kiệm bộ nhớ. Một lần fine-tune thật cần dữ liệu có quyền, optimizer updates, checkpoint/adapter có định danh, khả năng reload và đánh giá chưa dùng để chỉnh.",
        "Ledger ghi pilot Qwen3-0.6B trên GSM8K có 3/20 đúng ở cả base và adapter; run 100 bước đạt 14/50 ở cả hai. Đây là kết quả lịch sử của tập nhỏ, không phải điểm mới đo hôm nay. Hai ứng viên không được promote vì không tăng exact match, dù loss giảm.",
        "Cấu hình hoặc thư mục mang tên checkpoint không chứng minh model đang phục vụ. Cần nối từ artifact/hash → model selector → request thật. Không tự train, thay model hoặc quảng bá candidate khi công việc hiện tại là chạy app và làm tài liệu."
      ],
      "source": "training/math_lab/benchmarks/model_ledger.json"
    },
    {
      "title": "Kể lại dự án khi phỏng vấn full-stack + AI",
      "subtitle": "Nói phần đã làm, bằng chứng và giới hạn bằng ví dụ.",
      "paragraphs": [
        "Giới thiệu trong 30 giây: “EduVision Math Lab giúp học sinh hiểu toán qua từng bước và hình. Playground dùng code cho quiz/biểu thức, có fast-path hệ phương trình. Đề chữ/ảnh còn lại gọi Ollama theo JSON Schema, soát và sửa tối đa một lượt. React dựng cảnh từ dữ liệu; backend tích hợp đầy đủ là đường khác có auth, semantic planning và storage.”",
        "Khi bị hỏi AI đúng bao nhiêu, tách correctness đáp án, OCR, dữ kiện/đơn vị, cảnh minh họa, trạng thái cảnh báo, tỷ lệ timeout và độ trễ. Test logic/fixture, bài thử live và benchmark holdout là các loại bằng chứng khác nhau. Không lấy con số 71 family hay 270 fixture để nói model đúng mọi đề.",
        "Thiết kế kiểm thử gồm ca thường, thiếu dữ kiện, mâu thuẫn, ảnh mờ, chia 0, hệ suy biến, số lớn, reviewer bất đồng, response thiếu trường và model mất kết nối. Tập đánh giá cần tách theo bài gốc/template để tránh các câu gần trùng xuất hiện ở train và test.",
        "Chỉ nhận đóng góp cá nhân có thể chỉ tới mã, thay đổi và phép kiểm. Nếu chưa chạy full backend thì nói chưa chạy. Nếu chưa có trace thì nói mới thiết kế. Cách phân biệt rõ bằng chứng thường thuyết phục hơn việc kể nhiều tên thư viện."
      ],
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    }
  ],
  "flows": [
    {
      "id": "overview",
      "label": "01 · Toàn cảnh",
      "title": "Một lượt khám phá, ba cách xử lý",
      "intro": "Theo đường thực sự đang chạy; backend tích hợp là nhánh riêng trong sơ đồ.",
      "steps": [
        {
          "label": "Mở ứng dụng",
          "story": "React mở Math Playground, chưa gọi model để sinh toàn bộ trang.",
          "input": "Trình duyệt truy cập Vite cổng 5174.",
          "process": "main.jsx nạp MathLabPage; file này export QuizPage.",
          "output": "Quiz và phòng giải đề chữ/ảnh.",
          "why": "Theo import giúp biết màn hình nào thực sự đang chạy.",
          "source": "frontend/src/main.jsx"
        },
        {
          "label": "Chọn đầu vào",
          "story": "Câu quiz, biểu thức, đề chữ và ảnh có đường xử lý khác nhau.",
          "input": "Một nhu cầu học: luyện phép tính hoặc nhập bài.",
          "process": "Quiz dùng engine; đề chữ/ảnh đi WordProblemLab.",
          "output": "Đầu vào được giao đúng hàm.",
          "why": "Không phải bấm nút nào cũng cần LLM.",
          "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
        },
        {
          "label": "Thử code trước",
          "story": "Hệ tuyến tính phù hợp được giải trực tiếp bằng định thức.",
          "input": "x+y=5; x-y=1.",
          "process": "Fast-path tạo bước, nghiệm và phép thế; không gọi Ollama.",
          "output": "x=3; y=2 kèm hình giao điểm.",
          "why": "Một phép kiểm số học phù hợp có giá trị khác lời tự tin của model.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Gọi AI khi cần",
          "story": "Đề chữ khác hoặc ảnh được gửi sang Ollama theo schema.",
          "input": "Đề gốc, lớp, ảnh nếu có.",
          "process": "Vite proxy /ollama sang dịch vụ local; model sinh solution.",
          "output": "Dữ kiện, steps, visual và answer dạng JSON.",
          "why": "Schema định dạng giúp UI đọc được; chưa chứng minh đúng.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Soát và sửa",
          "story": "Một lượt review có thể dẫn tới sửa và review lại.",
          "input": "Đề gốc + solution; ảnh vẫn được gửi nếu là đầu vào ảnh.",
          "process": "Kiểm verdict/answer_matches/requires_review; sửa tối đa một lượt.",
          "output": "Review cuối và cờ correctionApplied.",
          "why": "Reviewer mặc định cùng model nên có thể cùng sai.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Dựng hình, đọc tiếp",
          "story": "Giao diện dựng cảnh đã lập trình và giữ cảnh báo khi cần.",
          "input": "Steps, visual và review.",
          "process": "React chọn nhánh hình; nút bước và timer điều khiển trình bày.",
          "output": "Hình, lời giải, đáp số và trạng thái đối chiếu.",
          "why": "Hình đẹp hoặc hai model calls không thay bằng chứng đúng toán.",
          "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
        }
      ]
    },
    {
      "id": "quiz",
      "label": "02 · Quiz & lưu trữ",
      "title": "Sinh câu → trả lời → hoạt cảnh → ghi lượt",
      "intro": "Luồng trong trình duyệt; cây quyết định chọn hình khác với LLM.",
      "steps": [
        {
          "label": "Sinh câu",
          "story": "Engine chọn từ kho hoặc sinh toán hạng trong phạm vi mức độ.",
          "input": "Operation, level, bank, recent.",
          "process": "Lọc câu gần đây; tính đáp án và tạo bốn lựa chọn.",
          "output": "Question có id, options, answer.",
          "why": "Không cần gọi AI cho phép cộng đơn giản.",
          "source": "frontend/src/features/arithmetic-quiz/engine.js"
        },
        {
          "label": "Chờ trả lời",
          "story": "Reducer giữ phase và thời gian còn lại.",
          "input": "Question và thời điểm bắt đầu.",
          "process": "Tick theo Date.now; nhận nút đáp án hoặc phím 1–4.",
          "output": "selected và remaining.",
          "why": "Thời gian trả lời khác thời gian xem lời giải.",
          "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
        },
        {
          "label": "Chọn kiểu hình",
          "story": "Cây JSON và luật dự phòng chọn góc trình bày phù hợp.",
          "input": "Phép tính, toán hạng, đáp án và model.tree.",
          "process": "Ưu tiên steps/large/zero divisor; kiểm nhãn thuộc validViews.",
          "output": "Một view hợp lệ.",
          "why": "Mất file model vẫn có fallback, không bịa hình ngoài registry.",
          "source": "frontend/src/features/arithmetic-quiz/engine.js"
        },
        {
          "label": "Chạy hoạt cảnh",
          "story": "React dùng tiến độ để dựng quan hệ giữa các số.",
          "input": "View và question.",
          "process": "requestAnimationFrame tăng progress theo speed.",
          "output": "Hình chuyển động theo đáp án đã tính.",
          "why": "Hoạt cảnh không phải bước model tự sinh ảnh.",
          "source": "frontend/src/features/arithmetic-quiz/VisualStage.jsx"
        },
        {
          "label": "Lưu lượt",
          "story": "Một id câu chỉ được ghi sau khi vào result.",
          "input": "Đáp án, lựa chọn, thời gian, kiểu hình.",
          "process": "saveAttempt dùng IndexedDB transaction.",
          "output": "Bản ghi lượt chơi trên trình duyệt.",
          "why": "IndexedDB không tự đồng bộ sang tài khoản hoặc server.",
          "source": "frontend/src/features/arithmetic-quiz/storage.js"
        },
        {
          "label": "Câu tiếp theo",
          "story": "Người học đọc tiếp hoặc bật tự chuyển sau 8 giây.",
          "input": "Cài đặt autoNext và kết quả.",
          "process": "Sinh câu mới; localStorage nhớ preferences.",
          "output": "Vòng chơi mới, lịch sử cũ còn trên máy.",
          "why": "Lỗi storage phải được phân biệt với lỗi giải toán.",
          "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
        }
      ]
    },
    {
      "id": "exact",
      "label": "03 · Code giải toán",
      "title": "Nhận hệ phương trình và kiểm nghiệm",
      "intro": "Ví dụ hệ phù hợp grammar; không hứa parser giải được mọi cách diễn đạt.",
      "steps": [
        {
          "label": "Giữ đề gốc",
          "story": "Chuỗi đề gốc vẫn có trong đối tượng solution.",
          "input": "x + y = 5; x - y = 1.",
          "process": "Tách hai phương trình bằng dấu ; hoặc xuống dòng.",
          "output": "Hai biểu thức hai vế.",
          "why": "Không đổi đề thành bài dễ hơn.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Đọc hệ số",
          "story": "Parser đọc hạng tuyến tính và kiểm phần còn lại.",
          "input": "Các vế biểu thức.",
          "process": "Chuẩn hóa về ax + by = c.",
          "output": "Hai bộ a,b,c.",
          "why": "Nếu không parse được thì fast-path trả null, không bỏ phần dư.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Tính định thức",
          "story": "Code tính D, Dx và Dy từ hai phương trình.",
          "input": "a1,b1,c1,a2,b2,c2.",
          "process": "D=a1b2-a2b1; Dx=c1b2-c2b1; Dy=a1c2-a2c1.",
          "output": "D=-2; Dx=-6; Dy=-4.",
          "why": "Định thức mô tả giao của hai đường thẳng.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Tìm nghiệm",
          "story": "Với D khác 0, tính x=Dx/D và y=Dy/D.",
          "input": "Ba định thức.",
          "process": "Phép chia số của JavaScript.",
          "output": "x=3; y=2.",
          "why": "Số học floating-point vẫn có giới hạn với hệ số khó.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Thế trở lại",
          "story": "Dùng nghiệm để tính lại hai vế trái.",
          "input": "x=3,y=2 và hai bộ hệ số.",
          "process": "Kiểm 3+2=5 và 3-2=1.",
          "output": "Các bước kiểm và đáp số.",
          "why": "Đây là kiểm toán học tại nhánh này, không phải LLM tự review.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Vẽ giao điểm",
          "story": "Cảnh linear_system nhận các hệ số và nghiệm.",
          "input": "Graph values và solution.",
          "process": "SVG vẽ hai đường, giao điểm và bước giải.",
          "output": "Một bài có thể kiểm bằng hình và phép thế.",
          "why": "Đầu vào không phù hợp grammar sẽ theo đường khác.",
          "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
        }
      ]
    },
    {
      "id": "llm",
      "label": "04 · LLM giải & soát",
      "title": "Từ đề chữ đến review cuối",
      "intro": "2 calls ở đường thuận, thêm 2 calls nếu cần sửa; có lỗi có thể dừng sớm.",
      "steps": [
        {
          "label": "Tạo prompt",
          "story": "Đề và lớp được gửi cùng vai trò giáo viên, không thêm học liệu truy xuất.",
          "input": "Đề chữ chưa được fast-path nhận.",
          "process": "Ghép systemPrompt và user message.",
          "output": "Messages cho một lần gọi.",
          "why": "Prompt không phải RAG và không tự đọc database.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Sinh JSON",
          "story": "Model được hướng xuất dữ kiện, bước và hình theo schema.",
          "input": "messages + solutionSchema.",
          "process": "POST /ollama/api/chat với context 8K, stream=false.",
          "output": "JSON dự kiến cho solution.",
          "why": "Temperature 0 vẫn có thể cho câu trả lời sai.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Parse phản hồi",
          "story": "Code chọn content/thinking/response và JSON.parse.",
          "input": "Phản hồi Ollama.",
          "process": "Bỏ hàng rào markdown, parse cú pháp.",
          "output": "Object JavaScript hoặc lỗi parse.",
          "why": "Cú pháp hợp lệ khác kiểm toàn bộ schema và khác đúng toán.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Review",
          "story": "Một lần gọi riêng nhận đề và solution để đối chiếu.",
          "input": "Đề gốc + lời giải.",
          "process": "REVIEW_MODEL mặc định bằng MODEL.",
          "output": "verdict, answer_matches, issues, confidence.",
          "why": "Hai lượt gọi không tạo thành hai nguồn độc lập.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Sửa có giới hạn",
          "story": "Khi review bất đồng hoặc requires_review, yêu cầu sửa toàn bộ.",
          "input": "Solution cũ + nhận xét.",
          "process": "Sửa một lượt rồi review lại; không vòng lặp vô hạn.",
          "output": "solution mới, review cuối, correctionApplied=true.",
          "why": "Giới hạn lượt giúp chặn tăng chi phí và thời gian vô hạn.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Hiện trạng thái",
          "story": "Giao diện đánh dấu cần soát khi review cuối chưa đạt.",
          "input": "solution và review.",
          "process": "needsReview kiểm verdict, answer_matches, requires_review.",
          "output": "Lời giải kèm cảnh báo và đáp số đang đối chiếu nếu có.",
          "why": "Confidence tự báo không phải xác suất đã đo.",
          "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
        }
      ]
    },
    {
      "id": "image",
      "label": "05 · Đọc ảnh",
      "title": "Từ tệp ảnh đến lời giải có đối chiếu",
      "intro": "Ví dụ là ảnh đề synthetic; không gửi ảnh hay thông tin của học sinh thật.",
      "steps": [
        {
          "label": "Kiểm tệp",
          "story": "Từ chối ảnh rỗng hoặc vượt 50 MiB.",
          "input": "File từ input hoặc kéo thả.",
          "process": "Kiểm Blob, size, container/mime/tên.",
          "output": "Tệp hợp lệ để thử giải mã.",
          "why": "Đuôi .png không tự chứng minh nội dung là ảnh.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Giải mã",
          "story": "TIFF/HEIC có đường giải mã riêng.",
          "input": "Byte ảnh.",
          "process": "TIFF lấy trang đầu; HEIC chuyển đổi; còn lại bitmap hoặc Image.decode.",
          "output": "Nguồn ảnh cùng width/height.",
          "why": "Không hứa mọi ảnh hỏng hoặc mọi trang TIFF đều được xử lý.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Chuẩn hóa",
          "story": "Giữ tỷ lệ và đặt cạnh dài tối đa 2048 pixel.",
          "input": "Ảnh đã decode.",
          "process": "Canvas nền trắng, xuất JPEG .92 và base64.",
          "output": "Ảnh thống nhất cho model.",
          "why": "Thu nhỏ có thể làm chữ nhỏ khó đọc; base64 không phải mã hóa bảo mật.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "VLM đọc và giải",
          "story": "Model nhận lại ảnh trong user message.",
          "input": "Ảnh chuẩn hóa + lớp + chỉ dẫn.",
          "process": "Đọc nguyên văn vào problem; tạo steps và visual theo schema.",
          "output": "Solution đầu tiên.",
          "why": "Không đoán ký hiệu mờ chỉ để có đáp án.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Soát từ ảnh",
          "story": "Reviewer không chỉ nhìn văn bản OCR lần đầu.",
          "input": "Ảnh chuẩn hóa + solution.",
          "process": "Gửi images ở review, repair và review sau sửa.",
          "output": "Các lần đối chiếu ảnh và toán.",
          "why": "Ảnh gốc giúp phát hiện lỗi chép đề nhưng cùng model vẫn có thể lặp lỗi.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Hiện kết quả/lỗi",
          "story": "Toàn chuỗi chia sẻ ngân sách thời gian chờ ảnh.",
          "input": "Review cuối hoặc exception.",
          "process": "Dùng timeout 180 giây khi trình duyệt hỗ trợ; UI báo lỗi/cần kiểm tra.",
          "output": "Kết quả có điều kiện hoặc lỗi rõ.",
          "why": "Timeout không được tính thành bài giải thành công.",
          "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
        }
      ]
    },
    {
      "id": "legacy",
      "label": "06 · Backend tích hợp",
      "title": "Semantic → pedagogy → visual plan → scene",
      "intro": "Đây là đường source tích hợp đầy đủ; không tuyên bố nó đang chạy ở cổng 5174.",
      "steps": [
        {
          "label": "Kiểm quyền",
          "story": "Route Math Lab đòi TeacherUser.",
          "input": "Yêu cầu analyze hoặc plan.",
          "process": "Dependency xác định người dùng trước xử lý.",
          "output": "Yêu cầu có quyền hoặc bị từ chối.",
          "why": "UI Playground không chứng minh hệ tài khoản này đã được khởi động.",
          "source": "master_be/app/api/math_lab.py"
        },
        {
          "label": "Phân tích đề",
          "story": "Analyzer có grammar và model provider cho semantic data.",
          "input": "Đề text hoặc ảnh phù hợp route.",
          "process": "Tạo dữ kiện có kiểu, quan hệ và unknown.",
          "output": "MathSemanticModel.",
          "why": "Không biến đáp án cần tìm thành dữ kiện đã biết.",
          "source": "master_be/app/services/math_lab/analyzer.py"
        },
        {
          "label": "Chọn trực quan",
          "story": "Decision engine kiểm renderer nào hỗ trợ dữ liệu.",
          "input": "Semantic model và lựa chọn giáo viên nếu có.",
          "process": "Kiểm compatible trước khi nhận requested visualizations.",
          "output": "VisualizationDecision.",
          "why": "Không phải model được tùy ý gọi renderer bất kỳ.",
          "source": "master_be/app/services/math_lab/foundation.py"
        },
        {
          "label": "Lập cách dạy",
          "story": "Pedagogy và visual plan dùng cùng semantic data.",
          "input": "Model và các quyết định.",
          "process": "Planner tạo bước; VisualPlanBuilder tạo ràng buộc biểu diễn.",
          "output": "PedagogyPlan và VisualPlan.",
          "why": "Tách cách giải khỏi bố cục giúp kiểm nhất quán.",
          "source": "master_be/app/services/math_lab/foundation.py"
        },
        {
          "label": "Tạo scene",
          "story": "Foundation tạo scene và world values.",
          "input": "Đại lượng, unknown, đơn vị, entities.",
          "process": "Canonicalize đơn vị; giữ unknown là chưa biết; thu warnings.",
          "output": "MathScene và world state cho frontend legacy.",
          "why": "Dữ liệu thiếu không tự được thay bằng đáp số bịa.",
          "source": "master_be/app/services/math_lab/foundation.py"
        },
        {
          "label": "History và feedback",
          "story": "Backend lưu theo user; feedback không tự trở thành training.",
          "input": "Kết quả và phản hồi được phép.",
          "process": "Route gọi storage với user id, đánh dấu nguồn feedback.",
          "output": "Dữ liệu cho xem lại và review dữ liệu.",
          "why": "Đường này khác IndexedDB local của quiz.",
          "source": "master_be/app/api/math_lab.py"
        }
      ]
    },
    {
      "id": "training",
      "label": "07 · Dữ liệu & model",
      "title": "Từ dữ liệu đến quyết định không promote",
      "intro": "Một pipeline training có artifact vẫn cần đánh giá đúng nhiệm vụ.",
      "steps": [
        {
          "label": "Chọn nhiệm vụ",
          "story": "Chọn kiểu hình, đọc semantic và giải lời văn là ba tác vụ.",
          "input": "Mục tiêu và lỗi cần cải thiện.",
          "process": "Chọn trainer/cấu hình phù hợp, không dùng tên AI chung chung.",
          "output": "Một tác vụ có tiêu chí đo.",
          "why": "Một model chọn hình tốt chưa chứng minh giải toán tốt.",
          "source": "training/arithmetic_quiz/train_visual_selector.py"
        },
        {
          "label": "Tách tập dữ liệu",
          "story": "Giữ bài gốc/template khỏi rò qua train và test.",
          "input": "Dữ liệu có quyền sử dụng.",
          "process": "Tách train/validation/holdout theo nhóm nguồn.",
          "output": "Tập kiểm chưa dùng để chỉnh.",
          "why": "Synthetic và in-sample không thay holdout ngoài miền.",
          "source": "training/arithmetic_quiz/train_visual_selector.py"
        },
        {
          "label": "Huấn luyện",
          "story": "Optimizer cập nhật cây hoặc adapter theo trainer.",
          "input": "Base, cấu hình, dữ liệu và seed.",
          "process": "Theo dõi steps/loss; lưu artifact.",
          "output": "Checkpoint/JSON model có thể nạp.",
          "why": "Thay prompt hoặc num_ctx không phải fine-tuning.",
          "source": "training/math_lab/benchmarks/model_ledger.json"
        },
        {
          "label": "So baseline",
          "story": "Ledger dùng cùng tập cho base và adapter.",
          "input": "Ví dụ run GSM8K lịch sử 50 câu.",
          "process": "Base 14/50; adapter 14/50.",
          "output": "Không tăng exact match trên phép đo đó.",
          "why": "Loss giảm không đủ để thay model đang dùng.",
          "source": "training/math_lab/benchmarks/model_ledger.json"
        },
        {
          "label": "Quyết định promote",
          "story": "Candidate cần vượt tiêu chí đúng tác vụ và khả năng reload.",
          "input": "Metric, lỗi, latency, bộ nhớ, provenance.",
          "process": "Giữ candidate khi chưa có cải thiện thuyết phục.",
          "output": "Ledger eligible=false ở các ứng viên đã đọc.",
          "why": "Không tự nhận mọi checkpoint có trên đĩa là production.",
          "source": "training/math_lab/benchmarks/model_ledger.json"
        },
        {
          "label": "Kiểm runtime",
          "story": "Chỉ request qua app mới chứng minh nhánh đang phục vụ.",
          "input": "Cấu hình selector và artifact/model thực.",
          "process": "Đối chiếu response model, log metadata, ps và hành vi UI.",
          "output": "Bằng chứng inference có phạm vi.",
          "why": "Không lấy model mặc định hoặc tài liệu cũ làm kết luận hiện tại.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        }
      ]
    },
    {
      "id": "extend",
      "label": "08 · RAG/Graph/Trace",
      "title": "Đặt công cụ mới vào đúng vấn đề",
      "intro": "Luồng sau là đề xuất kiến trúc, chưa triển khai vào Playground.",
      "steps": [
        {
          "label": "Nêu vấn đề",
          "story": "Thiếu học liệu, khó quản lý nhánh hoặc khó quan sát là ba vấn đề khác nhau.",
          "input": "Ca thất bại đã có nhãn.",
          "process": "Chọn baseline và phép đo phù hợp.",
          "output": "Giả thuyết cải thiện có thể kiểm.",
          "why": "Không thêm cả ba công cụ chỉ để có tên trong CV.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "RAG khi cần nguồn",
          "story": "Truy xuất học liệu đúng lớp và có quyền trước khi viết.",
          "input": "Tài liệu → chunk → index; câu hỏi → retrieval.",
          "process": "Lấy đoạn có nguồn/phiên bản và lọc quyền, rồi thêm vào context.",
          "output": "Câu trả lời có citation hoặc từ chối thiếu nguồn.",
          "why": "RAG không tự kiểm được mọi phép biến đổi toán.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Graph khi cần điều phối",
          "story": "Biểu diễn solve/review/repair bằng node và state.",
          "input": "State có đề, lời giải, review và repair_count.",
          "process": "Edge điều kiện giới hạn repair_count; route lỗi rõ.",
          "output": "Workflow có thể kiểm từng trạng thái.",
          "why": "Đây là thiết kế đề xuất, code hiện dùng hàm JavaScript.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Checkpoint nếu cần resume",
          "story": "Lưu state thực thi phải được cấu hình và quản lý riêng.",
          "input": "Run id, state, quyền sở hữu.",
          "process": "Thiết kế checkpointer và chống lặp tác dụng khi chạy lại.",
          "output": "Khả năng khôi phục có phép kiểm.",
          "why": "Lưu history sau kết quả không phải checkpoint giữa node.",
          "source": "master_be/app/api/math_lab.py"
        },
        {
          "label": "Trace nếu cần quan sát",
          "story": "Các bước thực sự chạy cần observation quanh call.",
          "input": "Model, token, thời điểm và kết quả kiểm.",
          "process": "Đề xuất trace cha, span preprocess/generate/review/repair.",
          "output": "Độ trễ và lỗi theo từng bước.",
          "why": "Không gửi ảnh học sinh hoặc prompt thật chỉ để dựng sổ tay.",
          "source": "frontend/src/features/word-problem/wordProblemService.js"
        },
        {
          "label": "Đánh giá trước áp dụng",
          "story": "So với baseline trên cùng dữ liệu và điều kiện.",
          "input": "Correctness, OCR, citation, latency, timeout và chi phí.",
          "process": "Kiểm cả trường hợp không có nguồn/model lỗi; giữ rollback.",
          "output": "Quyết định áp dụng hoặc không.",
          "why": "Có trace hay graph không đồng nghĩa chất lượng đáp án tăng.",
          "source": "training/math_lab/benchmarks/model_ledger.json"
        }
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "category": "fullstack",
      "title": "Giới thiệu kiến trúc dự án trong 30 giây?",
      "answer": "Playground dùng React/Vite cho quiz và giải đề chữ/ảnh. Quiz và một số hệ phương trình do code xử lý; đề khác gọi Ollama qua proxy. Backend FastAPI tích hợp đầy đủ là đường riêng, có semantic planning và storage.",
      "deep": "Điểm vào nào chứng minh điều đó?",
      "detail": "main.jsx import MathLabPage, file này export QuizPage; QuizPage import WordProblemLab. Truy call site trước khi kể sơ đồ.",
      "pitfall": "Nói mọi request đi qua FastAPI hoặc LangGraph.",
      "source": "frontend/src/main.jsx"
    },
    {
      "id": 2,
      "category": "fullstack",
      "title": "Vì sao chạy ở 5174 thay vì 5173?",
      "answer": "Cổng 5173 đang thuộc Hair Salon. Phiên này dùng Vite --host 127.0.0.1 --port 5174 cho EduVision để giữ ứng dụng đang có.",
      "deep": "Có sửa .env hay tắt ứng dụng kia không?",
      "detail": "Không cần. Tham số port của lần chạy đủ đổi cổng; .env model vẫn được giữ. Đây là điều kiện của lần chạy, không phải mặc định trong run-all.sh.",
      "pitfall": "Chạy kill tất cả process đang giữ 5173.",
      "source": "frontend/vite.config.js"
    },
    {
      "id": 3,
      "category": "fullstack",
      "title": "Proxy /ollama giải quyết việc gì?",
      "answer": "Trình duyệt gọi cùng origin /ollama/api/chat; Vite chuyển sang Ollama local và rewrite bỏ /ollama. Đây là định tuyến HTTP trong môi trường chạy Vite.",
      "deep": "Đưa dist lên Pages có giữ proxy không?",
      "detail": "Không. Static host chỉ trả asset; cần backend/reverse proxy thực để gọi model từ hệ thống triển khai.",
      "pitfall": "Nói build React sẽ đóng gói Ollama vào trình duyệt.",
      "source": "frontend/vite.config.js"
    },
    {
      "id": 4,
      "category": "fullstack",
      "title": "Lịch sử của quiz lưu ở đâu?",
      "answer": "Lượt chơi dùng IndexedDB object store attempts, keyPath id; cài đặt dùng localStorage. Dữ liệu thuộc browser/origin hiện tại.",
      "deep": "Lỗi storage thì sao?",
      "detail": "UI có thông báo và tiếp tục chơi; không nên xóa dữ liệu để test hoặc nói đã đồng bộ cloud. Đường history backend là một contract khác.",
      "pitfall": "Nói dữ liệu quiz tự lưu PostgreSQL.",
      "source": "frontend/src/features/arithmetic-quiz/storage.js"
    },
    {
      "id": 5,
      "category": "fullstack",
      "title": "Trạng thái UI cần những gì khi gọi AI?",
      "answer": "WordProblemLab có idle/loading/done/error, vô hiệu nút khi đang xử lý, giữ dữ kiện và cảnh báo review. Cần phân biệt lỗi tệp, timeout, parse và kết quả cần soát.",
      "deep": "HTTP 200 đủ hoàn tất chưa?",
      "detail": "Chưa. Cần response có trường hợp lệ, UI render được và đáp án/hình khớp đề. Cú pháp JSON không thay test hành trình.",
      "pitfall": "Đánh dấu pass chỉ vì endpoint trả 200.",
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "id": 6,
      "category": "fullstack",
      "title": "AbortController có ý nghĩa gì?",
      "answer": "Nó chuyển tín hiệu hủy vào fetch. Luồng còn ghép timeout chung khi browser hỗ trợ AbortSignal.any. Các calls chia sẻ một ngân sách thời gian.",
      "deep": "Có bảo đảm GPU ngừng ngay không?",
      "detail": "Không tự suy từ việc browser abort. Cần kiểm server/provider xử lý disconnect; việc dừng UI khác hủy computation đã chạy.",
      "pitfall": "Nói mỗi call ảnh có thêm 180 giây riêng.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 7,
      "category": "fullstack",
      "title": "Bản local khác GitHub thì tài liệu ghi sao?",
      "answer": "Ghi ngày snapshot, hash nguồn và đoạn mã đã kiểm; không dẫn commit cũ như thể chứa code Playground mới. Giữ source legacy ghim revision riêng khi phù hợp.",
      "deep": "Vì sao cần ranh giới này?",
      "detail": "Người đọc có thể đối chiếu đúng phiên bản và không nhầm đường tích hợp cũ với runtime hiện tại. Trang source đi kèm giải thích phạm vi các trích đoạn.",
      "pitfall": "Đặt link GitHub vào file chưa tồn tại tại commit đó.",
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    },
    {
      "id": 8,
      "category": "fullstack",
      "title": "Một bản build thành công chứng minh gì?",
      "answer": "Chứng minh bundler tạo artifact theo cấu hình đã chạy. Nó chưa chứng minh model có trên máy, proxy hoạt động, OCR đúng hoặc backend đầy đủ sẵn sàng.",
      "deep": "Bạn xác minh thêm bằng cách nào?",
      "detail": "Mở app thật, đi cả fast-path và model path, đọc response model, xem kết quả và kiểm ảnh render desktop/mobile.",
      "pitfall": "Dùng build làm bằng chứng chất lượng AI.",
      "source": "frontend/vite.config.js"
    },
    {
      "id": 9,
      "category": "llm",
      "title": "Structured output trong dự án hoạt động thế nào?",
      "answer": "chat gửi format là JSON Schema đến Ollama để model tạo solution/review có cấu trúc, rồi parse về object. Điều này giúp thống nhất dữ liệu cho UI.",
      "deep": "Có kiểm schema runtime ở frontend không?",
      "detail": "Call site hiện chỉ cleanJson/JSON.parse; chưa có validator đầy đủ sau parse. Cần nói rõ giới hạn thay vì gán cơ chế backend cho nó.",
      "pitfall": "JSON hợp lệ nghĩa là lời giải đúng.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 10,
      "category": "llm",
      "title": "Tại sao phải giữ đề gốc trong review?",
      "answer": "Reviewer cần đối chiếu điều học sinh hỏi với dữ kiện và lời giải. Nếu chỉ nhận bản tóm tắt của lần đầu, lỗi đọc đề có thể được lặp lại.",
      "deep": "Ảnh có được gửi lại không?",
      "detail": "Có, đường ảnh gắn images ở review, repair và review sau sửa. Đây là đối chiếu từ cùng ảnh chuẩn hóa, không phải chỉ văn bản OCR.",
      "pitfall": "Chỉ kiểm đáp số cuối, bỏ dữ kiện và đơn vị.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 11,
      "category": "llm",
      "title": "Reviewer có độc lập với model giải không?",
      "answer": "Đó là một lượt gọi riêng, nhưng REVIEW_MODEL mặc định bằng MODEL. Nó có thể mang cùng thiên lệch và đồng ý với cùng một lỗi.",
      "deep": "Muốn đánh giá độ đáng tin làm sao?",
      "detail": "So review với nhãn giáo viên/bộ giải trên holdout; đo false accept và false reject. Model khác cũng chưa tự là nguồn độc lập đúng tuyệt đối.",
      "pitfall": "Gọi nó là hai chuyên gia độc lập chỉ vì có hai requests.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 12,
      "category": "llm",
      "title": "Khi nào có 4 model calls?",
      "answer": "Sau generate và review, nếu verdict khác correct, answer_matches=false hoặc requires_review=true thì có một repair và một review nữa. Lỗi/timeout có thể dừng sớm.",
      "deep": "Tại sao không sửa mãi đến correct?",
      "detail": "Sửa vô hạn không bảo đảm đúng và có thể hết ngân sách. Cần giới hạn, cảnh báo và đường hỗ trợ khi bất đồng vẫn còn.",
      "pitfall": "Hứa mọi lỗi đều được sửa tới đúng.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 13,
      "category": "llm",
      "title": "Confidence 0.98 nghĩa là 98% đúng không?",
      "answer": "Không có bằng chứng hiệu chỉnh như vậy. Đây là số tự báo trong structured output. UI có thể hiển thị nó, nhưng tài liệu cần phân biệt với độ chính xác đo từ tập nhãn.",
      "deep": "Hiệu chỉnh bằng cách nào?",
      "detail": "Thu nhãn trên tập độc lập, chia bin confidence, so tần suất đúng và xem lỗi theo họ bài. Không dùng chính nhãn model làm sự thật.",
      "pitfall": "Tuyên bố chất lượng 98% từ một response.",
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "id": 14,
      "category": "llm",
      "title": "Temperature 0 và seed cố định có bảo đảm đúng?",
      "answer": "Không. Chúng tác động lấy mẫu/độ lặp; prompt, model, runtime và dữ liệu vẫn có thể tạo sai hoặc khác. Phép kiểm toán học riêng có vai trò khác.",
      "deep": "Context 8K có phải 8.000 từ không?",
      "detail": "Không, num_ctx=8192 là ngân sách token. Đề, ảnh, lời giải/review và đầu ra cần được tính theo tokenizer/runtime.",
      "pitfall": "Đồng nhất ổn định cú pháp với đúng sự thật.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 15,
      "category": "llm",
      "title": "Nếu response nằm ở thinking thì sao?",
      "answer": "Helper thử message.content rồi message.thinking rồi response để tương thích một số bản Ollama/Qwen; sau đó parse JSON. Không có nội dung thì báo lỗi.",
      "deep": "Có nên log toàn bộ thinking không?",
      "detail": "Không cần cho tài liệu hoặc observability mặc định. Ưu tiên model, thời gian, token, trạng thái và ví dụ synthetic được phép.",
      "pitfall": "Dump toàn prompt/ảnh/response học sinh vào log.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 16,
      "category": "llm",
      "title": "RAG có đang cấp học liệu cho lời giải không?",
      "answer": "Chưa có bước retrieval ở đường wordProblemService đã truy. Messages hiện lấy đề/lớp và prompt có sẵn. Có model local không tự đồng nghĩa có RAG.",
      "deep": "Nếu thêm thì đo gì?",
      "detail": "Đo retrieval đúng lớp/nguồn/quyền riêng với correctness đáp án; citation phải hỗ trợ claim. Giữ solver để kiểm phép tính phù hợp.",
      "pitfall": "Nói model nhớ công thức tức là đang dùng RAG.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 17,
      "category": "vision",
      "title": "Ảnh được chuẩn hóa ra sao?",
      "answer": "Kiểm Blob và giới hạn 50 MiB, decode, giữ tỷ lệ với cạnh dài tối đa 2048px, canvas trắng rồi JPEG .92 và base64.",
      "deep": "Vì sao cần giữ tỷ lệ?",
      "detail": "Méo tỷ lệ có thể làm hình học hoặc bố cục khó đọc. Thu nhỏ cũng có trade-off: chữ nhỏ/mờ có thể mất nét, cần kiểm ảnh sau chuẩn hóa.",
      "pitfall": "Nói đổi sang JPEG làm ảnh chắc chắn rõ hơn.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 18,
      "category": "vision",
      "title": "HEIC và TIFF có giống PNG không?",
      "answer": "Không cùng container/decoder. Code có bước nhận diện và chuyển HEIC; TIFF decode trang đầu; ảnh thường thử bitmap rồi Image.decode.",
      "deep": "Mọi TIFF nhiều trang có được giải đủ không?",
      "detail": "Không từ call site hiện tại. Nó lấy trang đầu nên phải nói giới hạn nếu đề nằm ở trang khác.",
      "pitfall": "Hứa accept file input có đuôi gì thì đọc đúng mọi file đó.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 19,
      "category": "vision",
      "title": "Base64 có che được nội dung ảnh không?",
      "answer": "Không. Nó là biểu diễn byte thành chuỗi. Bất kỳ nơi nhận payload có thể khôi phục ảnh; cần quản lý đích gửi và quyền dữ liệu.",
      "deep": "Trang guide có gửi ảnh thật không?",
      "detail": "Không. Guide mô phỏng và kiểm app dùng ảnh synthetic; không đưa ảnh học sinh lên hosting hoặc trace dịch vụ.",
      "pitfall": "Gọi base64 là mã hóa bảo mật.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 20,
      "category": "vision",
      "title": "OCR sai dấu âm ảnh hưởng thế nào?",
      "answer": "Nó có thể đổi toàn bài trước khi solver bắt đầu. Lời giải nội bộ đúng với bản OCR sai vẫn sai với đề gốc.",
      "deep": "Cần đo riêng những gì?",
      "detail": "Độ đúng ký hiệu/biểu thức, số mũ/phân số/đơn vị và quan hệ hình; sau đó mới đo giải và cảnh. Một điểm cuối che mất chỗ hỏng.",
      "pitfall": "Chỉ đo đáp án mà không giữ đề nhận dạng.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 21,
      "category": "vision",
      "title": "VLM có sinh ảnh minh họa không?",
      "answer": "Đường hiện tại sinh JSON mô tả visual. React dựng hình đã lập trình. Đây khác hệ diffusion tạo ảnh từ prompt.",
      "deep": "Vì sao chọn cách đó?",
      "detail": "Có thể ràng buộc view, dữ liệu và tương tác rõ hơn, nhưng phải kiểm values/labels/relations. Renderer cố định không bảo đảm dữ liệu đầu vào đúng.",
      "pitfall": "Nói AI tự vẽ mọi ảnh toán trong trang.",
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "id": 22,
      "category": "vision",
      "title": "Ảnh mờ nên trả gì?",
      "answer": "Prompt yêu cầu chỉ rõ chỗ không đọc được và requires_review=true, không đoán. Cần xem hành vi thực tế trên bộ ảnh mờ để biết model có tuân thủ không.",
      "deep": "Đã hỗ trợ upload đủ là xong chưa?",
      "detail": "Chưa. Kiểm giải mã, chuẩn hóa, request, OCR, review và UI từng bước. Tệp hỏng phải có lỗi rõ trước inference.",
      "pitfall": "Lấy một ảnh pass làm bằng chứng mọi ảnh đều đọc được.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 23,
      "category": "vision",
      "title": "Vì sao reviewer phải nhận lại ảnh?",
      "answer": "Để có cơ hội phát hiện chữ/ký hiệu chép sai từ lượt generate. Nếu reviewer chỉ thấy solution thì nó dễ tin lỗi gốc.",
      "deep": "Điều gì vẫn chưa được bảo đảm?",
      "detail": "Cùng model có thể tiếp tục nhìn sai ảnh. Cần đối chiếu nhãn hoặc xác nhận người dùng cho ký hiệu không rõ.",
      "pitfall": "Nói gửi ảnh hai lần tạo bằng chứng độc lập tuyệt đối.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 24,
      "category": "vision",
      "title": "180 giây là giới hạn gì?",
      "answer": "Là timeout chung của chuỗi ảnh khi AbortSignal.any/timeout được hỗ trợ; generate, review và repair cùng chia sẻ.",
      "deep": "Hết thời gian nên thống kê thế nào?",
      "detail": "Ghi timeout trong mẫu đánh giá; phân biệt thời gian queue/model/decode và không loại các ca chậm khỏi mẫu rồi báo tỷ lệ đúng cao.",
      "pitfall": "Tính lại timeout từ đầu cho từng call trong phần giải thích.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 25,
      "category": "visual",
      "title": "Cây quyết định dùng để làm gì?",
      "answer": "Nó chọn view từ feature số học; đáp án quiz đã do code tính. Các nhánh ưu tiên và validViews/fallback vẫn kiểm soát kết quả.",
      "deep": "Mất visual-model.json thì sao?",
      "detail": "Code vẫn có luật fallback. Cần kiểm view hợp lệ và thông tin hiện cho người học, không coi mất model chọn hình là mất mọi phép tính.",
      "pitfall": "Gọi decision tree là LLM.",
      "source": "frontend/src/features/arithmetic-quiz/engine.js"
    },
    {
      "id": 26,
      "category": "visual",
      "title": "BigInt giúp gì cho biểu thức?",
      "answer": "Nó giữ số nguyên lớn chính xác thay vì ép vào Number có giới hạn số nguyên an toàn. Code phân số còn giữ tử/mẫu và rút gọn.",
      "deep": "Chia cho 0 thì sao?",
      "detail": "Nhánh biểu thức có trạng thái không xác định; không biến thành 0 hoặc một hình chia nhóm bình thường. BigInt cũng cần contract serialize phù hợp nếu gửi JSON.",
      "pitfall": "Nói BigInt tự giải mọi đại số ký hiệu.",
      "source": "frontend/src/features/arithmetic-quiz/engine.js"
    },
    {
      "id": 27,
      "category": "visual",
      "title": "Vì sao phải tiêu thụ hết biểu thức?",
      "answer": "Nếu parser chỉ nhận phần đầu, 2+3*ký_hiệu_lạ có thể bị âm thầm đổi thành 2+3. Báo lỗi còn tốt hơn dựng một bài khác.",
      "deep": "Kiểm thử nào bắt được lỗi đó?",
      "detail": "Ca có hậu tố không hỗ trợ, ngoặc thiếu, token thừa và unary minus; so câu gốc với biểu diễn được parser chấp nhận.",
      "pitfall": "Dùng eval để chạy chuỗi người dùng.",
      "source": "frontend/src/features/arithmetic-quiz/engine.js"
    },
    {
      "id": 28,
      "category": "visual",
      "title": "Hệ x+y=5; x-y=1 có cần model không?",
      "answer": "Nếu phù hợp parser hệ, fast-path tính định thức và nghiệm rồi thế lại; ví dụ này cho x=3,y=2 không gọi Ollama.",
      "deep": "Mọi hệ tuyến tính đều được hiểu không?",
      "detail": "Không. Cú pháp/precision có giới hạn; ngoài grammar có thể rơi sang model. D cần xét gần 0 với số floating-point.",
      "pitfall": "Nói bộ giải này là CAS vô hạn chính xác.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 29,
      "category": "visual",
      "title": "Đúng công thức nhưng hình sai thì tính thế nào?",
      "answer": "Vẫn là lỗi sản phẩm học tập. Hình phải thể hiện đúng số, đơn vị và quan hệ cần hiểu, đồng bộ từng bước với lời giải.",
      "deep": "Chấm hình bằng tiêu chí nào?",
      "detail": "Binding số/nhãn, quan hệ không đổi qua bước, trường hợp biên, khả năng đọc trên điện thoại và trạng thái thiếu dữ liệu.",
      "pitfall": "Chỉ screenshot có nhiều màu là pass.",
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "id": 30,
      "category": "visual",
      "title": "MathSemanticModel khác MathScene thế nào?",
      "answer": "Semantic model mô tả bài: thực thể, đại lượng, unknown và quan hệ. Scene/world state mô tả trạng thái để renderer thể hiện. Pedagogy/visual plan nối giữa chúng.",
      "deep": "Đường đang chạy có dùng toàn bộ lớp đó không?",
      "detail": "Đây là kiến trúc backend tích hợp/legacy; Playground hiện dùng solution.steps.visual trực tiếp. Cần giữ phân biệt trong sơ đồ.",
      "pitfall": "Áp kiến trúc backend cũ vào mọi component hiện tại.",
      "source": "master_be/app/services/math_lab/foundation.py"
    },
    {
      "id": 31,
      "category": "visual",
      "title": "Thiếu giá trị visual có nên mặc định 0?",
      "answer": "Không được tự xem 0 là dữ kiện toán học. Renderer hiện có một số fallback phòng lỗi UI; cần nêu giới hạn và đánh giá ca thiếu/sai số.",
      "deep": "Thiết kế tốt hơn khi cần gì?",
      "detail": "Validate schema và tính nhất quán, từ chối hoặc yêu cầu xác nhận nếu dữ kiện làm đổi hình/đáp số. Đó là đề xuất cần kiểm, chưa phải sửa backend của guide.",
      "pitfall": "Biến dữ liệu thiếu thành hình chắc chắn đúng.",
      "source": "frontend/src/features/word-problem/WordProblemLab.jsx"
    },
    {
      "id": 32,
      "category": "visual",
      "title": "Thời gian hoạt cảnh khác thời gian trả lời thế nào?",
      "answer": "Quiz có deadline trả lời theo level, còn trình diễn có progress/speed và chế độ xem lại. WordProblemLab chuyển step sau 3,6 giây khi đang play.",
      "deep": "Vì sao người học cần dừng?",
      "detail": "Đọc theo tốc độ cá nhân và so lời giải với hình. Chuyển bước phải giữ ý nghĩa dù tắt motion; animation không được là nơi duy nhất chứa dữ kiện.",
      "pitfall": "Ép người học đọc xong trong thời gian trả lời.",
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    },
    {
      "id": 33,
      "category": "training",
      "title": "Fine-tuning cần bằng chứng gì?",
      "answer": "Dữ liệu có quyền, optimizer updates thật, adapter/checkpoint có hash, reload được và holdout phù hợp tác vụ. Prompt hay inference settings không phải fine-tuning.",
      "deep": "Một thư mục tên checkpoint đủ chưa?",
      "detail": "Chưa. Cần xác minh weight, config, step và môi trường nạp lại; sau đó nối tới model selector nếu nói đang phục vụ.",
      "pitfall": "Gọi thay temperature là train model.",
      "source": "training/math_lab/benchmarks/model_ledger.json"
    },
    {
      "id": 34,
      "category": "training",
      "title": "LoRA và QLoRA khác gì?",
      "answer": "LoRA học adapter nhỏ trên base. QLoRA kết hợp base lượng tử hóa với adapter để giảm bộ nhớ; hiệu quả còn phụ thuộc model, context và batch.",
      "deep": "GPU 16GB bảo đảm train 8B không?",
      "detail": "Không. Activations/optimizer/vision/input dài đều tốn VRAM. Cần đo config thực và dừng ở gate thay vì ghi kết quả chưa chạy.",
      "pitfall": "Suy từ size weight ra chắc chắn đủ VRAM.",
      "source": "training/math_lab/benchmarks/model_ledger.json"
    },
    {
      "id": 35,
      "category": "training",
      "title": "Loss giảm nhưng exact match không tăng thì sao?",
      "answer": "Không đủ lý do promote. Ledger run GSM8K 100 bước ghi loss giảm nhưng base và adapter cùng 14/50 trên mẫu so sánh lịch sử.",
      "deep": "Có thể model nhanh hơn mà chưa tốt hơn không?",
      "detail": "Có. Tốc độ, correctness và chất lượng lời giải là phép đo khác nhau; phải nêu tiêu chí đưa vào dùng và trade-off có dữ kiện.",
      "pitfall": "Chọn checkpoint chỉ theo loss thấp nhất.",
      "source": "training/math_lab/benchmarks/model_ledger.json"
    },
    {
      "id": 36,
      "category": "training",
      "title": "Cây JSON và DistilBERT LoRA có cùng runtime không?",
      "answer": "Không được suy như vậy. Quiz recommendView hiện đọc model.tree JSON; trainer DistilBERT là thí nghiệm khác. Phải truy import và call site.",
      "deep": "Điểm test cao của trainer nói được gì?",
      "detail": "Chỉ nói trong bộ dữ liệu/điều kiện đã đo. Synthetic, validation đã xem nhiều lần và external holdout không thay thế nhau.",
      "pitfall": "Gộp toàn bộ metric trong training thành điểm của app.",
      "source": "training/arithmetic_quiz/train_visual_selector.py"
    },
    {
      "id": 37,
      "category": "training",
      "title": "Tránh leakage theo bài mẫu thế nào?",
      "answer": "Tách theo bài gốc/template/source, không chỉ random từng dòng. Hai câu đổi vài số có thể quá giống để nằm ở hai phía train/test.",
      "deep": "Có nên chỉnh theo holdout không?",
      "detail": "Không. Dùng validation để chọn, giữ holdout cho đánh giá cuối; khi đã dùng để chỉnh thì cần tập mới cho claim mới.",
      "pitfall": "Tăng accuracy bằng đưa biến thể cùng template sang test.",
      "source": "training/arithmetic_quiz/train_visual_selector.py"
    },
    {
      "id": 38,
      "category": "training",
      "title": "270/270 acceptance có nghĩa model đúng 100% không?",
      "answer": "Không. Phải xem phép kiểm dùng fixture, provider giả hay inference thật. Acceptance downstream và coverage family chỉ đo phạm vi thiết kế đó.",
      "deep": "Cần bổ sung gì cho quality claim?",
      "detail": "Bộ đề held-out có nhãn, ảnh/diễn đạt mới, timeout tính trong mẫu, kiểm lời giải/hình và so baseline cùng điều kiện.",
      "pitfall": "Đổi số lượng family thành tỷ lệ đúng mọi đề.",
      "source": "training/math_lab/benchmarks/model_ledger.json"
    },
    {
      "id": 39,
      "category": "training",
      "title": "Đánh giá review model ra sao?",
      "answer": "Đo false accept lời giải sai, false reject lời giải đúng, phát hiện lỗi đơn vị/OCR/điều kiện và khả năng sửa đúng toàn bước.",
      "deep": "Self-review so với solver thế nào?",
      "detail": "Solver phù hợp có thể xác minh một nhóm bài; model review hỗ trợ phạm vi rộng hơn nhưng không có cùng mức bảo đảm. Cần chấm riêng hai nhóm.",
      "pitfall": "Dùng nhãn reviewer làm nhãn vàng.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 40,
      "category": "training",
      "title": "Chứng minh model nào đang phục vụ bằng cách nào?",
      "answer": "Đọc config, trace request qua app, xem model trong response và trạng thái Ollama/GPU; nối đến artifact khi nói adapter dự án.",
      "deep": "ps có model là đủ chưa?",
      "detail": "Chưa, nó chỉ cho model resident. Phải xác nhận route người dùng gọi đúng model/nhánh; giữ riêng số liệu lịch sử của ledger.",
      "pitfall": "Nói model tốt vì nvidia-smi có dùng VRAM.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 41,
      "category": "business",
      "title": "Mục tiêu nghiệp vụ của sản phẩm học toán là gì?",
      "answer": "Giúp người học hiểu quan hệ và cách giải, không chỉ đưa số cuối. Cần giữ đề gốc, bước rõ, hình nhất quán và tín hiệu khi không chắc.",
      "deep": "Thành công đo bằng gì?",
      "detail": "Quan sát học sinh giải thích lại hoặc làm bài chuyển giao, kết hợp correctness và usability. Một demo đẹp chưa chứng minh hiệu quả học tập.",
      "pitfall": "Chỉ tối ưu số lượng câu AI sinh ra.",
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    },
    {
      "id": 42,
      "category": "business",
      "title": "Nếu đề thiếu dữ kiện thì làm gì?",
      "answer": "Chỉ ra phần thiếu hoặc mâu thuẫn làm đổi kết quả, yêu cầu bổ sung/xác nhận. Không tự điền số để hoạt cảnh luôn chạy.",
      "deep": "Mọi chi tiết thiếu có cần hỏi không?",
      "detail": "Không. Chỉ hỏi dữ kiện ảnh hưởng nghiệm; tránh đòi tên điểm/hướng nếu không cần cho câu hỏi độ dài. Đây cũng là nội dung reviewer prompt.",
      "pitfall": "Dùng “thiếu dữ kiện” để né mọi bài khó.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 43,
      "category": "business",
      "title": "Khi nào nên thêm RAG?",
      "answer": "Khi có nhu cầu viện dẫn học liệu/định nghĩa có nguồn và kiểm quyền, không chỉ để giải phép tính. Luồng cần nguồn, chunk/index, retrieval, context và citation.",
      "deep": "RAG sai thì tìm chỗ nào trước?",
      "detail": "Đo nguồn đúng có lọt top-k không, rồi kiểm context/citation và câu trả lời. Không fine-tune trước khi biết lỗi do retrieval hay reasoning.",
      "pitfall": "Nói có thư mục dữ liệu là có RAG.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 44,
      "category": "business",
      "title": "Khi nào nên dùng LangGraph?",
      "answer": "Khi số nhánh/state/retry hoặc nhu cầu resume khiến hàm điều phối khó kiểm. Playground hiện dùng hàm với một vòng repair; chuyển graph là đề xuất.",
      "deep": "Checkpoint cần thêm gì?",
      "detail": "Checkpointer, run/thread identity, quyền sở hữu, version state và chống lặp side effect. History cuối luồng không thay checkpoint.",
      "pitfall": "Gọi mọi sơ đồ có mũi tên là LangGraph.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 45,
      "category": "business",
      "title": "Langfuse nên quan sát những gì?",
      "answer": "Đề xuất trace cha với bước preprocess, generate, review, repair và kết quả cuối; ghi model, token, latency, lỗi và quality labels được phép.",
      "deep": "Có nên gửi toàn ảnh học sinh không?",
      "detail": "Không mặc định. Giảm dữ liệu, che PII, kiểm quyền/retention; dùng synthetic trong sổ tay. Chưa có integration live trong đường chạy đã kiểm.",
      "pitfall": "Có log thời gian nghĩa là Langfuse đã chạy.",
      "source": "frontend/src/features/word-problem/wordProblemService.js"
    },
    {
      "id": 46,
      "category": "business",
      "title": "Feedback có tự train model không?",
      "answer": "Không. Feedback cần consent/phân loại, review nhãn, loại dữ liệu riêng, version/split và evaluation trước khi dùng. Backend có chú thích ngăn online training tự động.",
      "deep": "Vì sao không học ngay từ nút thích?",
      "detail": "Một lượt thích không xác nhận đúng toán; feedback có thể sai/poisoned hoặc chứa dữ liệu học sinh. Cần quy trình dữ liệu.",
      "pitfall": "Nói bấm feedback làm model thông minh ngay.",
      "source": "master_be/app/api/math_lab.py"
    },
    {
      "id": 47,
      "category": "business",
      "title": "Muốn public bản AI thật cần thêm gì?",
      "answer": "Backend/proxy có quyền, giới hạn tài nguyên, cơ chế gọi model, lỗi/timeout, quản lý dữ liệu và kiểm deployment. GitHub Pages phù hợp cho guide tĩnh này.",
      "deep": "Trang tĩnh public có chạy model máy chủ nhà không?",
      "detail": "Không. Người xem chỉ đọc/mô phỏng local trong browser. Link local 127.0.0.1 luôn chỉ máy của người mở.",
      "pitfall": "Đặt URL loopback vào nút “AI online” cho mọi người.",
      "source": "frontend/vite.config.js"
    },
    {
      "id": 48,
      "category": "business",
      "title": "Trả lời thế nào khi chưa kiểm toàn stack?",
      "answer": "Nêu rõ phần đã chạy và đã kiểm, phần chỉ thấy trong source và phần đang đề xuất. Có thể nói fast-path đã trả nghiệm, LLM/VLM có smoke nào và backend legacy chưa khởi động.",
      "deep": "Vì sao nói giới hạn vẫn thuyết phục?",
      "detail": "Người phỏng vấn kiểm được cách bạn suy luận và đặt phép đo. Claim không có bằng chứng thường bị phá bởi một câu hỏi gọi route nào.",
      "pitfall": "Nhận toàn bộ dự án hoặc chất lượng model từ README cũ.",
      "source": "frontend/src/features/arithmetic-quiz/QuizPage.jsx"
    }
  ],
  "categories": {
    "fullstack": "Full-stack & runtime",
    "llm": "LLM & review",
    "vision": "Ảnh & VLM",
    "visual": "Toán & trực quan",
    "training": "Training & đánh giá",
    "business": "Nghiệp vụ & mở rộng"
  },
  "glossary": [
    [
      "Frontend",
      "Giao diện chạy trong browser: nhập đề, nút, hình và trạng thái."
    ],
    [
      "API / proxy",
      "API là giao tiếp giữa chương trình; proxy chuyển request tới dịch vụ đích."
    ],
    [
      "Ollama",
      "Dịch vụ local chạy model; khác trang React và khác model weight."
    ],
    [
      "LLM / VLM",
      "Model ngôn ngữ / model nhận thêm ảnh; đầu ra vẫn cần kiểm."
    ],
    [
      "Prompt / context",
      "Gói chỉ dẫn và dữ liệu model nhìn thấy trong một lần gọi."
    ],
    [
      "Token",
      "Đơn vị của tokenizer, không mặc định một từ là một token."
    ],
    [
      "JSON Schema",
      "Mô tả hình dạng dữ liệu mong muốn; khác chứng minh đúng toán."
    ],
    [
      "Fast-path",
      "Nhánh xử lý trực tiếp bằng code khi nhận được cấu trúc phù hợp."
    ],
    [
      "Reviewer",
      "Một lượt soát lại; không mặc định là nguồn độc lập hoặc xác suất đã hiệu chỉnh."
    ],
    [
      "Renderer / scene",
      "Code dựng hình / dữ liệu mô tả trạng thái hình."
    ],
    [
      "IndexedDB",
      "Database trong browser, không tự đồng bộ lên server."
    ],
    [
      "RAG",
      "Tìm nguồn rồi thêm context trước khi sinh đáp án."
    ],
    [
      "LangGraph",
      "Thư viện điều phối graph/state; chưa nằm trong đường Playground hiện tại."
    ],
    [
      "Langfuse",
      "Công cụ observability/evaluation; trace đề xuất khác integration đã chạy."
    ],
    [
      "LoRA / QLoRA",
      "Huấn luyện adapter / adapter với base lượng tử hóa để giảm bộ nhớ."
    ],
    [
      "Held-out / promote",
      "Tập chưa dùng để chỉnh / quyết định cho model phục vụ sau khi đạt tiêu chí."
    ]
  ],
  "sourceIds": {
    "frontend/src/main.jsx": "s-1",
    "frontend/vite.config.js": "s-2",
    "frontend/src/features/math-lab/components/MathLabPage.jsx": "s-3",
    "frontend/src/features/arithmetic-quiz/QuizPage.jsx": "s-4",
    "frontend/src/features/arithmetic-quiz/engine.js": "s-5",
    "frontend/src/features/arithmetic-quiz/storage.js": "s-6",
    "frontend/src/features/arithmetic-quiz/VisualStage.jsx": "s-7",
    "frontend/src/features/word-problem/WordProblemLab.jsx": "s-8",
    "frontend/src/features/word-problem/wordProblemService.js": "s-9",
    "master_be/app/api/math_lab.py": "s-10",
    "master_be/app/services/math_lab/foundation.py": "s-11",
    "master_be/app/services/math_lab/analyzer.py": "s-12",
    "master_be/app/services/math_lab/decision_engine.py": "s-13",
    "frontend/src/features/math-lab/components/MathLabLegacyPage.jsx": "s-14",
    "data_storage/app/api/routes/math_lab.py": "s-15",
    "training/math_lab/benchmarks/model_ledger.json": "s-16",
    "training/arithmetic_quiz/train_visual_selector.py": "s-17",
    "training/arithmetic_quiz/finetune_text_visualizer.py": "s-18",
    "training/math_lab/configs/qwen3vl_qlora.json": "s-19",
    "training/math_lab/dataset_version.json": "s-20"
  }
};
