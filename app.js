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

  // A practical, finite first course: five words a day, all anchored in real AI/dev tasks.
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

  const supplementalVocabulary =   [
    {
      "id": "ai-agent",
      "word": "agent",
      "meaning": "智能体；代理程序",
      "hint": "能按目标调用工具、完成多步任务的 AI 程序",
      "collocation": "AI agent",
      "sentence": "The agent can search the project and update the code.",
      "translation": "这个智能体可以搜索项目并更新代码。",
      "tag": "AI 基础"
    },
    {
      "id": "inference",
      "word": "inference",
      "meaning": "推理；推理过程",
      "hint": "训练完成后，模型根据输入生成结果的过程",
      "collocation": "run inference",
      "sentence": "Inference takes longer when the prompt is very long.",
      "translation": "提示词很长时，推理会花更久。",
      "tag": "AI 基础"
    },
    {
      "id": "training",
      "word": "training",
      "meaning": "训练；模型训练",
      "hint": "用数据让模型学习规律的过程",
      "collocation": "training data",
      "sentence": "The model learned this pattern during training.",
      "translation": "模型在训练过程中学会了这种模式。",
      "tag": "AI 基础"
    },
    {
      "id": "fine-tune",
      "word": "fine-tune",
      "meaning": "微调；小幅调整",
      "hint": "在已有模型基础上，用特定数据进一步训练",
      "collocation": "fine-tune a model",
      "sentence": "We fine-tuned the model with examples from our support tickets.",
      "translation": "我们用客服工单中的例子微调了模型。",
      "tag": "AI 基础"
    },
    {
      "id": "dataset",
      "word": "dataset",
      "meaning": "数据集",
      "hint": "用于训练、测试或分析的一组数据",
      "collocation": "training dataset",
      "sentence": "Remove duplicate records from the dataset before training.",
      "translation": "训练前先从数据集中删除重复记录。",
      "tag": "AI 基础"
    },
    {
      "id": "hallucination",
      "word": "hallucination",
      "meaning": "幻觉；模型编造的内容",
      "hint": "AI 把不准确或没有依据的信息说得像真的一样",
      "collocation": "AI hallucination",
      "sentence": "Check the source because the model may produce a hallucination.",
      "translation": "要核对来源，因为模型可能会产生幻觉。",
      "tag": "AI 基础"
    },
    {
      "id": "embedding",
      "word": "embedding",
      "meaning": "嵌入向量；文本表示",
      "hint": "把文字或图片转换成便于计算和比较的数字表示",
      "collocation": "text embedding",
      "sentence": "The search system compares embeddings to find similar documents.",
      "translation": "搜索系统会比较嵌入向量来查找相似文档。",
      "tag": "AI 基础"
    },
    {
      "id": "vector",
      "word": "vector",
      "meaning": "向量；向量数据",
      "hint": "由一组有顺序的数字组成，可表示一个位置或特征",
      "collocation": "vector database",
      "sentence": "Each document is stored as a vector in the index.",
      "translation": "每份文档都以向量形式保存在索引里。",
      "tag": "AI 基础"
    },
    {
      "id": "context-window",
      "word": "context window",
      "meaning": "上下文窗口",
      "hint": "模型一次处理输入和历史对话的长度范围",
      "collocation": "context window limit",
      "sentence": "The conversation is too long for the model's context window.",
      "translation": "这段对话超过了模型的上下文窗口。",
      "tag": "AI 基础"
    },
    {
      "id": "system-prompt",
      "word": "system prompt",
      "meaning": "系统提示词",
      "hint": "预先设定 AI 角色、规则和回答方式的指令",
      "collocation": "write a system prompt",
      "sentence": "The system prompt tells the assistant which tools it can use.",
      "translation": "系统提示词会告诉助手它可以使用哪些工具。",
      "tag": "AI 基础"
    },
    {
      "id": "temperature",
      "word": "temperature",
      "meaning": "温度参数；生成随机度",
      "hint": "控制模型回答变化程度的设置，不是实际温度",
      "collocation": "set the temperature",
      "sentence": "A lower temperature usually makes the output more consistent.",
      "translation": "较低的温度参数通常会让输出更稳定。",
      "tag": "AI 基础"
    },
    {
      "id": "multimodal",
      "word": "multimodal",
      "meaning": "多模态的",
      "hint": "能够处理文字、图像或音频等多种类型内容",
      "collocation": "multimodal model",
      "sentence": "The multimodal model can describe the image and answer questions about it.",
      "translation": "这个多模态模型能描述图片并回答相关问题。",
      "tag": "AI 基础"
    },
    {
      "id": "tool-call",
      "word": "tool call",
      "meaning": "工具调用",
      "hint": "AI 按需要调用搜索、代码或其他外部工具",
      "collocation": "make a tool call",
      "sentence": "The assistant made a tool call to check the latest price.",
      "translation": "助手调用了工具来查看最新价格。",
      "tag": "AI 基础"
    },
    {
      "id": "evaluation",
      "word": "evaluation",
      "meaning": "评估；效果评测",
      "hint": "用统一标准检查模型或功能表现的过程",
      "collocation": "model evaluation",
      "sentence": "We use the same questions for every model evaluation.",
      "translation": "每次评估模型时，我们都使用同一组问题。",
      "tag": "AI 基础"
    },
    {
      "id": "latency",
      "word": "latency",
      "meaning": "延迟；响应耗时",
      "hint": "发出请求到收到结果之间等待的时间",
      "collocation": "reduce latency",
      "sentence": "Streaming the response can make the latency feel shorter.",
      "translation": "流式返回结果能让人感觉等待时间更短。",
      "tag": "AI 基础"
    },
    {
      "id": "syntax",
      "word": "syntax",
      "meaning": "语法；代码书写规则",
      "hint": "编程语言要求代码遵循的结构和写法",
      "collocation": "syntax error",
      "sentence": "The editor highlights a syntax error on line twelve.",
      "translation": "编辑器标出了第 12 行的语法错误。",
      "tag": "编程基础"
    },
    {
      "id": "loop",
      "word": "loop",
      "meaning": "循环；循环语句",
      "hint": "让程序重复执行一段代码的结构",
      "collocation": "for loop",
      "sentence": "Use a loop to check every file in the folder.",
      "translation": "用循环检查文件夹里的每个文件。",
      "tag": "编程基础"
    },
    {
      "id": "condition",
      "word": "condition",
      "meaning": "条件；条件判断",
      "hint": "程序根据真假结果决定下一步怎么做",
      "collocation": "check a condition",
      "sentence": "The function returns early if this condition is false.",
      "translation": "如果这个条件为假，函数就会提前返回。",
      "tag": "编程基础"
    },
    {
      "id": "boolean",
      "word": "boolean",
      "meaning": "布尔值；真或假",
      "hint": "只能表示 true 或 false 的数据类型",
      "collocation": "boolean value",
      "sentence": "The isReady variable stores a boolean value.",
      "translation": "isReady 变量保存一个布尔值。",
      "tag": "编程基础"
    },
    {
      "id": "string",
      "word": "string",
      "meaning": "字符串；文本值",
      "hint": "由字符组成的一段文字",
      "collocation": "string value",
      "sentence": "Convert the number to a string before displaying it.",
      "translation": "显示之前先把数字转换成字符串。",
      "tag": "编程基础"
    },
    {
      "id": "array",
      "word": "array",
      "meaning": "数组",
      "hint": "按顺序存放多个值的数据结构",
      "collocation": "array of items",
      "sentence": "The array contains the names of all uploaded files.",
      "translation": "这个数组包含所有已上传文件的名称。",
      "tag": "编程基础"
    },
    {
      "id": "object",
      "word": "object",
      "meaning": "对象；键值数据",
      "hint": "用属性和值组合起来表示一项数据",
      "collocation": "JavaScript object",
      "sentence": "The object stores the user's name and email address.",
      "translation": "这个对象保存用户的姓名和电子邮箱地址。",
      "tag": "编程基础"
    },
    {
      "id": "class",
      "word": "class",
      "meaning": "类；对象模板",
      "hint": "用来定义一组对象共有属性和行为的结构",
      "collocation": "define a class",
      "sentence": "This class handles requests from the browser.",
      "translation": "这个类负责处理浏览器发来的请求。",
      "tag": "编程基础"
    },
    {
      "id": "method",
      "word": "method",
      "meaning": "方法；对象中的函数",
      "hint": "属于某个对象或类、可以执行操作的函数",
      "collocation": "call a method",
      "sentence": "Call the save method after the user edits the form.",
      "translation": "用户修改表单后调用 save 方法。",
      "tag": "编程基础"
    },
    {
      "id": "property",
      "word": "property",
      "meaning": "属性；对象中的字段",
      "hint": "描述对象特征或保存其数据的名称和值",
      "collocation": "object property",
      "sentence": "The width property controls how much space the panel uses.",
      "translation": "width 属性控制面板占用的空间。",
      "tag": "编程基础"
    },
    {
      "id": "module",
      "word": "module",
      "meaning": "模块",
      "hint": "把相关代码放在一起并供其他文件使用的单元",
      "collocation": "import a module",
      "sentence": "Move the date helpers into a separate module.",
      "translation": "把日期辅助函数移到单独的模块里。",
      "tag": "编程基础"
    },
    {
      "id": "package",
      "word": "package",
      "meaning": "软件包；依赖包",
      "hint": "可安装到项目中使用的一组代码或工具",
      "collocation": "install a package",
      "sentence": "Install the package before you run the test suite.",
      "translation": "运行整套测试前先安装这个软件包。",
      "tag": "编程基础"
    },
    {
      "id": "framework",
      "word": "framework",
      "meaning": "框架",
      "hint": "提供常用结构和工具、帮助搭建应用的基础软件",
      "collocation": "web framework",
      "sentence": "The framework handles routing and page rendering.",
      "translation": "这个框架负责路由和页面渲染。",
      "tag": "编程基础"
    },
    {
      "id": "exception",
      "word": "exception",
      "meaning": "异常；运行时错误",
      "hint": "程序运行中出现、需要处理的特殊情况",
      "collocation": "catch an exception",
      "sentence": "Catch the exception and show a useful error message.",
      "translation": "捕获这个异常，并显示有帮助的错误信息。",
      "tag": "编程基础"
    },
    {
      "id": "request",
      "word": "request",
      "meaning": "请求；请求数据",
      "hint": "客户端向服务器提出的一次数据或操作要求",
      "collocation": "send a request",
      "sentence": "The browser sends a request when you open the page.",
      "translation": "打开页面时，浏览器会发送一个请求。",
      "tag": "Web 与 API"
    },
    {
      "id": "server",
      "word": "server",
      "meaning": "服务器；服务端程序",
      "hint": "接收请求并返回网页或数据的电脑或程序",
      "collocation": "web server",
      "sentence": "The server returns the page after it checks the request.",
      "translation": "服务器检查请求后返回页面。",
      "tag": "Web 与 API"
    },
    {
      "id": "client",
      "word": "client",
      "meaning": "客户端；客户端程序",
      "hint": "向服务器请求数据并呈现结果的应用或设备",
      "collocation": "client application",
      "sentence": "The client sends the user's search term to the API.",
      "translation": "客户端把用户的搜索词发送到 API。",
      "tag": "Web 与 API"
    },
    {
      "id": "endpoint",
      "word": "endpoint",
      "meaning": "接口地址；端点",
      "hint": "API 接收某类请求的具体 URL 路径",
      "collocation": "API endpoint",
      "sentence": "This endpoint returns the user's saved projects.",
      "translation": "这个接口会返回用户保存的项目。",
      "tag": "Web 与 API"
    },
    {
      "id": "payload",
      "word": "payload",
      "meaning": "请求或响应的数据内容",
      "hint": "网络请求中真正要发送或接收的数据部分",
      "collocation": "request payload",
      "sentence": "The payload includes the title and the file content.",
      "translation": "请求数据中包含标题和文件内容。",
      "tag": "Web 与 API"
    },
    {
      "id": "header",
      "word": "header",
      "meaning": "请求头；标头",
      "hint": "随请求发送、描述格式或身份等信息的字段",
      "collocation": "HTTP header",
      "sentence": "Add the authorization token to the request header.",
      "translation": "把授权令牌放进请求头。",
      "tag": "Web 与 API"
    },
    {
      "id": "status-code",
      "word": "status code",
      "meaning": "状态码",
      "hint": "服务器用来说明请求处理结果的数字",
      "collocation": "HTTP status code",
      "sentence": "A 404 status code means the requested page was not found.",
      "translation": "404 状态码表示找不到请求的页面。",
      "tag": "Web 与 API"
    },
    {
      "id": "parse",
      "word": "parse",
      "meaning": "解析；拆解数据",
      "hint": "读取一段文本或数据，并按规则提取其结构",
      "collocation": "parse JSON",
      "sentence": "Parse the JSON response before you display the results.",
      "translation": "显示结果前先解析 JSON 响应。",
      "tag": "Web 与 API"
    },
    {
      "id": "serialize",
      "word": "serialize",
      "meaning": "序列化；转换成可传输格式",
      "hint": "把对象或数据转换成便于保存和传送的格式",
      "collocation": "serialize an object",
      "sentence": "Serialize the object before sending it to the server.",
      "translation": "把对象转换成可传输格式后再发给服务器。",
      "tag": "Web 与 API"
    },
    {
      "id": "database",
      "word": "database",
      "meaning": "数据库",
      "hint": "按一定结构长期保存和查询数据的系统",
      "collocation": "database record",
      "sentence": "The database stores the user's learning history.",
      "translation": "数据库保存用户的学习记录。",
      "tag": "Web 与 API"
    },
    {
      "id": "query",
      "word": "query",
      "meaning": "查询；查询语句",
      "hint": "从数据库或服务中查找特定信息的请求",
      "collocation": "database query",
      "sentence": "This query returns only active accounts.",
      "translation": "这条查询只会返回启用中的账户。",
      "tag": "Web 与 API"
    },
    {
      "id": "schema",
      "word": "schema",
      "meaning": "结构定义；模式",
      "hint": "描述数据库字段或数据格式的规则",
      "collocation": "database schema",
      "sentence": "Update the schema when you add a new field.",
      "translation": "增加新字段时要更新结构定义。",
      "tag": "Web 与 API"
    },
    {
      "id": "row",
      "word": "row",
      "meaning": "行；一条记录",
      "hint": "表格或数据库中横向的一组数据",
      "collocation": "database row",
      "sentence": "Each row represents one user account.",
      "translation": "每一行代表一个用户账户。",
      "tag": "Web 与 API"
    },
    {
      "id": "column",
      "word": "column",
      "meaning": "列；字段",
      "hint": "表格中纵向排列的一类数据",
      "collocation": "table column",
      "sentence": "Add a column for the last login date.",
      "translation": "增加一列来记录上次登录日期。",
      "tag": "Web 与 API"
    },
    {
      "id": "index",
      "word": "index",
      "meaning": "索引；索引目录",
      "hint": "帮助快速定位文件或数据库记录的数据结构",
      "collocation": "database index",
      "sentence": "An index can speed up searches on this column.",
      "translation": "索引可以加快对这一列的搜索。",
      "tag": "Web 与 API"
    },
    {
      "id": "cache",
      "word": "cache",
      "meaning": "缓存；临时存储",
      "hint": "暂存常用结果，让后续访问更快",
      "collocation": "clear the cache",
      "sentence": "Clear the browser cache if the old page still appears.",
      "translation": "如果仍然显示旧页面，就清理浏览器缓存。",
      "tag": "Web 与 API"
    },
    {
      "id": "cookie",
      "word": "cookie",
      "meaning": "浏览器 Cookie；小型数据记录",
      "hint": "网站保存在浏览器里的少量数据，常用于记住状态",
      "collocation": "browser cookie",
      "sentence": "The cookie keeps the user signed in between visits.",
      "translation": "这个 Cookie 会让用户在两次访问之间保持登录状态。",
      "tag": "Web 与 API"
    },
    {
      "id": "session",
      "word": "session",
      "meaning": "会话；一次登录状态",
      "hint": "用户访问网站期间的一段连续交互状态",
      "collocation": "user session",
      "sentence": "The session expires after thirty minutes of inactivity.",
      "translation": "连续 30 分钟没有操作后，会话就会过期。",
      "tag": "Web 与 API"
    },
    {
      "id": "route",
      "word": "route",
      "meaning": "路由；页面路径",
      "hint": "决定某个网址显示哪一页内容的规则",
      "collocation": "page route",
      "sentence": "This route opens the settings page.",
      "translation": "这个路由会打开设置页面。",
      "tag": "Web 与 API"
    },
    {
      "id": "component",
      "word": "component",
      "meaning": "组件；可复用界面单元",
      "hint": "页面中可以单独维护和重复使用的一块界面",
      "collocation": "reusable component",
      "sentence": "The button is a shared component used on three pages.",
      "translation": "这个按钮组件在三个页面中共用。",
      "tag": "Web 与 API"
    },
    {
      "id": "state",
      "word": "state",
      "meaning": "状态；当前数据",
      "hint": "应用此刻保存的值，会影响界面如何显示",
      "collocation": "application state",
      "sentence": "The page updates when the state changes.",
      "translation": "状态改变时，页面会跟着更新。",
      "tag": "Web 与 API"
    },
    {
      "id": "authentication",
      "word": "authentication",
      "meaning": "身份验证；确认用户是谁",
      "hint": "登录时检查用户名、密码或其他凭据",
      "collocation": "user authentication",
      "sentence": "Authentication confirms who is trying to sign in.",
      "translation": "身份验证用于确认正在登录的人是谁。",
      "tag": "安全与协作"
    },
    {
      "id": "authorization",
      "word": "authorization",
      "meaning": "授权；确认用户可以做什么",
      "hint": "身份确认后，检查用户是否有权限访问资源",
      "collocation": "access authorization",
      "sentence": "Authorization decides whether the user can edit this file.",
      "translation": "授权检查用户是否可以编辑这个文件。",
      "tag": "安全与协作"
    },
    {
      "id": "diff",
      "word": "diff",
      "meaning": "差异；改动对比",
      "hint": "比较两个文件或版本后看到的变化",
      "collocation": "review a diff",
      "sentence": "Review the diff before you merge the branch.",
      "translation": "合并分支前先检查改动对比。",
      "tag": "安全与协作"
    },
    {
      "id": "stage",
      "word": "stage",
      "meaning": "暂存；准备提交改动",
      "hint": "在 Git 中选出要包含进下一次提交的文件改动",
      "collocation": "stage the changes",
      "sentence": "Stage only the files that belong to this fix.",
      "translation": "只把属于这次修复的文件加入暂存区。",
      "tag": "Git 与命令行"
    },
    {
      "id": "conflict",
      "word": "conflict",
      "meaning": "冲突；版本冲突",
      "hint": "多个改动同时影响同一处内容，需要人工处理",
      "collocation": "resolve a conflict",
      "sentence": "Resolve the conflict before you continue the merge.",
      "translation": "继续合并之前先解决冲突。",
      "tag": "Git 与命令行"
    },
    {
      "id": "pull-request",
      "word": "pull request",
      "meaning": "合并请求；代码审查申请",
      "hint": "请团队成员检查并合并一组代码改动的请求",
      "collocation": "open a pull request",
      "sentence": "I opened a pull request so the team can review the change.",
      "translation": "我提交了一个合并请求，方便团队检查这项改动。",
      "tag": "Git 与命令行"
    },
    {
      "id": "revert",
      "word": "revert",
      "meaning": "撤销；恢复先前版本",
      "hint": "用新的操作反向取消一项已提交的改动",
      "collocation": "revert a commit",
      "sentence": "Revert the commit if the update breaks the sign-in page.",
      "translation": "如果更新弄坏了登录页，就撤销这次提交。",
      "tag": "Git 与命令行"
    },
    {
      "id": "clone",
      "word": "clone",
      "meaning": "克隆；复制远程仓库",
      "hint": "把远程 Git 仓库及其版本记录复制到本地",
      "collocation": "clone a repository",
      "sentence": "Clone the repository before you start working on it.",
      "translation": "开始处理之前，先把仓库克隆到本地。",
      "tag": "Git 与命令行"
    },
    {
      "id": "shell",
      "word": "shell",
      "meaning": "命令解释器；Shell 环境",
      "hint": "读取并执行终端中输入的命令的程序",
      "collocation": "shell command",
      "sentence": "Run the shell command from the project folder.",
      "translation": "在项目文件夹中运行这条 Shell 命令。",
      "tag": "Git 与命令行"
    },
    {
      "id": "flag",
      "word": "flag",
      "meaning": "命令行选项；标记",
      "hint": "跟在命令后面、用来调整其行为的参数",
      "collocation": "command-line flag",
      "sentence": "Add the verbose flag to see more details in the output.",
      "translation": "加上详细输出选项，就能看到更多信息。",
      "tag": "Git 与命令行"
    },
    {
      "id": "environment-variable",
      "word": "environment variable",
      "meaning": "环境变量",
      "hint": "由操作系统或运行环境提供的设置值",
      "collocation": "set an environment variable",
      "sentence": "Store the API key in an environment variable, not in the source code.",
      "translation": "把 API 密钥放在环境变量里，不要写进源代码。",
      "tag": "Git 与命令行"
    },
    {
      "id": "port",
      "word": "port",
      "meaning": "端口；网络服务入口",
      "hint": "电脑上供网络程序监听连接的编号",
      "collocation": "port number",
      "sentence": "The development server is running on port three thousand.",
      "translation": "开发服务器正在 3000 端口运行。",
      "tag": "Git 与命令行"
    }
  ].map(w => ({ ...w, audioExt: 'wav' }));
  vocabulary.push(...supplementalVocabulary);

  const lessons = [
    { sentence:'I asked the AI to explain the code step by step.', translation:'我让 AI 一步一步解释这段代码。', note:'工作里可以直接用这句话，让解释变得更清楚。', focus:['step by step','explain the code'] },
    { sentence:'The update fixed the bug without changing the design.', translation:'这次更新修复了错误，没有改动设计。', note:'描述一次改动的结果：修了什么，哪些地方没变。', focus:['fixed the bug','without changing'] },
    { sentence:'Can you show me where this function is used?', translation:'你能告诉我这个函数在哪里被使用吗？', note:'在代码评审或读项目时，礼貌地追问一个函数的用途。', focus:['where','is used'] },
    { sentence:'Let’s test one small change before we deploy.', translation:'我们先测试一个小改动，再部署。', note:'先做小范围验证，再发布到线上。', focus:['one small change','before we deploy'] },
    { sentence:'I saved the prompt so I can use it again.', translation:'我把这段提示词存了下来，这样之后还能再用。', note:'prompt 是 AI 工作流里很常见的“提示词 / 指令”。', focus:['saved the prompt','use it again'] },
    { sentence:'The error message points to a missing file.', translation:'这条错误信息指向一个缺失的文件。', note:'points to 表示“指向、表明”，常见于排查问题。', focus:['error message','points to'] },
    { sentence:'I’ll review the changes and send you a quick update.', translation:'我会检查这些改动，然后给你一个简短更新。', note:'适合在协作时说明接下来要做的事。', focus:['review the changes','quick update'] }
  ];

  const supplementalLessons =   [
    {
      "sentence": "The app stores my progress in this browser.",
      "translation": "这个应用把我的进度保存在当前浏览器里。",
      "note": "在说明数据保存位置时可以这样说。",
      "focus": [
        "stores my progress"
      ]
    },
    {
      "sentence": "Could you add a search box to this page?",
      "translation": "你能在这个页面加一个搜索框吗？",
      "note": "提出小型界面需求时，could you 听起来更客气。",
      "focus": [
        "add a search box"
      ]
    },
    {
      "sentence": "The audio file is missing from the folder.",
      "translation": "文件夹里缺少这段音频文件。",
      "note": "missing from 用来说明文件不在预期位置。",
      "focus": [
        "is missing from"
      ]
    },
    {
      "sentence": "The page loads, but the button does not respond.",
      "translation": "页面能打开，但按钮没有反应。",
      "note": "用 but 对比已经正常和仍有问题的部分。",
      "focus": [
        "loads",
        "does not respond"
      ]
    },
    {
      "sentence": "Check the console for the full error message.",
      "translation": "去控制台查看完整的报错信息。",
      "note": "console 通常指浏览器开发者工具里的控制台。",
      "focus": [
        "Check the console"
      ]
    },
    {
      "sentence": "I changed the layout to make the text easier to read.",
      "translation": "我调整了布局，让文字更容易阅读。",
      "note": "to make 说明做这项改动的目的。",
      "focus": [
        "changed the layout",
        "easier to read"
      ]
    },
    {
      "sentence": "The API returned a 404 status code.",
      "translation": "API 返回了 404 状态码。",
      "note": "开发中常直接说数字和 status code。",
      "focus": [
        "returned",
        "status code"
      ]
    },
    {
      "sentence": "Install the missing package before running the app.",
      "translation": "运行应用前，先安装缺少的软件包。",
      "note": "before 后面可接动名词，表示先后顺序。",
      "focus": [
        "missing package",
        "before"
      ]
    },
    {
      "sentence": "Save your changes, then refresh the page.",
      "translation": "保存改动，然后刷新页面。",
      "note": "两步操作按顺序说明，短而清楚。",
      "focus": [
        "Save your changes",
        "refresh the page"
      ]
    },
    {
      "sentence": "The server is running on port three thousand.",
      "translation": "服务器正在 3000 端口运行。",
      "note": "running on port 是描述本地开发服务的常见说法。",
      "focus": [
        "running on port"
      ]
    },
    {
      "sentence": "This route opens the profile page.",
      "translation": "这个路由会打开个人资料页。",
      "note": "route 在网页开发中指向具体页面的路径规则。",
      "focus": [
        "route",
        "opens"
      ]
    },
    {
      "sentence": "The new component displays the search results.",
      "translation": "新组件会显示搜索结果。",
      "note": "用 displays 说明组件在界面上负责呈现什么。",
      "focus": [
        "component",
        "displays"
      ]
    },
    {
      "sentence": "I fixed the bug without changing the other features.",
      "translation": "我修好了这个错误，没有改动其他功能。",
      "note": "without changing 用来说明改动没有影响别处。",
      "focus": [
        "fixed the bug",
        "without changing"
      ]
    },
    {
      "sentence": "The latest commit includes the audio fix.",
      "translation": "最新一次提交包含了音频修复。",
      "note": "includes 表示这次提交里包含哪些改动。",
      "focus": [
        "latest commit",
        "includes"
      ]
    },
    {
      "sentence": "Create a branch before changing the main code.",
      "translation": "改动主代码之前先创建一个分支。",
      "note": "before changing 表示先创建分支，再改代码。",
      "focus": [
        "Create a branch",
        "before"
      ]
    },
    {
      "sentence": "The test failed because a dependency was missing.",
      "translation": "测试失败了，因为缺少一个依赖包。",
      "note": "because 用来直接说明失败原因。",
      "focus": [
        "test failed",
        "because"
      ]
    },
    {
      "sentence": "Check the page on a smaller screen.",
      "translation": "在小一点的屏幕上检查这个页面。",
      "note": "发布前可以用这句话提醒自己检查手机布局。",
      "focus": [
        "on a smaller screen"
      ]
    },
    {
      "sentence": "The model returned an answer, but the format was wrong.",
      "translation": "模型返回了答案，但格式不对。",
      "note": "先说结果，再用 but 补充问题。",
      "focus": [
        "returned an answer",
        "format was wrong"
      ]
    },
    {
      "sentence": "I shortened the prompt to get a clearer answer.",
      "translation": "我缩短了提示词，让答案更清楚。",
      "note": "to get 说明缩短提示词的目的。",
      "focus": [
        "shortened the prompt",
        "clearer answer"
      ]
    },
    {
      "sentence": "We should check the output before publishing.",
      "translation": "发布前，我们应该先检查输出结果。",
      "note": "should 用来表达建议；before publishing 说明检查时机。",
      "focus": [
        "check the output",
        "before publishing"
      ]
    },
    {
      "sentence": "The request timed out, so I tried again.",
      "translation": "请求超时了，所以我又试了一次。",
      "note": "timed out 是请求等待过久后常见的提示。",
      "focus": [
        "timed out",
        "tried again"
      ]
    }
  ].map(l => ({ ...l, audioExt: 'wav' }));
  lessons.push(...supplementalLessons);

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
    if(word)return `audio/generated/split/words/${word.id}.${word.audioExt||'mp3'}`;
    const curiosity=curiosityWords.find(x=>x.word===value);
    if(curiosity)return `audio/generated/split/curiosity/${curiosity.word}.mp3`;
    const lessonIndex=lessons.findIndex(x=>x.sentence===value);
    if(lessonIndex>=0)return `audio/generated/split/sentences/lesson-${lessonIndex+1}.${lessons[lessonIndex].audioExt||'mp3'}`;
    const example=vocabulary.find(x=>x.sentence===value);
    if(example)return `audio/generated/split/sentences/${example.id}.${example.audioExt||'mp3'}`;
    return '';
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
      state.batchIds=[...new Set(ordered)].filter(id=>!state.introduced.includes(id)).slice(0,5);
      state.batchDate=today; state.vocabMode=state.batchIds.length?'new':'review'; state.vocabReveal=false;
      persist();
    }else{
      const existing=state.batchIds.filter(id=>vocabulary.some(w=>w.id===id));
      const extended=[...new Set([...existing,...vocabulary.map(w=>w.id).filter(id=>!state.introduced.includes(id))])].slice(0,5);
      if(extended.join('|')!==state.batchIds.join('|')){state.batchIds=extended;persist();}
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
    const recall=state.reviewed.includes(today);
    const newCount=ensureBatch().filter(w=>!state.introduced.includes(w.id)).length;
    return `<section class="page-enter today-page">
      <header class="today-heading"><div><div class="eyebrow">今日练习</div><h1>跟读今天这一句</h1><p>先听英文，试着回想意思，再跟读三遍。</p></div><div class="today-date"><b>${esc(dateText)}</b><span>${streak()?`已连续开口 ${streak()} 天`:'今天开始练习'}</span></div></header>
      <div class="today-layout">
        <article class="card lesson-card">
          <div class="lesson-top"><span class="lesson-label">今日工作英语</span><span class="lesson-number">${done?'今天已完成':`第 ${Math.min(n+1,3)} / 3 轮`}</span></div>
          <p class="phrase" id="today-phrase">${highlight(l.sentence,l.focus)}</p>
          <p class="translation ${recall?'':'translation-hidden'}" id="today-translation" aria-live="polite">${recall?esc(l.translation):'听完后先想想意思，再查看中文。'}</p>
          ${recall?`<div class="sentence-meaning">${esc(l.note)}</div>`:''}
          <div class="audio-actions"><button class="btn" id="listen"><span class="play-icon">▶</span> 听一遍</button><button class="btn secondary" id="listen-slow"><span>↘</span> 慢速</button><button class="btn ghost small" id="listen-again">重听</button></div>
          <div class="practice-footer"><span>${done?'三轮跟读已记下。':'跟读三遍后，今天的句子就完成了。'}</span><div id="round-indicator">${roundMarkup()}</div></div>
          <div class="lesson-controls"><button class="btn secondary" id="understood" ${recall?'disabled':''}>${recall?'已查看中文':'查看中文意思'}</button><button class="btn ${done?'complete':''}" id="mark-round">${done?'✓ 今日完成':`我跟读了 · ${Math.min(n+1,3)}/3`}</button></div>
        </article>
        <aside class="today-aside">
          <article class="card today-plan"><div class="aside-heading"><h2>今天还可以做</h2><span>01 / 02</span></div>
            <button class="plan-link" data-goto="words"><span class="plan-number">01</span><span class="plan-copy"><b>${newCount?`学 ${newCount} 个新词`:'今日新词已学完'}</b><small>${newCount?'AI、编程和电脑工作里常见':'可以复习已学词，或搜索词汇库'}</small></span><span class="plan-arrow">›</span></button>
            <button class="plan-link" data-goto="review" data-start-review="1"><span class="plan-number">02</span><span class="plan-copy"><b>${reviewCount()?`复习 ${reviewCount()} 个词`:'查看复习安排'}</b><small>${reviewCount()?'到期的词会优先出现':'学过的词按间隔回来'}</small></span><span class="plan-arrow">›</span></button>
          </article>
          <article class="card today-stats"><div><small>已学词汇</small><b>${state.introduced.length} <span>/ ${vocabulary.length}</span></b></div><div><small>待复习</small><b>${reviewCount()}</b></div><div><small>连续开口</small><b>${streak()} <span>天</span></b></div></article>
        </aside>
      </div>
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
    if(!item) return `<div class="vocab-done"><div class="vocab-done-mark">✓</div><h2>${mode==='new'?'今天的新词学完了。':'今天到期的词复习完了。'}</h2><p>${mode==='new'?'先回想词义，再看例句；学过的词会按复习日期再次出现。':'已加入复习的词会按计划再次出现。'}</p><button class="btn secondary small" data-vocab-mode="${mode==='new'?'review':'new'}">${mode==='new'&&reviewCount()?`去复习 ${reviewCount()} 个到期词`:'看看词汇库'}</button></div>`;
    const isRevealed=!!state.vocabReveal;
    const isWork=mode==='new'||String(item.id||'').startsWith('work:');
    const real=mode==='new'?item:wordById(item.id);
    const realId=mode==='new'?`work:${real.id}`:item.id;
    const hint=real.hint||'先试着回想它的中文意思，以及你会在什么工作场景里用到。';
    const studyText=real.audioExt==='wav'?real.word:(real.sentence||real.example||real.word);
    const studyLabel=real.audioExt==='wav'?'听这个词':'听例句';
    const tag=mode==='new'?`今日新词 ${index+1} / ${total}`:`到期复习 ${index+1} / ${total}`;
    return `<article class="card vocab-study-card ${isRevealed?'is-revealed':''}"><div class="vocab-card-head"><span class="vocab-chip">${tag}</span><span class="vocab-category">${esc(real.tag||'工作英语')}</span></div><div class="vocab-recall"><div class="vocab-term">${esc(real.word)}</div><div class="vocab-ipa">${esc(real.ipa||'')}</div><p class="vocab-hint"><b>先别急着翻译：</b>${esc(hint)}</p><div class="vocab-prompt-line">想一想：你会在哪种场景里遇到这个词？</div><button class="btn ghost small" data-speak-study="${esc(studyText)}">▶ ${studyLabel}</button></div>${isRevealed?`<div class="vocab-answer"><div class="vocab-meaning">${esc(real.meaning)}</div>${real.collocation?`<div class="vocab-collocation"><small>常一起出现</small><b>${esc(real.collocation)}</b></div>`:''}<div class="vocab-example"><div class="vocab-example-en">${esc(real.sentence||real.example||'')}</div><div class="vocab-example-zh">${esc(real.translation||real.variant||'')}</div></div><div class="vocab-rate-label">刚才你想起来了吗？如实选，系统会安排下次复习。</div><div class="vocab-ratings"><button class="rate-again" data-rate="again"><b>没想起</b><small>明天再见</small></button><button class="rate-hard" data-rate="hard"><b>有点印象</b><small>稍后再复习</small></button><button class="rate-good" data-rate="good"><b>想得起来</b><small>拉长间隔</small></button></div></div>`:`<div class="vocab-reveal-row"><button class="btn" id="reveal-vocab">我想好了，看看答案</button></div>`}</article>`;
  }
  function renderWords(){
    const batch=ensureBatch();
    const newItems=batch.filter(w=>!state.introduced.includes(w.id));
    let mode=state.vocabMode==='review'?'review':'new';
    let due=dueCards();
    let item=mode==='review'?due[0]:newItems[0];
    if(mode==='review'&&!due.length&&newItems.length){mode='new';state.vocabMode='new';item=newItems[0];}
    const index=mode==='new'?Math.max(0,newItems.findIndex(w=>w.id===item?.id)):0;
    const total=mode==='new'?newItems.length:due.length;
    const seen=state.introduced.length;
    const q=(state.search||'').trim().toLowerCase();
    const filtered=vocabulary.filter(w=>!q||[w.word,w.meaning,w.collocation,w.tag,w.sentence].join(' ').toLowerCase().includes(q));
    const content=mode==='new'?studyCardMarkup(item,'new',index,total):studyCardMarkup(item,'review',index,due.length);
    return `<section class="page-enter vocab-page"><div class="page-heading"><div><div class="eyebrow">今日词汇</div><h1>AI、编程和电脑常用词</h1><p>每天学 5 个。先试着回想词义，再看搭配和例句；记不牢的词会加入复习。</p></div><span class="count-pill">${seen} / ${vocabulary.length} 个已学</span></div>
      <div class="vocab-stats"><div><small>今日新词</small><b>5 个</b><span>先看词和提示</span></div><div><small>待复习</small><b>${reviewCount()} 个</b><span>按记忆安排</span></div><div><small>词汇路线</small><b>${vocabulary.length} 个</b><span>AI · 编程 · 协作</span></div></div>
      <div class="vocab-switch"><div><span class="vocab-chip">${mode==='new'?'今日学习':'间隔复习'}</span><strong>${mode==='new'?'先看词和提示，再试着回想词义':'复习已到期的词'}</strong></div><div class="vocab-switch-actions"><button class="btn ${mode==='review'?'':'secondary'} small" data-vocab-mode="review" ${reviewCount()?'':'disabled'}>复习 ${reviewCount()}</button><button class="btn ${mode==='new'?'':'secondary'} small" data-vocab-mode="new" ${newItems.length?'':'disabled'}>今日新词 ${newItems.length?`${index+1}/${newItems.length}`:'已完成'}</button></div></div>
      ${content}
      <div class="vocab-method-note"><b>学习步骤：</b>先看英文和提示，试着回想词义；揭晓后读一遍搭配和例句。选择记忆情况后，系统会安排下次复习。</div>
      <section class="vocab-library"><div class="library-title"><div><div class="eyebrow">YOUR WORKING VOCABULARY</div><h2>工作词汇库</h2><p>每个词都配有常见搭配和工作场景例句。</p></div><span class="count-pill">${filtered.length} 个</span></div><div class="library-toolbar"><div class="search-box"><input id="word-search" placeholder="搜英文、中文或搭配…" value="${esc(state.search||'')}" aria-label="搜索工作英语词汇" /></div></div><div class="word-grid" id="word-grid">${filtered.length?filtered.map(w=>wordCard(w,true)).join(''):'<div class="card empty-state" style="grid-column:1/-1"><strong>没有找到这个词</strong>换个英文、中文或搭配试试。</div>'}</div>
        <details class="curiosity-bank"><summary>你提供的 9 个趣味拼字词（独立保留，不混入工作词汇学习）</summary><div class="word-grid curiosity-grid">${curiosityWords.map(w=>wordCard(w,false)).join('')}</div></details>
      </section></section>`;
  }
  function renderReview(){
    const due=dueCards();
    const upcoming=(state.review||[]).filter(x=>!x.mastered).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,12);
    return `<section class="page-enter"><div class="page-heading"><div><div class="eyebrow">到期复习</div><h1>复习已学过的词</h1><p>系统会根据你的自评安排下次复习；到期的词会出现在每日词汇页。</p></div><span class="count-pill">${due.length} 个现在到期</span></div><div class="card review-panel review-overview"><div class="empty-icon">↻</div><h2>${due.length?'先处理今天到期的词':'今天没有到期词。'}</h2><p>${due.length?'进入每日词汇页，先回想词义，再选择记忆程度。':'继续学新词就好。已加入的词会按间隔再出现。'}</p><button class="btn" data-goto="words" data-start-review="${due.length?'1':'0'}">${due.length?`开始复习 ${due.length} 个词`:'去学今日新词'}</button></div><div class="due-list"><h3>学习队列</h3>${upcoming.length?upcoming.map(x=>{const w=wordById(x.id);return `<div class="card due-row"><b>${esc(w.word)}</b><span>${x.due<=today?'今天复习':`${x.due} 复习`} · ${esc(w.meaning||'')}</span></div>`;}).join(''):'<div class="card due-row"><span>还没有词条。去每日词汇页学习一个词，或从词库中加入想学的词。</span></div>'}</div></section>`;
  }
  function renderProgress(){
    const days=Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(13-i));const key=dateKey(d);const active=state.checkins.includes(key);const rounds=state.rounds[key]||0;return {key,label:new Intl.DateTimeFormat('zh-CN',{weekday:'narrow'}).format(d),day:d.getDate(),level:active?(rounds>=3?3:rounds>=1?2:1):0};});
    const done=state.checkins.length;
    return `<section class="page-enter"><div class="page-heading"><div><div class="eyebrow">学习记录</div><h1>你的练习记录</h1><p>显示最近两周的跟读打卡、连续天数和已学词数。</p></div><span class="count-pill">本地练习记录</span></div><div class="progress-grid"><article class="card progress-card"><h3>最近两周</h3><p>颜色越深，代表当天跟读轮次越多。</p><div class="heatmap">${days.map(d=>`<div class="heat-day">${d.label}<div class="heat-cell ${d.level?'level'+d.level:''}" title="${d.key}：${d.level?'练习过':'未记录'}"></div></div>`).join('')}</div><div class="week-labels">${days.map(d=>`<span>${d.day}</span>`).join('')}</div><div style="display:flex;gap:8px;align-items:center;margin-top:17px;font-size:9px;color:#939b9c">少 <i class="heat-cell" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level1" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level2" style="width:11px;height:11px;margin:0"></i><i class="heat-cell level3" style="width:11px;height:11px;margin:0"></i> 多</div></article><article class="card progress-card"><h3>练习统计</h3><p>统计连续天数、打卡次数和已学词数。</p><div class="stat-row"><div class="stat-box"><small>连续天数</small><strong>${streak()}</strong></div><div class="stat-box"><small>练习打卡</small><strong>${done}</strong></div><div class="stat-box"><small>已学工作词</small><strong>${state.introduced.length}</strong></div></div><div class="milestone"><div class="milestone-icon">✳</div><div><strong>连续打卡 ${streak()} 天。</strong><small>${state.reviewed.includes(today)?'已标记看懂今天的句子':'先听今天的句子，再跟读。'}</small></div></div><button class="btn secondary small" style="margin-top:15px" data-goto="words">去学今日词汇 ↗</button></article></div><div class="card progress-card" style="margin-bottom:30px"><h3>最近的练习记录</h3><p>列出最近完成三轮跟读的日期和次数。</p>${state.checkins.slice().reverse().slice(0,5).map(date=>`<div class="due-row" style="padding-left:0;padding-right:0;border-bottom:1px dashed var(--line)"><span>${date===today?'今天':date}</span><span>${state.rounds[date]||0} 次跟读</span></div>`).join('')||'<div class="empty-state" style="padding:18px">完成三轮跟读后，这里会显示日期和次数。</div>'}</div></section>`;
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
      $('#understood')?.addEventListener('click',()=>{if(!state.reviewed.includes(today))state.reviewed.push(today);persist();render();toast('已标记为看懂今天的句子。');});
      $('#mark-round')?.addEventListener('click',()=>{if(completed()){toast('今天的三轮跟读已记录。');return;}state.rounds[today]=Math.min((state.rounds[today]||0)+1,3);if(completed()&&!state.checkins.includes(today))state.checkins.push(today);persist();render();if(completed())toast('今天的三轮跟读已完成。');});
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
  $$('.nav-link').forEach(b=>b.addEventListener('click',()=>{const nav=$('.main-nav'),menu=$('#mobile-menu');nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','打开导航');setView(b.dataset.view);}));
  $('#mobile-menu')?.addEventListener('click',()=>{const menu=$('#mobile-menu'),nav=$('.main-nav');if(!menu||!nav)return;const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');});
  $('#about-method')?.addEventListener('click',()=>$('#method-dialog').showModal());
  $('#close-method')?.addEventListener('click',()=>$('#method-dialog').close());
  $('#method-dialog')?.addEventListener('click',e=>{if(e.target.id==='method-dialog')$('#method-dialog').close();});
  render();
})();
