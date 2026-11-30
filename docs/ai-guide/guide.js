(function () {
  'use strict';
  const data=window.EDUVISION_GUIDE;
  const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
  const normalize=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
  const source=path=>'source-notes.html#'+(data.sourceIds[path]||'');
  const anchor=path=>{const a=el('a',path,'source');a.href=source(path);a.target='_blank';a.rel='noopener noreferrer';return a;};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let flowIndex=0,stepIndex=0,playing=false,timeout=null;
  function syncControls() {
    const last=stepIndex===data.flows[flowIndex].steps.length-1;
    $('#prev').disabled=$('#bottom-prev').disabled=stepIndex===0;
    $('#next').disabled=$('#bottom-next').disabled=last;
    $('#play').disabled=reduced.matches;
    $('#play').textContent=reduced.matches?'Dùng nút đọc từng bước':playing?'Tạm dừng':last?'Chạy lại từ đầu':'Chạy chậm';
    $('#play').setAttribute('aria-pressed',String(playing));
    $('#player').classList.toggle('playing',playing);
  }
  function stop() {if(timeout!==null)clearTimeout(timeout);timeout=null;playing=false;syncControls();}
  function align() {
    const list=$('#flow-steps'),item=list.children[stepIndex];
    if(item)list.scrollTo({left:Math.max(0,item.offsetLeft-(list.clientWidth-item.offsetWidth)/2),behavior:'auto'});
  }
  function showStep(index) {
    const f=data.flows[flowIndex];stepIndex=Math.max(0,Math.min(f.steps.length-1,index));const s=f.steps[stepIndex];
    $('#step-count').textContent='Bước '+(stepIndex+1)+' / '+f.steps.length;
    for(const key of ['label','story','input','process','output','why']) $('#step-'+key).textContent=s[key];
    $('#step-source').href=source(s.source);$('#step-source').textContent='Đọc source: '+s.source+' ↗';
    $$('#flow-steps button').forEach((button,i)=>{button.setAttribute('aria-pressed',String(i===stepIndex));button.parentElement.classList.toggle('current',i===stepIndex);if(i===stepIndex)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});
    syncControls();align();
  }
  function manual(index) {stop();showStep(index);$('#player-status').textContent='Đang xem bước '+(stepIndex+1)+'. Bạn có thể đọc theo nhịp của mình.';}
  function schedule() {timeout=setTimeout(()=>{timeout=null;showStep(stepIndex+1);if(stepIndex===data.flows[flowIndex].steps.length-1){stop();$('#player-status').textContent='Đã đi hết luồng. Chọn luồng khác hoặc chạy lại.';}else if(playing)schedule();},Number($('#speed').value));}
  function selectFlow(index) {
    stop();flowIndex=index;const f=data.flows[index];$('#flow-name').textContent=f.title;$('#flow-intro').textContent=f.intro;
    $('#flow-steps').replaceChildren(...f.steps.map((s,i)=>{const li=el('li'),b=el('button');b.type='button';b.setAttribute('aria-controls','step-story step-input step-output');b.append(el('span',String(i+1).padStart(2,'0'),'number'),el('span',s.label));b.addEventListener('click',()=>manual(i));li.append(b);return li;}));
    $$('#flow-picker button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));showStep(0);$('#player-status').textContent='Mô phỏng bằng dữ liệu giả. Chọn bước hoặc bấm Chạy.';
  }
  $('#flow-picker').replaceChildren(...data.flows.map((f,i)=>{const b=el('button',f.label);b.type='button';b.dataset.flow=f.id;b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>selectFlow(i));return b;}));
  $('#play').addEventListener('click',()=>{if(reduced.matches)return;if(playing){stop();$('#player-status').textContent='Đã tạm dừng.';return;}if(stepIndex===data.flows[flowIndex].steps.length-1)showStep(0);playing=true;syncControls();schedule();$('#player-status').textContent='Đang chạy; bấm Tạm dừng để đọc kỹ.';});
  $('#prev').addEventListener('click',()=>manual(stepIndex-1));$('#next').addEventListener('click',()=>manual(stepIndex+1));$('#restart').addEventListener('click',()=>manual(0));
  $('#bottom-prev').addEventListener('click',()=>{manual(stepIndex-1);$('.step-story').scrollIntoView({block:'start'});});$('#bottom-next').addEventListener('click',()=>{manual(stepIndex+1);$('.step-story').scrollIntoView({block:'start'});});
  $('#speed').addEventListener('change',()=>{if(playing){clearTimeout(timeout);schedule();}});
  reduced.addEventListener('change',()=>{if(reduced.matches)stop();syncControls();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){stop();$('#player-status').textContent='Đã dừng khi ẩn thẻ.';}});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&playing){stop();$('#player-status').textContent='Đã dừng khi luồng ra ngoài màn hình.';}}).observe($('#player'));
  if('ResizeObserver' in window)new ResizeObserver(align).observe($('#flow-steps'));else window.addEventListener('resize',align);
  selectFlow(0);

  const chapters=$$('.chapter');
  function syncChapters(){const all=chapters.every(x=>x.open);$('#expand-chapters').textContent=all?'Thu toàn bộ bài':'Mở toàn bộ bài';$('#expand-chapters').setAttribute('aria-expanded',String(all));}
  chapters.forEach(x=>x.addEventListener('toggle',syncChapters));$('#expand-chapters').addEventListener('click',()=>{const open=!chapters.every(x=>x.open);chapters.forEach(x=>{x.open=open;});syncChapters();});

  const routes={
    quiz:{name:'Quiz tính bằng code',path:['Sinh hoặc chọn question','Tính đáp án và options','Chọn view bằng cây/luật','Reducer → hình → IndexedDB'],note:'Không có LLM call trong luồng này. Model.tree là cây quyết định chọn hình, không phải model ngôn ngữ.',calls:0,scope:'Playground hiện tại',storage:'IndexedDB attempts; cài đặt localStorage'},
    exact:{name:'Hệ phương trình phù hợp grammar',path:['Giữ đề gốc','Đọc hai bộ hệ số','Tính định thức và nghiệm','Thế nghiệm → cảnh linear_system'],note:'Với x+y=5; x-y=1, code cho x=3;y=2. Parser/số học có giới hạn; không áp claim này cho mọi hệ/cách diễn đạt.',calls:0,scope:'Fast-path trước khi gọi model',storage:'Không suy ra đã lưu lịch sử server'},
    text:{name:'Đề chữ qua LLM',path:['Prompt và solutionSchema','Ollama generate','Review ở lượt riêng','Nếu cần: sửa một lượt → review lại','React dựng hình và giữ cảnh báo'],note:'Thường 2 calls hoặc 4 khi sửa. Reviewer mặc định cùng model; parse JSON chưa phải validator runtime đầy đủ hoặc chứng minh đúng toán.',calls:'2 hoặc 4; lỗi có thể dừng sớm',scope:'Playground hiện tại',storage:'Không dùng history API ở call site này'},
    image:{name:'Đề ảnh qua VLM',path:['Kiểm file và decode','Cạnh dài ≤2048 → JPEG .92','Gửi ảnh vào generate','Gửi lại ảnh cho review/repair','Hiện kết quả hoặc cảnh báo/lỗi'],note:'Ảnh tối đa 50 MiB; TIFF hiện lấy trang đầu. Timeout chung 180 giây khi browser hỗ trợ, không phải mỗi call thêm 180 giây.',calls:'2 hoặc 4; lỗi có thể dừng sớm',scope:'Playground hiện tại',storage:'Guide không nhận hoặc gửi ảnh thật'},
    legacy:{name:'Backend tích hợp Math Lab',path:['TeacherUser và route analyze','Grammar/provider → semantic model','Decision + pedagogy + visual plan','Scene → frontend legacy','History/feedback qua storage theo user'],note:'Đường này có trong source nhưng chưa khởi động toàn stack trong phiên. Không gán PostgreSQL/auth của nó cho quiz local.',calls:'Tùy analyzer/provider; không xác nhận runtime phiên này',scope:'Mã tích hợp, tách Playground',storage:'Backend storage theo user'}
  };
  function routeLab(){const key=$('#route-case').value,s=routes[key];$('#route-name').textContent=s.name;$('#route-path').replaceChildren(...s.path.map(t=>el('li',t)));$('#route-note').textContent=s.note;$('#route-json').textContent=JSON.stringify({simulation_only:true,case:key,scope:s.scope,model_calls:s.calls,storage:s.storage},null,2);}
  $('#route-case').addEventListener('change',routeLab);routeLab();
  const reviews={
    good:{label:'Hai lượt đồng ý',path:['Generate solution','Review: correct + answer_matches=true'],calls:2,warning:false,correction:false,complete:true,note:'UI có thể hiện “Đã giải lại khớp”. Đây là hai lượt đồng ý, chưa có phép kiểm độc lập bảo đảm mọi claim.'},
    repair:{label:'Sửa một lượt và review lại đạt',path:['Generate','Review bất đồng','Repair toàn bộ lời giải','Review cuối đạt'],calls:4,warning:false,correction:true,complete:true,note:'correctionApplied=true. Chỉ một lượt sửa được gọi; không tiếp tục lặp cho đến khi model chịu đồng ý.'},
    uncertain:{label:'Vẫn cần kiểm tra thêm',path:['Generate','Review bất đồng','Repair một lượt','Review cuối chưa đạt'],calls:4,warning:true,correction:true,complete:true,note:'UI giữ cảnh báo. Có thể hiển thị đáp số reviewer đề xuất bên cạnh đáp số đang đối chiếu. Không tự gán cả hai là đúng.'},
    parse:{label:'Dừng do không parse được JSON',path:['Gọi generate','Nội dung không parse được','Exception đến UI error'],calls:1,warning:null,correction:false,complete:false,note:'Đây là lỗi giả ở call đầu. JSON.parse xử lý cú pháp; không có cơ chế thần kỳ sửa mọi JSON hoặc đảm bảo shape ở đường hiện tại.'},
    timeout:{label:'Hết ngân sách thời gian',path:['Các calls dùng chung signal','Timeout/abort','UI báo lỗi, không hiện như lời giải đã xong'],calls:'Không cố định',warning:null,correction:false,complete:false,note:'120 giây cho text hoặc 180 giây cho ảnh khi API timeout hỗ trợ. Việc browser dừng chờ không tự chứng minh GPU computation đã dừng ngay.'}
  };
  function reviewLab(){const key=$('#review-case').value,s=reviews[key];$('#review-label').textContent=s.label;$('#review-path').replaceChildren(...s.path.map(t=>el('li',t)));$('#review-note').textContent=s.note;$('#review-json').textContent=JSON.stringify({simulation_only:true,case:key,model_calls:s.calls,reviewer_same_as_generator_by_default:true,correctionApplied:s.correction,needsReview:s.warning,result_ready:s.complete,confidence_is_calibrated:false},null,2);}
  $('#review-case').addEventListener('change',reviewLab);reviewLab();
  const extensions={
    current:{status:'Hiện trạng đã truy trong mã',name:'Hàm JavaScript điều phối trực tiếp',path:['Quiz → code + decision tree','Đề hệ phù hợp → code','Đề chữ/ảnh → generate → review → sửa nếu cần','React dựng visual từ JSON'],note:'Chưa có retrieval/RAG, LangGraph hay Langfuse ở đường main → QuizPage → wordProblemService. Không suy trạng thái từ tên các dịch vụ trong tài liệu full stack.',data:{installed_in_this_path:{rag:false,langgraph:false,langfuse:false},review_loop:'one repair maximum',storage:'quiz browser-local'}},
    rag:{status:'Đề xuất · chưa triển khai',name:'RAG cấp học liệu có nguồn',path:['Học liệu có quyền + lớp + phiên bản','Chia đoạn → embedding → index','Câu hỏi → tìm nguồn + lọc quyền/lớp','Context có source ID → sinh đáp án','Kiểm citation hỗ trợ claim; thiếu nguồn thì nói rõ'],note:'Đo retrieval và câu trả lời riêng. RAG không thay solver kiểm phép tính. Tài liệu gốc là dữ liệu không đáng tin, không được ra lệnh thay chính sách của hệ thống.',data:{proposal_only:true,example_source:'học liệu synthetic lớp 6',retrieval_metrics:['Recall@k','MRR','latency'],answer_metrics:['correctness','citation support','no-answer'],not_a_math_proof:true}},
    graph:{status:'Đề xuất · chưa triển khai',name:'LangGraph mô tả state và nhánh',path:['START → solve','solve → review','Đúng → END; chưa đạt và repair_count<1 → repair','repair → review; vẫn chưa đạt → cảnh báo/END','Muốn resume: cấu hình checkpointer riêng'],note:'State cần chứa đề, solution, review và repair_count. Code hiện chưa import LangGraph ở đường này. Lưu history cuối lượt không phải checkpoint giữa node.',data:{proposal_only:true,state_fields:['problem','solution','review','repair_count'],nodes:['solve','review','repair'],repair_limit:1,checkpointer_configured_in_current_path:false}},
    fuse:{status:'Đề xuất · chưa triển khai',name:'Langfuse quan sát phần việc thực sự chạy',path:['Trace cha cho một lần giải','Span chuẩn hóa ảnh nếu có','Generation + review + repair nếu thực sự gọi','Ghi model, tokens, thời gian, lỗi, quality labels','Đối chiếu trace với trạng thái UI; không suy có trace từ log'],note:'Không gửi prompt/ảnh học sinh mặc định. Span cần bắt đầu trước và kết thúc sau công việc; một metadata latency sau luồng khác duration của span bao call.',data:{proposal_only:true,example_only:true,trace:'synthetic-math-run',children:['preprocess','generate','review'],model:'demo-model',content_capture:false,latency_ms:'chỉ điền từ phép đo thật',quality_label:'nhãn kiểm độc lập, không lấy confidence làm accuracy'}}
  };
  function extensionLab(){const s=extensions[$('#extend-case').value];$('#extend-status').textContent=s.status;$('#extend-name').textContent=s.name;$('#extend-path').replaceChildren(...s.path.map(t=>el('li',t)));$('#extend-note').textContent=s.note;$('#extend-json').textContent=JSON.stringify(s.data,null,2);}
  $('#extend-case').addEventListener('change',extensionLab);extensionLab();

  const key='eduvision-fieldnotes-progress-v1';let learned=new Set(),storage=true,category='all';
  try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))learned=new Set(saved.filter(id=>data.questions.some(q=>q.id===id)));}catch{storage=false;}
  function progress(){try{localStorage.setItem(key,JSON.stringify([...learned]));}catch{storage=false;}$('#progress-text').textContent=learned.size+' / 48';$('#progress').value=learned.size;if(!storage)$('#storage-note').textContent='Trình duyệt chặn lưu. Bạn vẫn ôn được trong phiên này.';}
  function syncAnswers(){const visible=$$('.question:not([hidden])'),all=visible.length>0&&visible.every(x=>x.open);$('#expand-answers').setAttribute('aria-expanded',String(all));$('#expand-answers').textContent=all?'Thu đáp án đang lọc':'Mở đáp án đang lọc';$('#expand-answers').disabled=!visible.length;}
  function filter(){const words=normalize($('#search').value.trim()).split(/\s+/).filter(Boolean),review=$('#review').value;let count=0;data.questions.forEach(q=>{const hay=normalize([q.title,q.answer,q.deep,q.detail,q.pitfall,data.categories[q.category]].join(' '));const visible=(category==='all'||category===q.category)&&words.every(w=>hay.includes(w))&&(review==='all'||(review==='learned'?learned.has(q.id):!learned.has(q.id)));$('#q-'+q.id).hidden=!visible;if(visible)count++;});$('#question-count').textContent=count+' / 48 câu';$('#empty').hidden=count>0;syncAnswers();}
  $('#categories').replaceChildren(...[['all','Tất cả'],...Object.entries(data.categories)].map(([id,label])=>{const b=el('button',label+(id==='all'?'':' · 8'));b.type='button';b.dataset.category=id;b.setAttribute('aria-pressed',String(id===category));b.addEventListener('click',()=>{category=id;$$('#categories button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter();});return b;}));
  $('#questions').replaceChildren(...data.questions.map(q=>{
    const details=el('details',undefined,'question');details.id='q-'+q.id;const summary=el('summary'),heading=el('span',q.title);heading.append(el('small',data.categories[q.category]));summary.append(el('span',String(q.id).padStart(2,'0'),'number'),heading,el('span','+','q-plus'));
    const body=el('div',undefined,'answer');body.append(el('span','Gợi ý trả lời · hãy nói bằng lời của bạn','eyebrow'),el('p',q.answer));const deep=el('div',undefined,'deep');deep.append(el('strong','Hỏi sâu: '+q.deep),el('p',q.detail));body.append(deep,el('p','Dễ nói sai: '+q.pitfall,'pitfall'));const foot=el('div',undefined,'answer-foot'),label=el('label'),input=el('input');input.type='checkbox';input.checked=learned.has(q.id);input.setAttribute('aria-label','Đánh dấu đã ôn câu '+q.id);input.addEventListener('change',()=>{if(input.checked)learned.add(q.id);else learned.delete(q.id);progress();filter();});label.append(input,document.createTextNode('Đã ôn'));foot.append(anchor(q.source),label);body.append(foot);details.append(summary,body);details.addEventListener('toggle',syncAnswers);return details;
  }));
  $('#search').addEventListener('input',filter);$('#review').addEventListener('change',filter);
  function resetFilters(){category='all';$('#search').value='';$('#review').value='all';$$('#categories button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category==='all')));filter();}
  $('#clear-search').addEventListener('click',()=>{resetFilters();$('#search').focus();});$('#expand-answers').addEventListener('click',()=>{const items=$$('.question:not([hidden])'),open=!items.every(x=>x.open);items.forEach(x=>{x.open=open;});syncAnswers();});
  $('#reset-progress').addEventListener('click',()=>{if(learned.size&&!confirm('Xóa dấu đã ôn trong trình duyệt này?'))return;learned.clear();$$('.answer-foot input').forEach(x=>{x.checked=false;});progress();filter();});progress();filter();

  let practiceIndex=0,seconds=90,interval=null,deadline=0;
  function draw(){$('#timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
  function stopTimer(){if(interval!==null)clearInterval(interval);interval=null;}
  function practice(){stopTimer();seconds=90;draw();$('#practice-question').textContent=data.questions[practiceIndex].title;$('#practice-answer').textContent=data.questions[practiceIndex].answer;$('#practice-answer').hidden=true;$('#practice-reveal').setAttribute('aria-expanded','false');$('#timer-toggle').textContent='Bắt đầu 90 giây';$('#practice-status').textContent='';}
  $('#practice-next').addEventListener('click',()=>{practiceIndex=(practiceIndex+1+Math.floor(Math.random()*(data.questions.length-1)))%data.questions.length;practice();});
  $('#practice-reveal').addEventListener('click',()=>{const open=$('#practice-answer').hidden;$('#practice-answer').hidden=!open;$('#practice-reveal').setAttribute('aria-expanded',String(open));});
  $('#timer-toggle').addEventListener('click',()=>{if(interval!==null){seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));stopTimer();draw();$('#timer-toggle').textContent='Tiếp tục';return;}if(seconds===0)seconds=90;deadline=Date.now()+seconds*1000;$('#timer-toggle').textContent='Tạm dừng';interval=setInterval(()=>{seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));draw();if(seconds===0){stopTimer();$('#timer-toggle').textContent='Luyện lại';$('#practice-status').textContent='Hết 90 giây. Đối chiếu gợi ý và thử giải thích rõ hơn.';}},250);});practice();
  const quiz=[
    ['Quiz hiện có cần LLM tính 4 + 3 không?',['Có, mọi câu đều gọi model.','Không; engine tính bằng code.'],1,'Cây quyết định chọn visual khác LLM; quiz vẫn có luật fallback.'],
    ['Reviewer mặc định có phải model khác độc lập không?',['Không, REVIEW_MODEL mặc định bằng MODEL.','Có, hai requests luôn là hai model khác.'],0,'Lượt gọi riêng có thể lặp cùng lỗi; cần nhãn/solver phù hợp để kiểm độc lập.'],
    ['JSON.parse thành công có chứng minh đúng toán không?',['Có.','Không; cú pháp, schema và ngữ nghĩa là ba lớp khác nhau.'],1,'Đường hiện tại gửi schema cho provider nhưng chưa validate đầy đủ sau parse.'],
    ['Timeout ảnh 180 giây hiện được chia thế nào?',['Ngân sách chung của chuỗi khi browser hỗ trợ.','Mỗi call có thêm 180 giây.'],0,'Generate, review và repair dùng cùng overallSignal.'],
    ['Có source LangGraph/Langfuse trong đề xuất nghĩa đang chạy không?',['Chắc chắn có integration.','Không; Playground hiện điều phối bằng hàm và chưa gửi trace đã xác minh.'],1,'Phải truy call site và quan sát request, không suy từ tên công cụ.'],
    ['Base và adapter cùng 14/50 có đủ để promote vì loss giảm?',['Chưa đủ; cần gate đúng tác vụ và bằng chứng cải thiện.','Đủ, chỉ cần loss thấp hơn.'],0,'Đó là kết quả ledger lịch sử trên mẫu nhỏ, không phải benchmark mới của phiên này.']
  ];
  $('#quiz').replaceChildren(...quiz.map(([question,options,right,why],i)=>{const group=el('fieldset'),legend=el('legend',(i+1)+'. '+question),result=el('p',undefined,'quiz-result');result.hidden=true;result.id='quiz-result-'+i;result.setAttribute('role','status');options.forEach((text,j)=>{const label=el('label'),input=el('input');input.type='radio';input.name='quiz-'+i;input.value=String(j);input.setAttribute('aria-describedby',result.id);input.addEventListener('change',()=>{result.hidden=false;result.dataset.result=j===right?'correct':'retry';result.textContent=(j===right?'Đúng. ':'Chưa đúng. ')+why;});label.append(input,el('span',text));group.append(label);});group.prepend(legend);group.append(result);return group;}));
  const paths=[...new Set([...data.chapters.map(x=>x.source),...data.questions.map(x=>x.source)])];$('#source-links').replaceChildren(...paths.map(anchor));
  function openHash(){const target=document.getElementById(location.hash.slice(1));if(target?.classList.contains('chapter'))target.open=true;if(target?.classList.contains('question')){resetFilters();target.open=true;}if(target?.matches('details'))target.scrollIntoView();}
  window.addEventListener('hashchange',openHash);openHash();
  let printing=false,snapshot=[];
  window.addEventListener('beforeprint',()=>{if(printing)return;printing=true;stop();snapshot=$$('details').map(item=>({item,open:item.open,hidden:item.hidden}));snapshot.forEach(({item})=>{item.open=true;item.hidden=false;});});
  window.addEventListener('afterprint',()=>{if(!printing)return;printing=false;snapshot.forEach(({item,open,hidden})=>{item.open=open;item.hidden=hidden;});syncAnswers();syncChapters();});
  $('#print').addEventListener('click',()=>window.print());
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;$$('.sidebar nav a').forEach(a=>{if(a.hash==='#'+visible[0].target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});},{rootMargin:'-130px 0px -50% 0px'});$$('.section').forEach(x=>observer.observe(x));}
}());
