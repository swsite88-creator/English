(() => {
  const STORE = 'meitian-koukai-v1';
  const curiosityWords = [
    { word:'doen', meaning:'字谜 / 拼字词库收录词。源于荷兰语 doen，意为“做”。', tag:'拼字词库', kind:'puzzle', example:'Think of one small thing to do today.', variant:'你提供的词条', say:'doen' },
    { word:'foen', meaning:'字谜 / 拼字词库收录词。', tag:'拼字词库', kind:'puzzle', example:'A word-list entry to recognize and spell.', variant:'你提供的词条', say:'foen' },
    { word:'pampoen', meaning:'南瓜。南非荷兰语借词，对应英语 pumpkin。', tag:'南非语境', kind:'borrowed', example:'The pampoen is ready for the market.', variant:'对应英语：pumpkin', say:'pampoen' },
    { word:'perlemoen', meaning:'鲍鱼。南非英语 / 南非荷兰语词汇。', tag:'南非语境', kind:'borrowed', example:'Perlemoen is found along the South African coast.', variant:'指代南非鲍鱼', say:'perlemoen' },
    { word:'velskoen', meaning:'粗革鞋；南非传统皮鞋。', tag:'南非语境', kind:'borrowed', example:'He wore a pair of velskoen on the farm.', variant:'主词形', say:'velskoen' },
    { word:'veldskoen', meaning:'同 velskoen：粗革鞋、南非传统皮鞋。', tag:'拼写变体', kind:'variant', example:'Veldskoen is another spelling of velskoen.', variant:'velskoen 的拼写变体', say:'veldskoen' },
    { word:'veldschoen', meaning:'同 velskoen：粗革鞋、南非传统皮鞋。', tag:'拼写变体', kind:'variant', example:'Veldschoen is a more traditional / British-style spelling.', variant:'更偏传统 / 英式的拼写变体', say:'veldschoen' },
    { word:'baboen', meaning:'部分词典收录的拼写变体 / 借词。', tag:'拼写变体', kind:'variant', example:'Keep this spelling with its dictionary note.', variant:'词典收录情况因词典而异', say:'baboen' },
    { word:'galjoen', meaning:'加尔琼鱼；南非沿海常见食用鱼。', tag:'南非语境', kind:'borrowed', example:'The galjoen is a well-known South African coastal fish.', variant:'拼写：galjoen', say:'galjoen' }
  ];

  // A practical, finite first course: three words a day, all anchored in real AI/dev tasks.
  const vocabulary = [
    { id:'prompt', word:'prompt', ipa:'/prɑːmpt/', meaning:'提示词；给 AI 的指令', hint:'你输入给 AI、告诉它要做什么的那段话', collocation:'write a clear prompt', sentence:'A clear prompt helps the model understand your goal.', translation:'清楚的提示词能帮助模型理解你的目标。', tag:'AI 对话' },
    { id:'context', word:'context', ipa:'/ˈkɑːntekst/', meaning:'上下文；背景信息', hint:'AI 或程序理解当前问题所需的前后信息', collocation:'provide more context', sentence:'Add more context so the AI can give a useful answer.', translation:'多提供一些背景信息，AI 才能给出有用的回答。', tag:'AI 对话' },
    { id:'model', word:'model', ipa:'/ˈmɑːdəl/', meaning:'模型', hint:'处理输入并生成回答的 AI 系统', collocation:'AI model', sentence:'This model can explain the code in simple English.', translation:'这个模型可以用简单英语解释代码。', tag:'AI 对话' },
    { id:'response', word:'response', ipa:'/rɪˈspɑːns/', meaning:'回答；响应', hint:'你提问或调用程序之后得到的结果', collocation:'generate a response', sentence:'The response is too long, so I asked for a summary.', translation:'回答太长了，所以我让它做个总结。', tag:'AI 对话' },
    { id:'token', word:'token', ipa:'/ˈtoʊkən/', meaning:'词元；模型处理文字的基本单位', hint:'AI 计量输入和输出长度时常用的单位', collocation:'token limit', sentence:'The prompt reached the token limit.', translation:'提示词达到了词元长度上限。', tag:'AI 对话' },
    { id:'generate', word:'generate', ipa:'/ˈdʒenəreɪt/', meaning:'生成；产生', hint:'让 AI 或程序创建出文本、代码或结果', collocation:'generate code', sentence:'The tool can generate a test from this function.', translation:'这个工具可以根据这个函数生成测试。', tag:'AI 对话' },
    { id:'refine', word:'refine', ipa:'/rɪˈfaɪn/', meaning:'改进；润色；精炼', hint:'在初稿基础上再调整，让结果更好', collocation:'refine the prompt', sentence:'I refined the prompt to get a shorter answer.', translation:'我改进了提示词，让回答更简短。', tag:'AI 对话' },
    { id:'explain', word:'explain', ipa:'/ɪkˈspleɪn/', meaning:'解释；说明', hint:'让别人明白代码、原因或做法', collocation:'explain the code', sentence:'Can you explain why this function returns null?', translation:'你能解释一下这个函数为什么返回 null 吗？', tag:'AI 对话' },
    { id:'summarize', word:'summarize', ipa:'/ˈsʌməraɪz/', meaning:'总结；概括', hint:'把一段较长内容压缩成重点', collocation:'summarize the changes', sentence:'Please summarize the changes in three bullet points.', translation:'请用三个要点总结这些改动。', tag:'AI 对话' },
    { id:'code', word:'code', ipa:'/koʊd/', meaning:'代码；编写代码', hint:'计算机程序的文字指令', collocation:'write code', sentence:'I use AI to help me write and understand code.', translation:'我用 AI 帮助自己编写和理解代码。', tag:'编程基础' },
    { id:'function', word:'function', ipa:'/ˈfʌŋkʃən/', meaning:'函数；功能', hint:'可重复调用的一段程序，或产品的一项能力', collocation:'call a function', sentence:'This function checks whether the user is signed in.', translation:'这个函数会检查用户是否已登录。', tag:'编程基础' },
    { id:'variable', word:'variable', ipa:'/ˈveriəbəl/', meaning:'变量', hint:'程序中用于保存、表示某个值的名称', collocation:'declare a variable', sentence:'The variable stores the current page number.', translation:'这个变量保存当前页码。', tag:'编程基础' },
    { id:'parameter', word:'parameter', ipa:'/pəˈræmətər/', meaning:'参数；形参', hint:'定义函数时写在括号里的输入名称', collocation:'function parameter', sentence:'Add a timeout parameter to this function.', translation:'给这个函数增加一个超时参数。', tag:'编程基础' },
    { id:'argument', word:'argument', ipa:'/ˈɑːrɡjumənt/', meaning:'实参；调用时传入的值', hint:'调用函数时实际提供的输入', collocation:'pass an argument', sentence:'Pass the file name as an argument.', translation:'把文件名作为参数传进去。', tag:'编程基础' },
    { id:'return', word:'return', ipa:'/rɪˈtɜːrn/', meaning:'返回；返回值', hint:'函数执行后交回给调用方的结果', collocation:'return a value', sentence:'The function returns a list of matching files.', translation:'这个函数会返回匹配文件的列表。', tag:'编程基础' },
    { id:'debug', word:'debug', ipa:'/ˌdiːˈbʌɡ/', meaning:'调试；排查并修复问题', hint:'找出程序出错原因并处理的过程', collocation:'debug the issue', sentence:'I asked the AI to help me debug this issue.', translation:'我请 AI 帮我排查这个问题。', tag:'排错' },
    { id:'bug', word:'bug', ipa:'/bʌɡ/', meaning:'程序错误；缺陷', hint:'程序表现不符合预期的地方', collocation:'fix a bug', sentence:'The latest update fixed a bug in the search box.', translation:'最近一次更新修复了搜索框里的一个错误。', tag:'排错' },
    { id:'error', word:'error', ipa:'/ˈerər/', meaning:'错误；报错', hint:'程序或工具检测到问题时显示的信息', collocation:'error message', sentence:'The error message points to a missing file.', translation:'这条报错信息指向一个缺失的文件。', tag:'排错' },
    { id:'fix', word:'fix', ipa:'/fɪks/', meaning:'修复；解决', hint:'把问题改好，也可以指一次修复改动', collocation:'fix the problem', sentence:'This change should fix the login problem.', translation:'这项改动应该能修复登录问题。', tag:'排错' },
    { id:'test', word:'test', ipa:'/test/', meaning:'测试；检验', hint:'检查功能或改动是否按预期工作', collocation:'run a test', sentence:'Run the test again after changing the code.', translation:'改完代码后再运行一次测试。', tag:'测试发布' },
    { id:'run', word:'run', ipa:'/rʌn/', meaning:'运行；执行', hint:'让程序、命令或测试开始工作', collocation:'run the app', sentence:'Run the app locally before you deploy it.', translation:'部署之前先在本地运行应用。', tag:'测试发布' },
    { id:'output', word:'output', ipa:'/ˈaʊtpʊt/', meaning:'输出；输出结果', hint:'程序接收输入后产生的结果', collocation:'expected output', sentence:'The actual output does not match the expected output.', translation:'实际输出与预期结果不一致。', tag:'测试发布' },
    { id:'input', word:'input', ipa:'/ˈɪnpʊt/', meaning:'输入；输入内容', hint:'提供给程序或模型处理的数据', collocation:'user input', sentence:'Check the user input before saving it.', translation:'保存之前先检查用户输入。', tag:'测试发布' },
    { id:'build', word:'build', ipa:'/bɪld/', meaning:'构建；生成可运行版本', hint:'把源代码处理成可测试或可发布的应用', collocation:'build the project', sentence:'The build failed because a dependency is missing.', translation:'由于缺少一个依赖，项目构建失败了。', tag:'测试发布' },
    { id:'deploy', word:'deploy', ipa:'/dɪˈplɔɪ/', meaning:'部署；发布到可访问的环境', hint:'把新版本放到线上，让别人可以使用', collocation:'deploy to production', sentence:'We can deploy the update after the tests pass.', translation:'测试通过后，我们就可以部署这次更新。', tag:'测试发布' },
    { id:'release', word:'release', ipa:'/rɪˈliːs/', meaning:'发布；发行的版本', hint:'正式提供给用户使用的某个版本', collocation:'release a new version', sentence:'The team plans to release a new version on Friday.', translation:'团队计划星期五发布新版本。', tag:'测试发布' },
    { id:'file', word:'file', ipa:'/faɪl/', meaning:'文件', hint:'电脑里保存代码、文字或图片的单位', collocation:'open a file', sentence:'Open the config file and check the port number.', translation:'打开配置文件，检查端口号。', tag:'项目协作' },
    { id:'folder', word:'folder', ipa:'/ˈfoʊldər/', meaning:'文件夹；目录', hint:'电脑里用来组织文件的一层结构', collocation:'project folder', sentence:'Keep the images in a separate folder.', translation:'把图片放在单独的文件夹里。', tag:'项目协作' },
    { id:'library', word:'library', ipa:'/ˈlaɪbreri/', meaning:'程序库；库', hint:'可在自己的项目中复用的一组现成代码', collocation:'install a library', sentence:'This library makes it easier to work with dates.', translation:'这个程序库让日期处理更简单。', tag:'项目协作' },
    { id:'dependency', word:'dependency', ipa:'/dɪˈpendənsi/', meaning:'依赖；项目需要的软件包', hint:'项目运行或构建所依赖的外部库或工具', collocation:'install a dependency', sentence:'Install the missing dependency before running the app.', translation:'运行应用前先安装缺失的依赖。', tag:'项目协作' },
    { id:'version', word:'version', ipa:'/ˈvɜːrʒən/', meaning:'版本；版本号', hint:'软件在某次更新或发布时的编号/状态', collocation:'latest version', sentence:'Check that you are using the latest version.', translation:'确认你用的是最新版本。', tag:'项目协作' },
    { id:'repository', word:'repository', ipa:'/rɪˈpɑːzətɔːri/', meaning:'代码仓库；版本库', hint:'集中保存项目代码和修改历史的地方', collocation:'GitHub repository', sentence:'I pushed the changes to the GitHub repository.', translation:'我把改动推送到了 GitHub 仓库。', tag:'Git 与协作' },
    { id:'branch', word:'branch', ipa:'/bræntʃ/', meaning:'分支', hint:'在不直接改主线的情况下单独开发的一条代码线', collocation:'create a branch', sentence:'Create a branch before you try a bigger change.', translation:'尝试较大的改动前，先创建一个分支。', tag:'Git 与协作' },
    { id:'commit', word:'commit', ipa:'/kəˈmɪt/', meaning:'提交；一次代码提交', hint:'把一组代码改动保存为一个有记录的节点', collocation:'make a commit', sentence:'Make a commit after the feature works.', translation:'功能正常后创建一次提交。', tag:'Git 与协作' },
    { id:'merge', word:'merge', ipa:'/mɜːrdʒ/', meaning:'合并', hint:'把一个分支的改动整合到另一个分支', collocation:'merge a branch', sentence:'Review the changes before you merge the branch.', translation:'合并分支前先检查这些改动。', tag:'Git 与协作' },
    { id:'push', word:'push', ipa:'/pʊʃ/', meaning:'推送', hint:'把本地提交发送到远程仓库', collocation:'push changes', sentence:'Push your changes to GitHub when you are ready.', translation:'准备好后，把改动推送到 GitHub。', tag:'Git 与协作' },
    { id:'pull', word:'pull', ipa:'/pʊl/', meaning:'拉取；获取远程更新', hint:'从远程仓库取回别人或其他设备的改动', collocation:'pull the latest changes', sentence:'Pull the latest changes before you start coding.', translation:'开始编程前先拉取最新改动。', tag:'Git 与协作' },
    { id:'workflow', word:'workflow', ipa:'/ˈwɜːrkfloʊ/', meaning:'工作流；自动化流程', hint:'把一系列开发或 AI 操作按顺序串起来', collocation:'automated workflow', sentence:'The workflow runs the tests when code is pushed.', translation:'代码推送后，这个工作流会自动运行测试。', tag:'Git 与协作' },
    { id:'trigger', word:'trigger', ipa:'/ˈtrɪɡər/', meaning:'触发；触发条件', hint:'让自动化流程开始执行的事件或条件', collocation:'trigger a workflow', sentence:'A new commit can trigger the deployment workflow.', translation:'一次新提交可以触发部署工作流。', tag:'Git 与协作' },
    { id:'permission', word:'permission', ipa:'/pərˈmɪʃən/', meaning:'权限；许可', hint:'用户或程序被允许执行某项操作的资格', collocation:'check permissions', sentence:'The app needs permission to read this file.', translation:'这个应用需要读取此文件的权限。', tag:'Git 与协作' },
    { id:'environment', word:'environment', ipa:'/ɪnˈvaɪrənmənt/', meaning:'环境；运行环境', hint:'程序运行所需的一组设置、工具和条件', collocation:'development environment', sentence:'The app works in my local environment.', translation:'这个应用在我的本地环境里能运行。', tag:'Git 与协作' },
    { id:'terminal', word:'terminal', ipa:'/ˈtɜːrmɪnəl/', meaning:'终端；命令行窗口', hint:'输入命令来操作电脑和开发工具的界面', collocation:'open a terminal', sentence:'Open a terminal and run the install command.', translation:'打开终端并运行安装命令。', tag:'Git 与协作' },
    { id:'update', word:'update', ipa:'/ˈʌpdeɪt/', meaning:'更新；最新情况', hint:'让软件变成较新版本，或告诉别人进展', collocation:'update the package', sentence:'Update the package to fix the security issue.', translation:'更新这个软件包以修复安全问题。', tag:'Git 与协作' }
  ];

  const lessons = [
    { sentence:'I asked the AI to explain the code step by step.', translation:'我让 AI 一步一步解释这段代码。', note:'工作里可以直接用这句话，让解释变得更清楚。', focus:['step by step','explain the code'] },
    { sentence:'The update fixed the bug without changing the design.', translation:'这次更新修复了错误，没有改动设计。', note:'描述一次改动的结果：修了什么，哪些地方没变。', focus:['fixed the bug','without changing'] },
    { sentence:'Can you show me where this function is used?', translation:'你能告诉我这个函数在哪里被使用吗？', note:'在代码评审或读项目时，礼貌地追问一个函数的用途。', focus:['where','is used'] },
    { sentence:'Let’s test one small change before we deploy.', translation:'我们先测试一个小改动，再部署。', note:'先做小范围验证，再发布到线上。', focus:['one small change','before we deploy'] },
    { sentence:'I saved the prompt so I can use it again.', translation:'我把这段提示词存了下来，这样之后还能再用。', note:'prompt 是 AI 工作流里很常见的“提示词 / 指令”。', focus:['saved the prompt','use it again'] },
    { sentence:'The error message points to a missing file.', translation:'这条错误信息指向一个缺失的文件。', note:'points to 表示“指向、表明”，常见于排查问题。', focus:['error message','points to'] },
    { sentence:'I’ll review the changes and send you a quick update.', translation:'我会检查这些改动，然后给你一个简短更新。', note:'适合在协作时说明接下来要做的事。', focus:['review the changes','quick update'] }
  ];

  const freshState = () => ({ version:2, rounds:{}, checkins:[], reviewed:[], savedWords:[], notes:[], review:[], focus:null, introduced:[], batchDate:null, batchIds:[], vocabMode:'new', vocabReveal:false, search:'' });
  let state;
  try { state = { ...freshState(), ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch { state = freshState(); }
  if (!Array.isArray(state.introduced)) state.introduced = [];
  if (!Array.isArray(state.batchIds)) state.batchIds = [];
  if (!Array.isArray(state.review)) state.review = [];

  const $ = (q, root=document) => root.querySelector(q);
  const $$ = (q, root=document) => [...root.querySelectorAll(q)];
  const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dateKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const today = dateKey();
  function plusDays(n){ const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return dateKey(d); }
  function persist(){ try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { toast('浏览器暂时无法保存，请检查本地存储设置。'); } updateReviewCount(); }
  function toast(msg){ const el=$('#toast'); if(!el)return; el.textContent=msg; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),3000); }
  function bundledAudioPath(text){
    const value=String(text||'').trim();
    const word=vocabulary.find(x=>x.word===value);
    if(word)return `audio/generated/split/words/${word.id}.mp3`;
    const curiosity=curiosityWords.find(x=>x.word===value);
    if(curiosity)return `audio/generated/split/curiosity/${curiosity.word}.mp3`;
    const example=vocabulary.find(x=>x.sentence===value);
    if(example)return `audio/generated/split/sentences/${example.id}.mp3`;
    const lessonIndex=lessons.findIndex(x=>x.sentence===value);
    return lessonIndex>=0?`audio/generated/split/sentences/lesson-${lessonIndex+1}.mp3`:'';
  }
  let activeAudio=null;
  function speak(text, rate=1){
    const file=bundledAudioPath(text);
    if(file){
      window.speechSynthesis?.cancel();
      if(activeAudio){activeAudio.pause();activeAudio.currentTime=0;}
      const audio=new Audio(file); activeAudio=audio; audio.playbackRate=rate;
      let failed=false;
      const fallback=()=>{if(failed)return;failed=true;activeAudio=null;playWithBrowserVoice(text,rate);};
      audio.onerror=fallback;
      audio.play().catch(fallback);
      return;
    }
    playWithBrowserVoice(text,rate);
  }
  function playWithBrowserVoice(text,rate){
    if(!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)){ toast('这段语音暂时无法播放，请检查浏览器和设备音量。'); return; }
    const engine=window.speechSynthesis;
    engine.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang='en-US'; utterance.rate=rate;
    const voices=engine.getVoices();
    utterance.voice=voices.find(v=>/^en-US/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;
    utterance.onerror=(event)=>{ if(event.error!=='canceled'&&event.error!=='interrupted') toast('浏览器语音没有播放出来。请检查设备音量/静音，并在系统语音设置中安装英文语音。'); };
    engine.speak(utterance);
    window.setTimeout(()=>{ if(engine.pending||engine.speaking)return; if(!voices.length) toast('浏览器没有英文语音；请检查设备音量。'); },900);
  }
  function streak(){ let n=0, d=new Date(); if(!state.checkins.includes(dateKey(d))) d.setDate(d.getDate()-1); while(state.checkins.includes(dateKey(d))){ n++; d.setDate(d.getDate()-1); } return n; }
  function currentLesson(){ const origin=new Date(2025,0,1); const now=new Date(); const day=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-origin)/86400000); return lessons[((day%lessons.length)+lessons.length)%lessons.length]; }
  function completed(){ return (state.rounds[today]||0)>=3; }
  function dueCards(){ return (state.review||[]).filter(x=>!x.mastered&&x.due<=today); }
  function reviewCount(){ return dueCards().length; }
  function updateReviewCount(){ const e=$('#review-nav-count'); if(e) e.textContent=reviewCount(); }
  function ensureBatch(){
    if(state.batchDate!==today){
      const carry=state.batchIds.filter(id=>!state.introduced.includes(id));
      const ordered=[...carry,...vocabulary.map(w=>w.id)];
      state.batchIds=[...new Set(ordered)].filter(id=>!state.introduced.includes(id)).slice(0,3);
      state.batchDate=today; state.vocabMode=state.batchIds.length?'new':'review'; state.vocabReveal=false;
      persist();
    }
    return state.batchIds.map(id=>vocabulary.find(w=>w.id===id)).filter(Boolean);
  }
  function activeNewWord(){ const batch=ensureBatch(); return batch.find(w=>!state.introduced.includes(w.id))||null; }
  function wordById(id){
    const clean=String(id||'').replace(/^work:/,'');
    return vocabulary.find(w=>w.id===clean)||curiosityWords.find(w=>w.word===clean)||{word:clean,meaning:'你保存的工作英语词条。',tag:'我的词条',example:'Try saying this word aloud.',say:clean};
  }
  function ratingDays(rating, previous=0){
    if(rating==='again') return 1;
    if(rating==='hard') return Math.max(3,Math.ceil((previous||1)*1.5));
    return Math.max(7,Math.ceil((previous||1)*2));
  }
  let currentView='today';
  function setView(view){ currentView=view; $$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===view)); render(); $('#app-main').focus({preventScroll:true}); }
  function roundMarkup(){ const count=Math.min(state.rounds[today]||0,3); return `<div class="rounds"><span class="round-label">跟读</span>${[1,2,3].map(i=>`<span class="round-dot ${count>=i?'done':''}" aria-label="第${i}次${count>=i?'已完成':'未完成'}">${count>=i?'✓':i}</span>`).join('')}</div>`; }
  function highlight(s, focus=[]){ let out=esc(s); focus.forEach(term=>{ const safe=esc(term).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); out=out.replace(new RegExp(`(${safe})`,'gi'),'<span class="em">$1</span>'); }); return out; }
  function renderToday(){
    const l=currentLesson(), n=state.rounds[today]||0, done=completed(), date=new Date();
    const dateText=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(date);
    const recall=state.reviewed.includes(today), learned=state.introduced.length;
    return `<section class="page-enter">
      <div class="welcome-row"><div><div class="eyebrow">A SMALL STEP, EVERY DAY</div><h1>早上好，今天也来<span>开口</span>吧。</h1></div><div class="welcome-date"><b>${esc(dateText)}</b>给自己留 5 分钟，就很不错。</div></div>
      <div class="dashboard-grid"><article class="card lesson-card"><div class="lesson-top"><span class="lesson-label"><span class="sun">✳</span> 今日工作英语</span><span class="lesson-number">TODAY · <b>${String(date.getDay()||7).padStart(2,'0')}</b> <span style="color:#b6b8b3">/ 07</span></span></div>
        <div class="audio-line">LISTEN · UNDERSTAND · SAY IT</div><p class="phrase" id="today-phrase">${highlight(l.sentence,l.focus)}</p><p class="translation">${esc(l.translation)}</p><div class="sentence-meaning">${esc(l.note)}</div>
        <div class="audio-actions"><button class="btn" id="listen"><span class="play-icon">▶</span> 听自然语速</button><button class="btn secondary" id="listen-slow"><span>↘</span> 慢一点听</button><button class="btn ghost small" id="listen-again">再听一次 ↻</button></div>
        <div class="practice-footer"><div class="practice-hint">建议：先听，再跟着说。<b>${done?'今天练习完成，做得很好。':'不求完美，张口就算一次。'}</b></div><div id="round-indicator">${roundMarkup()}</div></div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn secondary small" id="understood">${recall?'✓ 已理解':'我看懂了'}</button><button class="btn ${done?'complete':'small'}" id="mark-round">${done?'✓ 今日完成':`我跟读了 · ${Math.min(n+1,3)}/3`}</button></div>
      </article><aside class="side-column"><div class="card streak-card"><div class="streak-copy"><small>连续开口</small><strong>${streak()} <span>天</span></strong></div><div class="streak-icon">✳</div></div>
        <div class="card journey-card"><div class="section-title"><h3>今天的小路线</h3><button data-goto="progress">练习记录 ↗</button></div><ul class="journey-list"><li><span class="step-check ${recall?'done':''}">${recall?'✓':''}</span><span>看懂今天的句子 <b>${recall?'已完成':'约 1 分钟'}</b></span></li><li><span class="step-check ${n?'done':''}">${n?'✓':''}</span><span>听听它的节奏 <b>${n?'已开始':'自然语速 / 慢速'}</b></span></li><li><span class="step-check ${done?'done':''}">${done?'✓':''}</span><span>大声跟读三遍 <b>${done?'完成':'约 2 分钟'}</b></span></li></ul></div>
        <div class="card vocab-teaser"><div class="vocab-teaser-top"><span class="vocab-chip">AI · CODE · ENGLISH</span><span class="vocab-teaser-count">${learned} / ${vocabulary.length}</span></div><h3>每天 3 个，学工作里真会遇到的词。</h3><p>搭配、真实例句、主动回想和间隔复习；不再填坐标表。</p><button class="btn secondary small" data-goto="words">开始今日词汇 ↗</button>${reviewCount()?`<small class="teaser-due">另有 ${reviewCount()} 个词到期复习</small>`:''}</div>
      </aside></div>
      <div class="extra-row"><div class="card mini-card clickable" data-goto="review"><div class="mini-icon">↻</div><div class="mini-copy"><small>该复习的先看一眼</small><strong>${reviewCount()?`${reviewCount()} 个词条等你回顾`:'开启第一张工作词汇卡片'}</strong></div><span class="arrow">›</span></div><div class="card mini-card clickable" data-goto="words"><div class="mini-icon green">⌘</div><div class="mini-copy"><small>AI / 编程场景</small><strong>${vocabulary.length} 个工作词 · 每天 3 个</strong></div><span class="arrow">›</span></div></div>
    </section>`;
  }
  function wordCard(w, isWork=true){
    const id=isWork?`work:${w.id}`:w.word;
    const saved=(state.review||[]).some(x=>x.id===id&&!x.mastered);
    const example=w.sentence||w.example||'';
    const detail=w.collocation?`<div class="word-collocation">${esc(w.collocation)}</div>`:'';
    return `<article class="card word-card"><div class="word-card-top"><span class="word-tag ${w.kind==='borrowed'?'borrowed':''}">${esc(w.tag||'工作英语')}</span><button class="icon-button" data-say-text="${esc(w.word)}" aria-label="播放 ${esc(w.word)} 发音">▶</button></div><div class="word-word">${esc(w.word)}${w.ipa?`<span class="word-pron">${esc(w.ipa)}</span>`:''}</div><div class="word-definition">${esc(w.meaning)}</div>${detail}<div class="word-example">${esc(example)}</div><div class="word-actions"><button class="add-word" data-add-review="${esc(id)}">${saved?'✓ 已在复习列表':'＋ 加入间隔复习'}</button></div></article>`;
  }
  function studyCardMarkup(item, mode, index, total){
    if(!item) return `<div class="vocab-done"><div class="vocab-done-mark">✓</div><h2>${mode==='new'?'今天的 3 个新词学完了。':'今天到期的词复习完了。'}</h2><p>${mode==='new'?'先回想、再看例句，已学内容会在合适的时候回来。':'复习完成。明天再看一眼，会比硬背更牢。'}</p><button class="btn secondary small" data-vocab-mode="${mode==='new'?'review':'new'}">${mode==='new'&&reviewCount()?`去复习 ${reviewCount()} 个到期词`:'看看词汇库'}</button></div>`;
    const isRevealed=!!state.vocabReveal;
    const isWork=mode==='new'||String(item.id||'').startsWith('work:');
    const real=mode==='new'?item:wordById(item.id);
    const realId=mode==='new'?`work:${real.id}`:item.id;
    const hint=real.hint||'先试着回想它的中文意思，以及你会在什么工作场景里用到。';
    const tag=mode==='new'?`今日新词 ${index+1} / ${total}`:`到期复习 ${index+1} / ${total}`;
    return `<article class="card vocab-study-card ${isRevealed?'is-revealed':''}"><div class="vocab-card-head"><span class="vocab-chip">${tag}</span><span class="vocab-category">${esc(real.tag||'工作英语')}</span></div><div class="vocab-recall"><div class="vocab-term">${esc(real.word)}</div><div class="vocab-ipa">${esc(real.ipa||'')}</div><p class="vocab-hint"><b>先别急着翻译：</b>${esc(hint)}</p><div class="vocab-prompt-line">想一想：这个词在你写代码或使用 AI 时，最可能出现在哪句话里？</div><button class="btn ghost small" data-speak-study="${esc(real.sentence||real.example||real.word)}">▶ 听英文</button></div>${isRevealed?`<div class="vocab-answer"><div class="vocab-meaning">${esc(real.meaning)}</div>${real.collocation?`<div class="vocab-collocation"><small>常一起出现</small><b>${esc(real.collocation)}</b></div>`:''}<div class="vocab-example"><div class="vocab-example-en">${esc(real.sentence||real.example||'')}</div><div class="vocab-example-zh">${esc(real.translation||real.variant||'')}</div></div><div class="vocab-rate-label">刚才你想起来了吗？如实选，系统会安排下次复习。</div><div class="vocab-ratings"><button class="rate-again" data-rate="again"><b>没想起</b><small>明天再见</small></button><button class="rate-hard" data-rate="hard"><b>有点印象</b><small>稍后再复习</small></button><button class="rate-good" data-rate="good"><b>想得起来</b><small>拉长间隔</small></button></div></div>`:`<div class="vocab-reveal-row"><button class="btn" id="reveal-vocab">我想好了，看看答案</button></div>`}</article>`;
  }
  function renderWords(){
    const batch=ensureBatch();
    const newItems=batch.filter(w=>!state.introduced.includes(w.id));
    let mode=state.vocabMode==='review'?'review':'new';
    let due=dueCards();
    let item=mode==='review'?due[0]:newItems[0];
    if(mode==='review'&&!due.length&&newItems.length){mode='new';state.vocabMode='new';item=newItems[0];}
    const index=mode==='new'?Math.max(0,batch.findIndex(w=>w.id===item?.id)):0;
    const total=mode==='new'?batch.length:due.length;
    const seen=state.introduced.length;
    const q=(state.search||'').trim().toLowerCase();
    const filtered=vocabulary.filter(w=>!q||[w.word,w.meaning,w.collocation,w.tag,w.sentence].join(' ').toLowerCase().includes(q));
    const content=mode==='new'?studyCardMarkup(item,'new',index,total):studyCardMarkup(item,'review',index,due.length);
    return `<section class="page-enter vocab-page"><div class="page-heading"><div><div class="eyebrow">WORDS YOU MEET AT WORK</div><h1>把工作里遇到的词，慢慢变成熟词。</h1><p>每天 3 个；先回想，再看搭配和真实例句。记不牢也会回来，不用抄词表。</p></div><span class="count-pill">${seen} / ${vocabulary.length} 个已学</span></div>
      <div class="vocab-stats"><div><small>今日新词</small><b>3 个</b><span>约 3 分钟</span></div><div><small>待复习</small><b>${reviewCount()} 个</b><span>按记忆安排</span></div><div><small>词汇路线</small><b>${vocabulary.length} 个</b><span>AI · 编程 · 协作</span></div></div>
      <div class="vocab-switch"><div><span class="vocab-chip">${mode==='new'?'今日学习':'间隔复习'}</span><strong>${mode==='new'?'先学少量新词，再靠回想巩固':'把快要忘的词，在合适时候捡回来'}</strong></div><div class="vocab-switch-actions"><button class="btn ${mode==='review'?'':'secondary'} small" data-vocab-mode="review" ${reviewCount()?'':'disabled'}>复习 ${reviewCount()}</button><button class="btn ${mode==='new'?'':'secondary'} small" data-vocab-mode="new" ${newItems.length?'':'disabled'}>今日新词 ${newItems.length?`${batch.length-newItems.length+1}/${batch.length}`:'已完成'}</button></div></div>
      ${content}
      <div class="vocab-method-note"><b>怎么记更牢：</b>不是盯着中文反复看，而是先尝试从英文词和工作场景里回想意思；揭晓后顺手读搭配和整句。你选“想起 / 没想起”，系统再决定它什么时候回来。</div>
      <section class="vocab-library"><div class="library-title"><div><div class="eyebrow">YOUR WORKING VOCABULARY</div><h2>工作词汇库</h2><p>每个词都有常见搭配和 AI / 编程语境例句。</p></div><span class="count-pill">${filtered.length} 个</span></div><div class="library-toolbar"><div class="search-box"><input id="word-search" placeholder="搜英文、中文或搭配…" value="${esc(state.search||'')}" aria-label="搜索工作英语词汇" /></div></div><div class="word-grid" id="word-grid">${filtered.length?filtered.map(w=>wordCard(w,true)).join(''):'<div class="card empty-state" style="grid-column:1/-1"><strong>没有找到这个词</strong>换个英文、中文或搭配试试。</div>'}</div>
        <details class="curiosity-bank"><summary>你提供的 9 个趣味拼字词（独立保留，不混入工作词汇学习）</summary><div class="word-grid curiosity-grid">${curiosityWords.map(w=>wordCard(w,false)).join('')}</div></details>
      </section></section>`;
  }
  function renderReview(){
    const due=dueCards();
    const upcoming=(state.review||[]).filter(x=>!x.mastered).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,12);
    return `<section class="page-enter"><div class="page-heading"><div><div class="eyebrow">SPACED REVIEW</div><h1>复习，不用从头再背。</h1><p>已经学过的词会按你回想的难易程度安排回来；到期时练一遍就好。</p></div><span class="count-pill">${due.length} 个现在到期</span></div><div class="card review-panel review-overview"><div class="empty-icon">↻</div><h2>${due.length?'先处理今天到期的词':'今天没有到期词。'}</h2><p>${due.length?'去每日词汇页逐个回想，揭晓答案后告诉网站你记得多牢。':'继续学新词就好。已加入的词会按间隔再出现。'}</p><button class="btn" data-goto="words" data-start-review="${due.length?'1':'0'}">${due.length?`开始复习 ${due.length} 个词`:'去学今日新词'}</button></div><div class="due-list"><h3>学习队列</h3>${upcoming.length?upcoming.map(x=>{const w=wordById(x.id);return `<div class="card due-row"><b>${esc(w.word)}</b><span>${x.due<=today?'今天复习':`${x.due} 复习`} · ${esc(w.meaning||'')}</span></div>`;}).join(''):'<div class="card due-row"><span>还没有词条。去每日词汇页学习一个词，或从词库中加入想学的词。</span></div>'}</div></section>`;
  }
  function renderProgress(){
    const days=Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(13-i));const key=dateKey(d);const active=state.checkins.includes(key);const rounds=state.rounds[key]||0;return {key,label:new Intl.DateTimeFormat('zh-CN',{weekday:'narrow'}).format(d),day:d.getDate(),level:active?(rounds>=3?3:rounds>=1?2:1):0};});
    const done=state.checkins.length;
    return `<section class="page-enter"><div class="page-heading"><div><div class="eyebrow">KEEP YOUR LITTLE WINS</div><h1>每一次开口和想起，都算数。</h1><p>这里只记录你自己的积累，不用和别人比较。</p></div><span class="count-pill">本地练习记录</span></div><div class="progress-grid"><article class="card progress-card"><h3>最近两周</h3><p>颜色越深，代表当天跟读轮次越多。</p><div class="heatmap">${days.map(d=>`<div class="heat-day">${d.label}<div class="heat-cell ${d.level?'level'+d.level:''}" title="${d.key}：${d.level?'练习过':'未记录'}"></div></div>`).join('')}</div><div class="week-labels">${days.map(d=>`<span>${d.day}</span>`).join('')}</div><div style="display:flex;gap:8px;align-items:center;margin-top:17px;font-size:9px;color:#939b9c">少 <i class="heat-cell" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level1" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level2" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level3" style="width:11px;height:11px;margin:0"></i> 多</div></article><article class="card progress-card"><h3>我一点点积累的</h3><p>不用比较，只和昨天的自己比。</p><div class="stat-row"><div class="stat-box"><small>连续天数</small><strong>${streak()}</strong></div><div class="stat-box"><small>练习打卡</small><strong>${done}</strong></div><div class="stat-box"><small>已学工作词</small><strong>${state.introduced.length}</strong></div></div><div class="milestone"><div class="milestone-icon">✳</div><div><strong>${streak()>=7?'连续一周，真不简单。':streak()>=3?'已经连续练习几天了。':'每天五分钟，慢慢攒熟悉感。'}</strong><small>${state.reviewed.includes(today)?'今天已看懂句子':'下一小步：听一句，跟一句。'}</small></div></div><button class="btn secondary small" style="margin-top:15px" data-goto="words">去学今日词汇 ↗</button></article></div><div class="card progress-card" style="margin-bottom:30px"><h3>最近练过的句子</h3><p>每天从一句真实工作英语开始，今天这句也能再听。</p>${state.checkins.slice().reverse().slice(0,5).map(date=>`<div class="due-row" style="padding-left:0;padding-right:0;border-bottom:1px dashed var(--line)"><span>${date===today?'今天':date}</span><span>${state.rounds[date]||0} 次跟读</span></div>`).join('')||'<div class="empty-state" style="padding:18px">完成第一次跟读后，这里就会留下记录。</div>'}</div></section>`;
  }
  function render(){ const main=$('#app-main'); if(!main)return; main.innerHTML=currentView==='today'?renderToday():currentView==='words'?renderWords():currentView==='review'?renderReview():renderProgress(); updateReviewCount(); bindEvents(); }
  function addReview(item){
    const isWork=!!item.id;
    const id=isWork?`work:${item.id}`:item.word;
    if((state.review||[]).some(x=>x.id===id&&!x.mastered)){toast('这个词已经在复习队列里了。');return;}
    if(isWork&&!state.introduced.includes(item.id)) state.introduced.push(item.id);
    state.review.push({id,due:today,interval:0,mastered:false}); persist(); render(); toast(`${item.word} 已加入到期复习。`);
  }
  function rateCurrent(rating){
    const mode=state.vocabMode==='review'?'review':'new';
    let id, word;
    if(mode==='new'){
      word=activeNewWord(); if(!word)return; id=`work:${word.id}`;
      if(!state.introduced.includes(word.id)) state.introduced.push(word.id);
    }else{
      const card=dueCards()[0]; if(!card)return; id=card.id; word=wordById(id);
    }
    let card=state.review.find(x=>x.id===id);
    if(!card){ card={id,due:today,interval:0,mastered:false}; state.review.push(card); }
    const days=ratingDays(rating,card.interval||0);
    card.interval=days; card.due=plusDays(days); card.lastRating=rating; card.mastered=false;
    state.vocabReveal=false;
    if(mode==='new'&&!activeNewWord()) state.vocabMode=reviewCount()?'review':'new';
    persist(); render();
    toast(`${word.word} 已安排在 ${days} 天后复习。`);
  }
  function bindWordActions(root=document){
    $$('[data-say-text]',root).forEach(b=>b.onclick=()=>speak(b.dataset.sayText));
    $$('[data-add-review]',root).forEach(b=>b.onclick=()=>addReview(wordById(b.dataset.addReview)));
  }
  function bindEvents(){
    $$('[data-goto]').forEach(el=>el.addEventListener('click',()=>{
      if(el.dataset.startReview==='1') state.vocabMode='review';
      setView(el.dataset.goto);
    }));
    if(currentView==='today'){
      $('#listen')?.addEventListener('click',()=>speak(currentLesson().sentence));
      $('#listen-slow')?.addEventListener('click',()=>speak(currentLesson().sentence,.78));
      $('#listen-again')?.addEventListener('click',()=>speak(currentLesson().sentence));
      $('#understood')?.addEventListener('click',()=>{if(!state.reviewed.includes(today))state.reviewed.push(today);persist();render();toast('看懂一句，也是今天的进步。');});
      $('#mark-round')?.addEventListener('click',()=>{if(completed()){toast('今天已经完成，明天再来就好。');return;}state.rounds[today]=Math.min((state.rounds[today]||0)+1,3);if(completed()&&!state.checkins.includes(today))state.checkins.push(today);persist();render();if(completed())toast('今日练习完成。做得很好！');});
    }
    if(currentView==='words'){
      $('#reveal-vocab')?.addEventListener('click',()=>{state.vocabReveal=true;persist();render();});
      $$('[data-rate]').forEach(b=>b.addEventListener('click',()=>rateCurrent(b.dataset.rate)));
      $$('[data-vocab-mode]').forEach(b=>b.addEventListener('click',()=>{
        if(b.dataset.vocabMode==='review'&&!reviewCount()){toast('现在没有到期词。');return;}
        state.vocabMode=b.dataset.vocabMode;state.vocabReveal=false;persist();render();
      }));
      const search=$('#word-search');
      search?.addEventListener('input',()=>{
        const cursor=search.selectionStart; state.search=search.value;
        const grid=$('#word-grid'); const q=state.search.trim().toLowerCase();
        const found=vocabulary.filter(w=>![w.word,w.meaning,w.collocation,w.tag,w.sentence].join(' ').toLowerCase().includes(q)===false);
        if(grid)grid.innerHTML=found.length?found.map(w=>wordCard(w,true)).join(''):'<div class="card empty-state" style="grid-column:1/-1"><strong>没有找到这个词</strong>换个英文、中文或搭配试试。</div>';
        bindWordActions(grid||document);
        const count=$('.library-title .count-pill'); if(count)count.textContent=`${found.length} 个`;
        search.focus(); search.setSelectionRange(cursor,cursor);
      });
      bindWordActions();
      $$('[data-speak-study]').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.speakStudy)));
    }
    if(currentView==='review'){
      // The dedicated review page points to the same learning flow, avoiding a second, inconsistent scheduler.
    }
  }
  $$('.nav-link').forEach(b=>b.addEventListener('click',()=>{$('#main-nav')?.classList.remove('open');setView(b.dataset.view);}));
  $('#mobile-menu')?.addEventListener('click',()=>$('.main-nav').classList.toggle('open'));
  $('#about-method')?.addEventListener('click',()=>$('#method-dialog').showModal());
  $('#close-method')?.addEventListener('click',()=>$('#method-dialog').close());
  $('#method-dialog')?.addEventListener('click',e=>{if(e.target.id==='method-dialog')$('#method-dialog').close();});
  render();
})();
