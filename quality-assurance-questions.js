// Generated from the 80-question core bank plus 20 reinforcement questions.
window.QUALITY_ASSURANCE_QUESTION_BANK = [
  {
    "id": "QA-X01",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "白盒测试的别名是（　）。\nA. 数据驱动测试\nB. 结构测试或逻辑驱动测试\nC. 场景测试\nD. 验收测试",
    "answer": "B",
    "explanation": "白盒从代码/结构出发，又称结构测试、逻辑驱动测试；黑盒才常被称为功能测试/数据驱动测试。",
    "url": "",
    "knowledgeTitle": "白盒测试别名",
    "knowledge": "白盒从代码/结构出发，又称结构测试、逻辑驱动测试；黑盒才常被称为功能测试/数据驱动测试。",
    "formula": ""
  },
  {
    "id": "QA-X02",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "采用等价类划分设计无效类用例时，正确做法是（　）。\nA. 把多个无效输入放进同一条用例\nB. 只测有效类，不测无效类\nC. 每个无效类单独一条用例，其他输入保持有效\nD. 无效类只在单元测试中测",
    "answer": "C",
    "explanation": "一条用例同时放多个无效输入时，系统可能只报第一个错误，后面的无效分支就无法观察；因此每个无效类单独设计。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "一条用例同时放多个无效输入时，系统可能只报第一个错误，后面的无效分支就无法观察；因此每个无效类单独设计。",
    "formula": ""
  },
  {
    "id": "QA-X03",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "关于决策表，正确的是（　）。\nA. 条件桩位于表格右下角\nB. 贯穿条件项和动作项的一列称为一条规则\nC. n 个二值条件只能产生 n 条规则\nD. 只要条件项相同，动作不同也可以合并",
    "answer": "B",
    "explanation": "决策表由条件桩、动作桩、条件项、动作项组成；一列就是一条规则。n 个二值条件初始有 2ⁿ 条规则；合并要求动作相同。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "决策表由条件桩、动作桩、条件项、动作项组成；一列就是一条规则。n 个二值条件初始有 2ⁿ 条规则；合并要求动作相同。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-X04",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "同一投入金额在不同剩余零钱状态下得到不同结果，最适合补充（　）。\nA. 仅等价类划分\nB. 仅语句覆盖\nC. 状态转换或状态序列测试\nD. 仅文档评审",
    "answer": "C",
    "explanation": "输出不仅取决于当前输入，还取决于历史状态（剩余零钱数量），这是状态转换测试的典型场景。",
    "url": "",
    "knowledgeTitle": "基于状态的测试",
    "knowledge": "输出不仅取决于当前输入，还取决于历史状态（剩余零钱数量），这是状态转换测试的典型场景。",
    "formula": ""
  },
  {
    "id": "QA-X05",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.3",
    "question": "探索性测试的主要特征是（　）。\nA. 完全不记录\nB. 只执行预先写好的脚本\nC. 学习、设计、执行和评估同步进行，并随结果调整\nD. 自动生成全部用例",
    "answer": "C",
    "explanation": "探索性测试边学边测、动态调整，但仍应有测试章程、时间盒和记录；它不等于随意点击。",
    "url": "",
    "knowledgeTitle": "探索性测试",
    "knowledge": "探索性测试边学边测、动态调整，但仍应有测试章程、时间盒和记录；它不等于随意点击。",
    "formula": ""
  },
  {
    "id": "QA-X06",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "关于覆盖率，正确的是（　）。\nA. 语句覆盖一定保证每个判定都取 T/F\nB. 条件覆盖一定保证判定覆盖\nC. 条件组合覆盖一定覆盖所有可行路径\nD. 对结构化程序，100% 判定覆盖通常能保证 100% 语句覆盖",
    "answer": "D",
    "explanation": "判定覆盖要求每个判定的 T/F 分支都走，通常也执行了各分支中的语句；反之不成立。条件、条件组合都不自动等于判定/路径覆盖。",
    "url": "",
    "knowledgeTitle": "白盒逻辑覆盖比较",
    "knowledge": "判定覆盖要求每个判定的 T/F 分支都走，通常也执行了各分支中的语句；反之不成立。条件、条件组合都不自动等于判定/路径覆盖。",
    "formula": ""
  },
  {
    "id": "QA-X07",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "某连通控制流图有 5 个节点、6 条边，其圈复杂度 V(G) 为（　）。\nA. 2\nB. 3\nC. 4\nD. 5",
    "answer": "B",
    "explanation": "V(G)=E−N+2=6−5+2=3；也可用“判定数+1”或区域数理解。",
    "url": "",
    "knowledgeTitle": "McCabe 圈复杂度",
    "knowledge": "V(G)=E−N+2=6−5+2=3；也可用“判定数+1”或区域数理解。",
    "formula": "V(G)=E−N+2=P+1=区域数"
  },
  {
    "id": "QA-X08",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "用例/场景法的最小覆盖要求是（　）。\nA. 只测基本流\nB. 每个基本流一条，每个备选/异常流一条\nC. 只测异常流\nD. 每个输入等价类一条",
    "answer": "B",
    "explanation": "基本流（成功路径）至少一条，每个备选流（包括异常、失败、取消等）至少一条；实际还要考虑场景组合。",
    "url": "",
    "knowledgeTitle": "状态测试与场景测试综合",
    "knowledge": "基本流（成功路径）至少一条，每个备选流（包括异常、失败、取消等）至少一条；实际还要考虑场景组合。",
    "formula": "当前状态 + 事件 → 输出 + 下一状态"
  },
  {
    "id": "QA-X09",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.1",
    "question": "开发与测试并行、由两个 V 组成的测试模型是（　）。\nA. V 模型\nB. W 模型\nC. H 模型\nD. X 模型",
    "answer": "B",
    "explanation": "W 模型由开发 V 和测试 V 组成，测试与开发并行；但仍是串行、依赖文档。",
    "url": "",
    "knowledgeTitle": "V/W/H/X 测试模型",
    "knowledge": "W 模型由开发 V 和测试 V 组成，测试与开发并行；但仍是串行、依赖文档。",
    "formula": "V=串行；W=双 V 并行；H=独立并发/就绪点；X=迭代探索；前置=测试前移"
  },
  {
    "id": "QA-X10",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "自顶向下集成主要使用（　）模拟尚未完成的下层模块。\nA. 驱动模块\nB. 桩模块\nC. 测试报告\nD. 回归套件",
    "answer": "B",
    "explanation": "自顶向下时下层还没集成，用桩顶替；自底向上时上层没就绪，用驱动调用被测簇。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "自顶向下时下层还没集成，用桩顶替；自底向上时上层没就绪，用驱动调用被测簇。",
    "formula": "自顶向下用桩；自底向上用驱动"
  },
  {
    "id": "QA-X11",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "持续增加压力，直到系统被压垮；重点在压力大小的测试是（　）。\nA. 负载测试\nB. 压力测试\nC. 常规性能测试\nD. 确认测试",
    "answer": "B",
    "explanation": "压力强调“压多大、何时垮”；负载强调在极限附近持续运行、找处理极限；可靠性强调一段时间内的稳定。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "压力强调“压多大、何时垮”；负载强调在极限附近持续运行、找处理极限；可靠性强调一段时间内的稳定。",
    "formula": ""
  },
  {
    "id": "QA-X12",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "修复缺陷后，在最新版本上重跑之前因该缺陷失败的用例，属于（　）。\nA. 确认测试\nB. 回归测试\nC. 验收测试\nD. 静态分析",
    "answer": "A",
    "explanation": "确认测试验证缺陷是否修好；回归测试检查修改是否给其他未修改部分带来副作用。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "确认测试验证缺陷是否修好；回归测试检查修改是否给其他未修改部分带来副作用。",
    "formula": ""
  },
  {
    "id": "QA-X13",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "在用户真实环境中由最终用户执行的测试通常是（　）。\nA. Alpha 测试\nB. Beta 测试\nC. 组件测试\nD. 静态分析",
    "answer": "B",
    "explanation": "Alpha 在开发方或受控场地进行；Beta 由用户在本地真实环境执行，可以在 Alpha 之后，也可以没有 Alpha。",
    "url": "",
    "knowledgeTitle": "Alpha 测试与 Beta 测试",
    "knowledge": "Alpha 在开发方或受控场地进行；Beta 由用户在本地真实环境执行，可以在 Alpha 之后，也可以没有 Alpha。",
    "formula": ""
  },
  {
    "id": "QA-X14",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "用于改进现有流程的典型六西格玛模式是（　）。\nA. DFSS\nB. DMAIC\nC. PDCA 的前两步\nD. CMMI",
    "answer": "B",
    "explanation": "DMAIC 针对现有流程的界定、测量、分析、改进、控制；DFSS 用于新产品/新流程设计或旧流程再造。",
    "url": "",
    "knowledgeTitle": "六西格玛 DMAIC",
    "knowledge": "DMAIC 针对现有流程的界定、测量、分析、改进、控制；DFSS 用于新产品/新流程设计或旧流程再造。",
    "formula": "Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "QA-X15",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "DFSS 中把顾客需求转化为产品具体特性的重要方法是（　）。\nA. QFD\nB. UAT\nC. CAPA\nD. WBS",
    "answer": "A",
    "explanation": "QFD（质量功能展开）把顾客需求逐层转化为产品/工程特性，常以质量屋展开。",
    "url": "",
    "knowledgeTitle": "DFSS 与质量功能展开",
    "knowledge": "QFD（质量功能展开）把顾客需求逐层转化为产品/工程特性，常以质量屋展开。",
    "formula": "QFD=需求→特性；DOE=试验找参数；TRIZ=40 条原则"
  },
  {
    "id": "QA-X16",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "关于六西格玛中的绿带，正确的是（　）。\nA. 全职负责重大改进项目\nB. 是最高级别的统计专家\nC. 通常兼职，负责较小项目或作为项目组成员\nD. 由公司董事长直接担任",
    "answer": "C",
    "explanation": "绿带通常兼职，负责难度较小的项目或作为成员；黑带全职、任项目负责人并培训绿带；黑带大师是最高级别统计专家。",
    "url": "",
    "knowledgeTitle": "六西格玛角色",
    "knowledge": "绿带通常兼职，负责难度较小的项目或作为成员；黑带全职、任项目负责人并培训绿带；黑带大师是最高级别统计专家。",
    "formula": ""
  },
  {
    "id": "QA-X17",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 1,
    "chapterLabel": "第1章 软件质量和软件测试概述",
    "source": "学习通作业",
    "sourceDetail": "第1章 软件质量和软件测试概述 · 【作业·练习1】",
    "question": "在 ISO/IEC 25010 的质量特性中，准确性通常属于（　）。\nA. 功能性\nB. 兼容性\nC. 可靠性\nD. 可移植性",
    "answer": "A",
    "explanation": "功能性包含完整性、正确性、恰当性；准确性/正确性属于功能性，不是兼容性或可靠性。",
    "url": "",
    "knowledgeTitle": "ISO/IEC 25010 质量模型",
    "knowledge": "功能性包含完整性、正确性、恰当性；准确性/正确性属于功能性，不是兼容性或可靠性。",
    "formula": ""
  },
  {
    "id": "QA-X18",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 2,
    "chapterLabel": "第2章 软件质量标准",
    "source": "课件PPT",
    "sourceDetail": "第2章 软件质量标准 · 【课件】2.6",
    "question": "CMMI 阶段式成熟度等级的正确顺序是（　）。\nA. 初始、可重复、已定义、已管理、优化\nB. 初始、已管理、已定义、优化、量化管理\nC. 初始、已管理、已定义、量化管理、优化\nD. 初始、已定义、已管理、量化管理、优化",
    "answer": "C",
    "explanation": "CMMI 五级：初始、已管理、已定义、量化管理、优化。选项 A 是 CMM 旧名称，不要混。",
    "url": "",
    "knowledgeTitle": "CMMI 五级与表示法",
    "knowledge": "CMMI 五级：初始、已管理、已定义、量化管理、优化。选项 A 是 CMM 旧名称，不要混。",
    "formula": "阶段式 1～5；连续式 0～5；CMMI≠CMM"
  },
  {
    "id": "QA-X19",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "学习通作业",
    "sourceDetail": "第4章 软件质量保证 · 【作业·练习1】",
    "question": "关于“独立的 SQA 小组”，正确的是（　）。\nA. 是独立的行政部门，成员都是外部顾问\nB. 不是独立行政部门，但有足够独立性，成员来自各项目组\nC. 与项目经理完全无关，不向任何人汇报\nD. 只负责产品测试，不负责过程",
    "answer": "B",
    "explanation": "独立 SQA 小组不是独立行政部门，但有足够独立性；成员来自各项目组，工作上向项目经理汇报，小组内相互沟通协调。",
    "url": "",
    "knowledgeTitle": "SQA 组织与独立性",
    "knowledge": "独立 SQA 小组不是独立行政部门，但有足够独立性；成员来自各项目组，工作上向项目经理汇报，小组内相互沟通协调。",
    "formula": ""
  },
  {
    "id": "QA-X20",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "课件PPT",
    "sourceDetail": "第5章 软件测试基础 · 【课件】5.1",
    "question": "下列属于软件测试基本原则的是（　）。\nA. 穷尽测试是可能的\nB. 测试可以证明软件无缺陷\nC. 杀虫剂悖论\nD. 测试等同于调试",
    "answer": "C",
    "explanation": "七原则包括缺陷存在性、穷尽不可能、尽早、群集、杀虫剂悖论、情境依赖、无缺陷谬论。测试不能证明无缺陷，也不等于调试。",
    "url": "",
    "knowledgeTitle": "软件测试原则",
    "knowledge": "七原则包括缺陷存在性、穷尽不可能、尽早、群集、杀虫剂悖论、情境依赖、无缺陷谬论。测试不能证明无缺陷，也不等于调试。",
    "formula": "7 条测试原则"
  },
  {
    "id": "QA-M01",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1～8.4",
    "question": "下列属于黑盒测试技术的有（　）。\nA. 等价类划分\nB. 边界值分析\nC. 决策表\nD. 状态转换\nE. 语句覆盖",
    "answer": "ABCD",
    "explanation": "等价类、边界值、决策表、状态转换都从规格/行为出发，不依赖内部代码；语句覆盖是白盒。",
    "url": "",
    "knowledgeTitle": "黑盒测试方法选择",
    "knowledge": "等价类、边界值、决策表、状态转换都从规格/行为出发，不依赖内部代码；语句覆盖是白盒。",
    "formula": "输入域→等价类/边界；组合→决策表；历史→状态；流程→场景"
  },
  {
    "id": "QA-M02",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "关于等价类划分，正确的有（　）。\nA. 有效类代表合理、有意义的输入\nB. 无效类代表不合理、无意义的输入\nC. 一条无效用例应同时覆盖多个无效类\nD. 有效用例应尽量多覆盖尚未覆盖的有效类\nE. 等价类可以完全替代边界值分析",
    "answer": "ABD",
    "explanation": "每个无效类单独一条用例，避免错误屏蔽；等价类负责“减少输入”，边界值负责“边界附近”，二者互补，不能互相替代。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "每个无效类单独一条用例，避免错误屏蔽；等价类负责“减少输入”，边界值负责“边界附近”，二者互补，不能互相替代。",
    "formula": ""
  },
  {
    "id": "QA-M03",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "决策表的四个组成部分是（　）。\nA. 条件桩\nB. 动作桩\nC. 条件项\nD. 动作项\nE. 程序流图",
    "answer": "ABCD",
    "explanation": "决策表四部分：条件桩、动作桩、条件项、动作项；一条规则是贯穿条件项/动作项的一列。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "决策表四部分：条件桩、动作桩、条件项、动作项；一条规则是贯穿条件项/动作项的一列。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-M04",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "设计状态转换测试用例时，应写清（　）。\nA. 前置状态\nB. 触发事件/输入\nC. 期望输出或动作\nD. 期望的结束状态\nE. 只写当前输入，不需要历史状态",
    "answer": "ABCD",
    "explanation": "状态测试的四要素是前置状态、触发事件、期望输出/动作、结束状态；同一输入在不同历史状态下可能产生不同结果。",
    "url": "",
    "knowledgeTitle": "基于状态的测试",
    "knowledge": "状态测试的四要素是前置状态、触发事件、期望输出/动作、结束状态；同一输入在不同历史状态下可能产生不同结果。",
    "formula": ""
  },
  {
    "id": "QA-M05",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "关于白盒覆盖，正确的有（　）。\nA. 对结构化程序，100% 判定覆盖通常能保证 100% 语句覆盖\nB. 条件覆盖一定能保证判定覆盖\nC. 判定/条件覆盖同时要求判定 T/F 和每个原子条件 T/F\nD. 条件组合覆盖要求每个判定内的可行原子条件组合至少一次\nE. 条件组合覆盖一定覆盖所有跨判定路径",
    "answer": "ACD",
    "explanation": "条件覆盖不自动保证判定覆盖；条件组合是“判定内”的组合，不等于跨判定的路径；A、C、D 正确。",
    "url": "",
    "knowledgeTitle": "白盒逻辑覆盖比较",
    "knowledge": "条件覆盖不自动保证判定覆盖；条件组合是“判定内”的组合，不等于跨判定的路径；A、C、D 正确。",
    "formula": ""
  },
  {
    "id": "QA-M06",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通作业",
    "sourceDetail": "第8章 软件测试设计技术 · 【作业·数据流】",
    "question": "数据流测试中，正确的有（　）。\nA. DEF 节点表示变量获得新值\nB. p-use 是变量在条件判断中的使用\nC. c-use 是变量在计算/输出中的使用\nD. dc-path 要求途中不能再定义同一变量\nE. 每条 du-path 都是 dc-path",
    "answer": "ABCD",
    "explanation": "du-path 只要求从定义到使用；dc-path 还要求除起点外没有同一变量的其他定义。因此 du-path 不一定是 dc-path。",
    "url": "",
    "knowledgeTitle": "数据流分析与定义清除路径",
    "knowledge": "du-path 只要求从定义到使用；dc-path 还要求除起点外没有同一变量的其他定义。因此 du-path 不一定是 dc-path。",
    "formula": "dc-path 条件：从定义到使用之间无该变量的其他定义"
  },
  {
    "id": "QA-M07",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "关于集成测试策略，正确的有（　）。\nA. 自顶向下集成主要使用桩模块\nB. 自底向上集成主要使用驱动模块\nC. 非增量式是先分散组件测试，再一次性集成\nD. 增量式集成能让接口错误分散暴露、便于定位\nE. 自底向上集成主要使用桩模块",
    "answer": "ABCD",
    "explanation": "自底向上用驱动，不用桩为主；非增量式接口错误集中到最后，增量式边集成边测试、错误更易定位。",
    "url": "",
    "knowledgeTitle": "集成测试",
    "knowledge": "自底向上用驱动，不用桩为主；非增量式接口错误集中到最后，增量式边集成边测试、错误更易定位。",
    "formula": ""
  },
  {
    "id": "QA-M08",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "关于性能测试，正确的有（　）。\nA. 压力测试持续加压直到系统被压垮\nB. 负载测试通常在极限范围内连续运行，找处理极限\nC. 可靠性测试观察一段时间内的稳定性\nD. 大数据量测试只检查图片数量\nE. 压力测试更强调施加压力的大小",
    "answer": "ABCE",
    "explanation": "大数据量测试关注存储、传输、统计、查询等在大规模数据下的表现，不只是图片数量。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "大数据量测试关注存储、传输、统计、查询等在大规模数据下的表现，不只是图片数量。",
    "formula": ""
  },
  {
    "id": "QA-M09",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "关于六西格玛，正确的有（　）。\nA. 6σ 约对应每百万机会 3.4 个缺陷\nB. DMAIC 用于改善现有流程\nC. DFSS 用于新产品/新流程设计或流程再造\nD. 绿带通常是全职的\nE. 六西格玛就是 ISO 9000 的一部分",
    "answer": "ABC",
    "explanation": "黑带全职，绿带通常兼职；六西格玛不是 ISO 9000，其改进模式是 DMAIC/DFSS。",
    "url": "",
    "knowledgeTitle": "六西格玛 DMAIC",
    "knowledge": "黑带全职，绿带通常兼职；六西格玛不是 ISO 9000，其改进模式是 DMAIC/DFSS。",
    "formula": "Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "QA-M10",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "关于 TQM、零缺陷与六西格玛，正确的有（　）。\nA. TQM 以人为中心\nB. ISO 9000 更以标准为中心\nC. 零缺陷与六西格玛最终都追求交付无缺陷\nD. TQM 的目标是维持标准现状\nE. 六西格玛高度依赖统计数据",
    "answer": "ABCE",
    "explanation": "TQM 的目标是改变现状、持续改进；ISO 9000 更强调维持标准、按标准执行。D 错。",
    "url": "",
    "knowledgeTitle": "质量改进方法体系",
    "knowledge": "TQM 的目标是改变现状、持续改进；ISO 9000 更强调维持标准、按标准执行。D 错。",
    "formula": "PDCA；DMAIC；DFSS"
  },
  {
    "id": "QA-F01",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "等价类分为________和________；设计无效类用例时通常每次只覆盖________个无效类。",
    "answer": "(1) 有效等价类；(2) 无效等价类；(3) 1",
    "explanation": "有效类检验正常功能，无效类检验异常处理；无效类单独覆盖，避免错误屏蔽。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "有效类检验正常功能，无效类检验异常处理；无效类单独覆盖，避免错误屏蔽。",
    "formula": ""
  },
  {
    "id": "QA-F02",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "n 个独立数值变量时，二值/一般边界值约需________条，三值/健壮边界值约需________条。",
    "answer": "(1) 4n+1；(2) 6n+1",
    "explanation": "二值/一般：4n+1；三值/健壮：6n+1。注意“二值/一般”的取值位置看题目口径。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "二值/一般：4n+1；三值/健壮：6n+1。注意“二值/一般”的取值位置看题目口径。",
    "formula": "一般：4n+1；健壮：6n+1；PPT 二值：边界+越界（4n+1）；三值：内侧+边界+外侧（6n+1）"
  },
  {
    "id": "QA-F03",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "决策表四部分：条件桩、________、条件项、________。",
    "answer": "(1) 动作桩；(2) 动作项",
    "explanation": "左上条件桩、左下动作桩、右上条件项、右下动作项。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "左上条件桩、左下动作桩、右上条件项、右下动作项。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-F04",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "状态转换测试用例应写：前置状态、________、期望输出/动作、________。",
    "answer": "(1) 触发事件；(2) 结束状态",
    "explanation": "状态测试四要素：前置状态、触发事件、期望输出/动作、期望结束状态。",
    "url": "",
    "knowledgeTitle": "基于状态的测试",
    "knowledge": "状态测试四要素：前置状态、触发事件、期望输出/动作、期望结束状态。",
    "formula": ""
  },
  {
    "id": "QA-F05",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "________覆盖关注每条可执行语句；________覆盖关注每个判定的 T/F；________覆盖关注每个原子条件的 T/F。",
    "answer": "(1) 语句；(2) 判定（分支）；(3) 条件",
    "explanation": "语句 C0、判定/分支 C1；条件覆盖是另一个维度。",
    "url": "",
    "knowledgeTitle": "白盒逻辑覆盖比较",
    "knowledge": "语句 C0、判定/分支 C1；条件覆盖是另一个维度。",
    "formula": ""
  },
  {
    "id": "QA-F06",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "圈复杂度 V(G)=________=________（E 边数、N 节点数、P 简单判定数）。",
    "answer": "(1) E−N+2；(2) P+1",
    "explanation": "连通控制流图 E−N+2；也可用简单判定数+1、区域数。",
    "url": "",
    "knowledgeTitle": "McCabe 圈复杂度",
    "knowledge": "连通控制流图 E−N+2；也可用简单判定数+1、区域数。",
    "formula": "V(G)=E−N+2=P+1=区域数"
  },
  {
    "id": "QA-F07",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "关于变量 x，从定义 d 到使用 u，且途中没有 x 的其他定义的路径称为________。",
    "answer": "dc-path（定义-清除路径）",
    "explanation": "dc-path 比 du-path 多一个“途中无同变量重定义”的条件。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "dc-path 比 du-path 多一个“途中无同变量重定义”的条件。",
    "formula": ""
  },
  {
    "id": "QA-F08",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 7,
    "chapterLabel": "第7章 软件静态测试技术",
    "source": "课件PPT",
    "sourceDetail": "第7章 软件静态测试技术 · 【课件】7.4",
    "question": "变量在条件判断中的使用称为________；在表达式/输出中的使用称为________。",
    "answer": "(1) p-use（谓词使用）；(2) c-use（计算使用）",
    "explanation": "p-use 出现在 if/while 条件中；c-use 出现在计算、赋值右侧、输出等。",
    "url": "",
    "knowledgeTitle": "静态测试与静态分析",
    "knowledge": "p-use 出现在 if/while 条件中；c-use 出现在计算、赋值右侧、输出等。",
    "formula": ""
  },
  {
    "id": "QA-F09",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "四个测试级别按自底向上顺序是组件测试、________、________、验收测试。",
    "answer": "(1) 集成测试；(2) 系统测试",
    "explanation": "组件 → 集成 → 系统 → 验收。",
    "url": "",
    "knowledgeTitle": "四个测试级别",
    "knowledge": "组件 → 集成 → 系统 → 验收。",
    "formula": ""
  },
  {
    "id": "QA-F10",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "自顶向下集成主要需要________模块；自底向上集成主要需要________模块。",
    "answer": "(1) 桩；(2) 驱动",
    "explanation": "自顶向下用桩模拟下层；自底向上用驱动模拟上级。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "自顶向下用桩模拟下层；自底向上用驱动模拟上级。",
    "formula": "自顶向下用桩；自底向上用驱动"
  },
  {
    "id": "QA-F11",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "修复后重跑之前失败的用例是________测试；检查修改是否带来副作用是________测试。",
    "answer": "(1) 确认；(2) 回归",
    "explanation": "确认测“修好没有”，回归测“有没有改坏别的”。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "确认测“修好没有”，回归测“有没有改坏别的”。",
    "formula": ""
  },
  {
    "id": "QA-F12",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "课件PPT",
    "sourceDetail": "第3章 软件全面质量管理 · 【课件】3.1～3.2",
    "question": "PDCA 四阶段：计划、执行、________、行动；DMAIC：界定、测量、分析、________、控制。",
    "answer": "(1) 检查；(2) 改进",
    "explanation": "PDCA=Plan-Do-Check-Act；DMAIC=Define-Measure-Analyze-Improve-Control。",
    "url": "",
    "knowledgeTitle": "PDCA 循环",
    "knowledge": "PDCA=Plan-Do-Check-Act；DMAIC=Define-Measure-Analyze-Improve-Control。",
    "formula": "Plan-Do-Check-Act"
  },
  {
    "id": "QA-F13",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "课件PPT",
    "sourceDetail": "第3章 软件全面质量管理 · 【课件】3.2",
    "question": "六西格玛水平约对应每百万次缺陷机会________个缺陷，英文缩写为________。",
    "answer": "(1) 3.4；(2) DPMO",
    "explanation": "6σ 约 3.4 DPMO，约 99.9997% 合格率。",
    "url": "",
    "knowledgeTitle": "六西格玛与 DPMO",
    "knowledge": "6σ 约 3.4 DPMO，约 99.9997% 合格率。",
    "formula": "6σ 约等于 3.4 DPMO"
  },
  {
    "id": "QA-F14",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 2,
    "chapterLabel": "第2章 软件质量标准",
    "source": "课件PPT",
    "sourceDetail": "第2章 软件质量标准 · 【课件】2.6",
    "question": "CMMI 五级：初始、已管理、________、量化管理、________。",
    "answer": "(1) 已定义；(2) 优化",
    "explanation": "初始 → 已管理 → 已定义 → 量化管理 → 优化。",
    "url": "",
    "knowledgeTitle": "CMMI 五级与表示法",
    "knowledge": "初始 → 已管理 → 已定义 → 量化管理 → 优化。",
    "formula": "阶段式 1～5；连续式 0～5；CMMI≠CMM"
  },
  {
    "id": "QA-F15",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "实验",
    "sourceDetail": "第11章 软件自动化测试及其案例 · 【实验】JUnit 5",
    "question": "JUnit 5 断言 assertEquals(expected, actual) 中，第 1 个参数是________，第 2 个参数是________。",
    "answer": "(1) 预期值；(2) 实际值",
    "explanation": "顺序是预期在前、实际在后；写反了断言失败信息会误导排查。",
    "url": "",
    "knowledgeTitle": "JUnit 5 断言",
    "knowledge": "顺序是预期在前、实际在后；写反了断言失败信息会误导排查。",
    "formula": "assertEquals(expected, actual)；assertThrows(...)"
  },
  {
    "id": "QA-J01",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "语句覆盖一定能保证每个判定都取得 True 和 False。",
    "answer": "错",
    "explanation": "语句覆盖只要求每个可执行语句执行一次，不保证每个判定的真假分支都走到。",
    "url": "",
    "knowledgeTitle": "语句覆盖",
    "knowledge": "语句覆盖只要求每个可执行语句执行一次，不保证每个判定的真假分支都走到。",
    "formula": "语句覆盖=每条可执行语句至少一次"
  },
  {
    "id": "QA-J02",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "条件覆盖一定能保证判定覆盖。",
    "answer": "错",
    "explanation": "例如 AND 的两个条件一个取 T、一个取 F，每个条件都取过真假，但整体判定可能始终为假。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "例如 AND 的两个条件一个取 T、一个取 F，每个条件都取过真假，但整体判定可能始终为假。",
    "formula": ""
  },
  {
    "id": "QA-J03",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "对结构化程序，100% 判定覆盖通常能保证 100% 语句覆盖。",
    "answer": "对",
    "explanation": "每个判定的 T/F 分支都走到，通常会执行分支内的语句；反方向不成立。需注意不可达代码/空 else 等情况。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "每个判定的 T/F 分支都走到，通常会执行分支内的语句；反方向不成立。需注意不可达代码/空 else 等情况。",
    "formula": ""
  },
  {
    "id": "QA-J04",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "条件组合覆盖一定能覆盖程序的所有可行路径。",
    "answer": "错",
    "explanation": "条件组合覆盖只保证每个判定内部的组合，不保证跨判定的路径组合；路径可能受变量关联约束而不可行。",
    "url": "",
    "knowledgeTitle": "条件组合覆盖",
    "knowledge": "条件组合覆盖只保证每个判定内部的组合，不保证跨判定的路径组合；路径可能受变量关联约束而不可行。",
    "formula": "组合数=2^t"
  },
  {
    "id": "QA-J05",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1",
    "question": "设计无效等价类用例时，应尽量把多个无效输入放在同一条用例中。",
    "answer": "错",
    "explanation": "一个无效输入可能先触发错误，屏蔽其他无效分支；通常每个无效类单独一条用例。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "一个无效输入可能先触发错误，屏蔽其他无效分支；通常每个无效类单独一条用例。",
    "formula": ""
  },
  {
    "id": "QA-J06",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "dc-path 要求从定义到使用途中不能出现同一变量的其他定义。",
    "answer": "对",
    "explanation": "这正是 dc-path 与 du-path 的区别：du 只看起终点，dc 还看途中是否有同变量重定义。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "这正是 dc-path 与 du-path 的区别：du 只看起终点，dc 还看途中是否有同变量重定义。",
    "formula": ""
  },
  {
    "id": "QA-J07",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.3",
    "question": "探索性测试就是不做计划、随意点击。",
    "answer": "错",
    "explanation": "探索性测试是边学边测，但应有测试章程、时间盒、探索目标和记录；它是正式方法的补充。",
    "url": "",
    "knowledgeTitle": "探索性测试",
    "knowledge": "探索性测试是边学边测，但应有测试章程、时间盒、探索目标和记录；它是正式方法的补充。",
    "formula": ""
  },
  {
    "id": "QA-J08",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.1",
    "question": "W 模型支持敏捷迭代，需求频繁变更时也不依赖文档。",
    "answer": "错",
    "explanation": "W 模型仍是串行、依赖文档，需求变更不便，不适配敏捷迭代；H/X/前置更强调并发、迭代或前移。",
    "url": "",
    "knowledgeTitle": "V/W/H/X 测试模型",
    "knowledge": "W 模型仍是串行、依赖文档，需求变更不便，不适配敏捷迭代；H/X/前置更强调并发、迭代或前移。",
    "formula": "V=串行；W=双 V 并行；H=独立并发/就绪点；X=迭代探索；前置=测试前移"
  },
  {
    "id": "QA-J09",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "自顶向下集成主要需要驱动模块。",
    "answer": "错",
    "explanation": "自顶向下用桩（下层未完成）；自底向上才主要用驱动。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "自顶向下用桩（下层未完成）；自底向上才主要用驱动。",
    "formula": "自顶向下用桩；自底向上用驱动"
  },
  {
    "id": "QA-J10",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "压力测试强调压力持续的时间，负载测试强调施加压力的大小。",
    "answer": "错",
    "explanation": "说反了：压力看大小（加到压垮），负载看极限附近持续时间（找处理极限）。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "说反了：压力看大小（加到压垮），负载看极限附近持续时间（找处理极限）。",
    "formula": ""
  },
  {
    "id": "QA-J11",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "确认测试和回归测试的目的完全相同。",
    "answer": "错",
    "explanation": "确认测试重跑失败用例验证修复；回归测试检查变更是否给未修改部分带来副作用。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "确认测试重跑失败用例验证修复；回归测试检查变更是否给未修改部分带来副作用。",
    "formula": ""
  },
  {
    "id": "QA-J12",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "零缺陷管理和六西格玛管理的最终目标都是实现结果交付的无缺陷。",
    "answer": "对",
    "explanation": "两者最终目标一致：零缺陷强调第一次做对/态度，六西格玛强调统计数据/方法。",
    "url": "",
    "knowledgeTitle": "零缺陷与六西格玛",
    "knowledge": "两者最终目标一致：零缺陷强调第一次做对/态度，六西格玛强调统计数据/方法。",
    "formula": ""
  },
  {
    "id": "QA-J13",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "DFSS 最常被用于对企业现有流程的梳理和改善。",
    "answer": "错",
    "explanation": "现有流程梳理改善用 DMAIC；DFSS 用于产品/流程早期设计或再造。",
    "url": "",
    "knowledgeTitle": "DMAIC 与 DFSS",
    "knowledge": "现有流程梳理改善用 DMAIC；DFSS 用于产品/流程早期设计或再造。",
    "formula": "DMAIC=Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "QA-J14",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "六西格玛中的绿带（Green Belt）的工作是专职的。",
    "answer": "错",
    "explanation": "绿带通常兼职；黑带才是全职。",
    "url": "",
    "knowledgeTitle": "六西格玛角色",
    "knowledge": "绿带通常兼职；黑带才是全职。",
    "formula": ""
  },
  {
    "id": "QA-J15",
    "category": "判断",
    "subtype": "判断",
    "score": 1,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "课件PPT",
    "sourceDetail": "第5章 软件测试基础 · 【课件】5.1",
    "question": "测试通过可以证明软件没有缺陷。",
    "answer": "错",
    "explanation": "测试只能说明已测到的缺陷存在，不能证明缺陷不存在；还可能存在未覆盖的输入、路径和环境。",
    "url": "",
    "knowledgeTitle": "软件测试原则",
    "knowledge": "测试只能说明已测到的缺陷存在，不能证明缺陷不存在；还可能存在未覆盖的输入、路径和环境。",
    "formula": "7 条测试原则"
  },
  {
    "id": "QA-S01",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "课件PPT",
    "sourceDetail": "第3章 软件全面质量管理 · 【课件】3.1",
    "question": "比较 TQM 与 ISO 9000 的异同（至少写 3 点相同、3 点不同）。",
    "answer": "TQM 改变现状、以人为中心、自我标准；ISO 9000 维持标准、以标准为中心、国际标准；共同点：PDCA、全过程、系统管理、顾客与持续改进。",
    "explanation": "【相同点】\n\n• 管理理论和统计基础相通，都认为质量形成于全过程；\n\n• 都使用 PDCA 质量环，强调系统化管理、管理层作用、顾客满意和持续改进。\n\n• 都要求把质量活动贯穿产品实现过程，而不是只靠最终检验。\n\n【不同点】\n\n• 目标不同：TQM 的目标是改变现状、持续改进，每次循环的目标和作业不会完全重复；ISO 9000 更强调维持标准现状，用重复的方法把偏差压到最小。\n\n• 中心不同：TQM 以人为中心，强调全员参与、授权；ISO 9000 以标准为中心，强调按国际标准建立质量体系。\n\n• 标准与评价不同：TQM 多为企业结合自身特点制定的自我约束体制，主要由企业内部考核评价；ISO 9000 是国际公认的质量管理体系标准，强调按标准审核/认证。\n\n结论：TQM 是改进导向、人本导向；ISO 9000 是标准导向、维持导向。两者可以互补，不能简单互相替代。",
    "url": "",
    "knowledgeTitle": "TQM 与 ISO 9000",
    "knowledge": "TQM 以人为中心、改变现状、持续改进；ISO 9000 以标准为中心、维持标准、按国际标准接受审核。两者都强调 PDCA、全过程、系统管理、顾客和持续改进。",
    "formula": "TQM=改变/人本；ISO=维持/标准"
  },
  {
    "id": "QA-S02",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通作业",
    "sourceDetail": "第3章 软件全面质量管理 · 【作业·练习1】",
    "question": "零缺陷管理与六西格玛管理有什么共同点和区别？",
    "answer": "两者最终目标都是无缺陷；零缺陷强调第一次做对、预防和态度，六西格玛强调统计数据、减少波动和 DMAIC/DFSS。",
    "explanation": "【共同点】\n\n最终目标都是实现结果交付的无缺陷；都强调预防、持续改进和顾客要求；都需要组织层面的推动和全员参与。\n\n【区别】\n\n• 零缺陷：强调“第一次就把事情做对”，是一种工作准则和缺陷预防理念，重点在每个人的态度和承诺；可以说它回答“什么才是正确的事、要到达什么结果”。\n\n• 六西格玛：强调用统计方法减少过程波动、使过程接近目标值，是一种数据驱动的改进方法（DMAIC/DFSS）；它回答“怎样把事做正确”，更重路径、工具和执行。\n\n结论：零缺陷是“目标/态度/准则”，六西格玛是“统计方法/改进路径”；目标相同、手段不同，可结合使用。",
    "url": "",
    "knowledgeTitle": "零缺陷与六西格玛",
    "knowledge": "零缺陷是质量文化和行动准则，六西格玛是数据驱动的改进方法体系。",
    "formula": ""
  },
  {
    "id": "QA-S03",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "课件PPT",
    "sourceDetail": "第3章 软件全面质量管理 · 【课件】3.2～3.3",
    "question": "比较 DMAIC 与 DFSS 的适用场景和主要差别。",
    "answer": "DMAIC 改进现有流程；DFSS 面向新产品/流程早期设计或再造；前者治已病，后者治未病。",
    "explanation": "【DMAIC】\n\n用于现有流程/产品的改善：Define 界定问题与目标，Measure 测量现状基线，Analyze 找关键根因，Improve 制定并验证改进方案，Control 固化成果、监控过程、防止反弹。它是“对已有流程做纠偏和优化”。\n\n【DFSS】\n\n用于新产品、新服务、新流程的设计或旧流程的再造；强调在设计早期就把顾客需求、材料、工艺、人员等考虑进去，用 QFD、DOE、TRIZ 等方法证明设计的可实现性和稳健性，突破“5σ 墙”。它是“从一开始就把质量做进去”。\n\n【主要差别】\n\n• 对象：现有流程 vs 新设计/再造；\n\n• 时机：流程运行后改进 vs 设计早期；\n\n• 目标：消除现有波动 vs 提高固有质量；\n\n• 方法：DMAIC 五阶段；DFSS 常用 QFD/DOE/TRIZ，强调早期验证和稳健设计。\n\n结论：现有流程“治已病”用 DMAIC；新产品/流程“治未病”用 DFSS。DFSS 不是在现有流程上多跑几轮 DMAIC。",
    "url": "",
    "knowledgeTitle": "DMAIC 与 DFSS",
    "knowledge": "DMAIC 面向现有流程改善；DFSS 面向新产品和新流程设计。",
    "formula": "DMAIC=Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "QA-S04",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.1",
    "question": "比较 V 模型与 W 模型，并说明各自的主要缺点。",
    "answer": "V：单 V、串行、测试介入晚；W：双 V、开发与测试并行、测试前置，但仍串行且依赖文档。",
    "explanation": "【V 模型】\n\n基于瀑布模型，以“编码”为分界：左侧为需求、设计、编码，右侧为组件、集成、系统、验收测试；开发与测试是串行关系。优点是开发和测试级别对应清楚、分工明确、便于管理；缺点是测试介入晚，需求和设计阶段缺少测试验证，发现缺陷晚。\n\n【W 模型】\n\n由两个 V 组成：一个开发 V、一个测试 V；开发与测试并行。需求、设计等阶段也同步开展评审和测试准备。优点是测试尽早介入，能更早发现问题；缺点是仍然是串行模型、依赖文档，需求频繁变更时不方便，不适配敏捷迭代。\n\n结论：V 模型“先开发后测、对应清楚”；W 模型“开发和测试两条线并行、测试前置”；两者都不能很好支持频繁变更和迭代，H/X/前置模型更适合对应场景。",
    "url": "",
    "knowledgeTitle": "软件测试模型比较",
    "knowledge": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "formula": ""
  },
  {
    "id": "QA-S05",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.2",
    "question": "什么是桩模块和驱动模块？各自用于什么集成策略？",
    "answer": "驱动模拟上级/主程序；桩模拟下层被调用模块；自顶向下用桩，自底向上用驱动。",
    "explanation": "• 驱动模块（Driver）：模拟被测模块的上一级/主程序，接收测试数据、调用并启动被测模块、输出结果。\n\n• 桩模块（Stub）：模拟被测模块在运行过程中要调用的下层模块，一般只做很少的数据处理。\n\n使用：自顶向下集成时，下层模块尚未完成，用桩；自底向上集成时，上层模块尚未就绪，用驱动调用已集成的功能簇。\n\n记忆：驱动在上、桩在下；驱动模拟“上级”，桩模拟“下级”。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "桩模拟被调用的下层；驱动模拟调用被测模块的上层调用者。",
    "formula": "自顶向下用桩；自底向上用驱动"
  },
  {
    "id": "QA-S06",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "课件PPT",
    "sourceDetail": "第4章 软件质量保证 · 【课件】4.5",
    "question": "说明验证（Verification）与确认（Validation）的区别。",
    "answer": "验证=是否符合规格/正确地构建；确认=是否满足用户需要/构建正确的产品。",
    "explanation": "• 验证 Verification：回答“是否正确地构建了产品（Are we building the product right?）”。判断各阶段工作产品是否符合该阶段规定的需求、规格、标准；强调内部一致性、正确性、完整性。\n\n• 确认 Validation：回答“是否构建了正确的产品（Are we building the right product?）”。判断最终产品是否满足用户真实需要、预期用途，用户是否接受；强调适用性和用户价值。\n\n例子：按规格实现了“输入密码错误 3 次锁定”，是验证；但用户实际希望“错误 3 次后给出忘记密码入口”，是否真正满足使用场景，是确认。\n\n注意：验证和确认贯穿生命周期，不是只在最后做；两者都必不可少。不同的资料可能把“确认/验证”的文字描述写反，答题时先写“符合规格=验证、满足用户需要=确认”最稳。",
    "url": "",
    "knowledgeTitle": "验证与确认 V&V",
    "knowledge": "验证关注是否符合各阶段规定要求；确认关注是否满足用户真实用途和预期。",
    "formula": ""
  },
  {
    "id": "QA-S07",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "课件PPT",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【课件】6.3",
    "question": "确认测试与回归测试有何区别？",
    "answer": "确认测试重跑失败用例验证修复；回归测试检查修改是否给未修改部分带来副作用；修复后通常两者都做。",
    "explanation": "• 确认测试：缺陷修复后，在软件最新版本上重新执行之前因该缺陷而失败的测试用例，确认缺陷确实被修复；关注“这个 bug 修好了吗”。\n\n• 回归测试：代码、配置、环境、依赖发生变更后，运行测试检查是否给未修改部分带来意外副作用；关注“有没有改坏别的”。\n\n回归测试可用于所有测试级别；在迭代/增量开发中，新增功能、修改功能和重构都会带来频繁变更，因此回归测试尤其重要。确认测试通常针对失败的用例，回归测试通常针对受影响的用例集和关键路径。\n\n结论：确认测试是“修复验证”，回归测试是“副作用检查”；修复后通常两者都要做。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "回归测试检测变更引起的副作用；确认测试更侧重验证原缺陷已修复且原失败用例通过。",
    "formula": ""
  },
  {
    "id": "QA-S08",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "课件PPT",
    "sourceDetail": "第4章 软件质量保证 · 【课件】4.1～4.3",
    "question": "简述独立 SQA 部门、独立 SQA 工程师、独立 SQA 小组三种组织形态及优缺点。",
    "answer": "独立部门独立但难深入；项目内工程师深入但独立性弱；独立小组兼顾独立、深入和经验共享。",
    "explanation": "形态 | 组织关系 | 优点 | 缺点\n独立 SQA 部门 | 与其他职能部门平级；SQA 工程师都隶属该部门，向 SQA 经理汇报。 | 独立、客观；资源共享。 | 难以深入项目细节；跨部门协调发现问题可能不及时。\n独立 SQA 工程师 | 作为项目组成员，向项目经理汇报。 | 深入项目，容易发现实质问题；组内协调解决快。 | 项目间缺少沟通；独立/客观性可能不足。\n独立 SQA 小组 | 不是独立行政部门，但拥有足够独立性；成员来自各项目组，工作上向项目经理汇报，小组内互相协调。 | 兼顾项目深入与经验分享；促进 SQA 能力提升。 | 依赖小组机制；独立性不如独立部门。\n\n结论：没有绝对最优的形态；要在独立性/客观性与项目深入/解决效率之间权衡。",
    "url": "",
    "knowledgeTitle": "SQA 组织与独立性",
    "knowledge": "可采用独立部门、项目内 SQA 或独立 SQA 小组。关键是具备足够独立性并可客观报告，不一定是独立行政部门。",
    "formula": ""
  },
  {
    "id": "QA-S09",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.1、8.4",
    "question": "比较黑盒测试与白盒测试的依据、关注点、优缺点和适用场景。",
    "answer": "黑盒看规格和输入输出；白盒看代码、控制流和数据流；二者互补，先黑盒保需求，再白盒查漏。",
    "explanation": "维度 | 黑盒测试 | 白盒测试\n依据 | 需求规格、用例、业务规则、输入输出。 | 代码、详细设计、架构、控制流/数据流。\n关注 | 输入输出和行为；不关心内部结构。 | 内部结构、判定/条件、路径、数据依赖。\n优点 | 贴近用户和需求；不需要源码；易用于系统/验收；准备相对快。 | 能深入代码和逻辑；能检查遗漏路径/条件；可与覆盖率量化结合。\n缺点 | 可能漏掉内部逻辑缺陷；依赖规格质量；定位不够精确。 | 对测试人员读代码要求高；高覆盖工作量大；难以验证用户需求/遗漏需求。\n\n适用：黑盒常用于系统、验收、功能/业务测试；白盒常用于组件、集成、关键算法与安全关键路径。\n\n关系：两者互补。实际项目常先按需求做黑盒用例，再用白盒覆盖发现缺口，最后用经验法补异常。",
    "url": "",
    "knowledgeTitle": "黑盒与白盒测试",
    "knowledge": "黑盒依据需求规格，关注输入输出；白盒依据代码/结构，关注判定、条件、路径和数据流。两者互补，不能互相替代。",
    "formula": "黑盒=规格/输入输出；白盒=结构/代码"
  },
  {
    "id": "QA-S10",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课件PPT",
    "sourceDetail": "第8章 软件测试设计技术 · 【课件】8.4",
    "question": "说明语句覆盖、判定覆盖、条件覆盖、条件组合覆盖、路径覆盖之间的关系。",
    "answer": "判定覆盖通常强于语句覆盖；条件覆盖不保证判定；条件组合不等于路径；路径强但可能不可行、数量爆炸。",
    "explanation": "• 语句覆盖：每条可执行语句至少执行一次；最弱，不保证判定 T/F。\n\n• 判定覆盖（分支覆盖）：每个判定的整体结果至少 T/F 各一次；对结构化程序通常强于语句覆盖。\n\n• 条件覆盖：每个原子条件至少 T/F 各一次；不一定保证判定覆盖。\n\n• 判定/条件覆盖：同时满足判定 T/F 与每个原子条件 T/F；不保证条件组合覆盖。\n\n• 条件组合覆盖：每个判定内所有可行原子条件组合至少一次；不保证跨判定的所有路径。\n\n• 路径覆盖：每条可行路径至少一次；通常强但路径数可能指数增长，且存在不可行/不可达路径。\n\n关系：100% 判定覆盖通常保证 100% 语句覆盖；反向不成立。条件覆盖与判定覆盖互不蕴含。条件组合覆盖不等于路径覆盖。即使路径全覆盖，也不能证明程序没有规格错误。",
    "url": "",
    "knowledgeTitle": "白盒逻辑覆盖比较",
    "knowledge": "评分点：五种覆盖定义准确；指出强度大致关系；指出语句覆盖不保证分支，条件覆盖不保证判定覆盖；条件组合覆盖不等于路径覆盖；说明复合条件和短路求值。可举 D=C1 AND C2：若输入总使 C1=False、C2 不执行，或数据表声称 C2 取真伪却没有实际求值，就不能据此认定覆盖；即使每个原子条件形式上都出现 T/F，某个复合判定整体仍可能只出现一种结果。必须按实际执行检查求值并补能产生相反整体结果的用例。",
    "formula": ""
  },
  {
    "id": "QA-C01",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课堂练习",
    "sourceDetail": "第8章 软件测试设计技术 · 【课堂·等价类+边界】机票预订",
    "question": "某机票预订系统按以下常见规则工作：出发日期必须从“今天”到“今天+365天”之间；每单可订 1～6 名成人；出发、到达机场必须是有效机场代码且不能相同；每位乘客姓名非空，证件号符合 18 位居民身份证或护照格式；舱位只能是经济舱、商务舱、头等舱；联系电话为 11 位手机号。请用等价类划分法列出有效/无效等价类，给出有效类、代表性无效类测试用例，并补充日期、人数的边界值用例。",
    "answer": "按日期、人数、航线、姓名/证件、舱位、电话划类；有效类一条覆盖，无效类一例只破坏一类；再补日期和人数边界。",
    "explanation": "【1. 建模假设与输入】\n\n按题面规则把输入分成：出发日期、乘机人数、航线、乘客姓名/证件、舱位、联系电话。若老师给出的具体范围或证件规则不同，替换相应数值即可；方法不变。\n\n【2. 有效等价类】\n\n编号 | 输入条件 | 有效等价类\nV1 | 出发日期 | 今天 ≤ 出发日期 ≤ 今天+365 天\nV2 | 乘机人数 | 1～6 的整数\nV3 | 航线 | 出发/到达均为有效机场代码，且出发 ≠ 到达\nV4 | 乘客信息 | 姓名非空；证件为合法 18 位身份证或护照格式\nV5 | 舱位 | 经济舱 / 商务舱 / 头等舱\nV6 | 联系电话 | 11 位有效手机号\n\n【3. 无效等价类】\n\n编号 | 输入条件 | 无效等价类\nI1 | 出发日期 | 早于今天\nI2 | 出发日期 | 晚于今天+365 天\nI3 | 出发日期 | 不存在的日期，如 2 月 30 日\nI4 | 乘机人数 | ≤ 0\nI5 | 乘机人数 | > 6\nI6 | 乘机人数 | 非整数、空值\nI7 | 航线 | 出发机场 = 到达机场\nI8 | 航线 | 机场代码无效/不存在\nI9 | 姓名 | 为空\nI10 | 证件 | 为空、长度/格式/校验位不合法\nI11 | 舱位 | 不在三个枚举值内\nI12 | 联系电话 | 为空、非数字、长度不为 11\n\n【4. 有效类测试用例】\n\n编号 | 输入 | 覆盖有效类 | 预期\nT01 | 出发日期 = 今天+30 天；人数 = 2；CAN→PEK；姓名“张三/李四”，证件合法；经济舱；13800138000 | V1～V6 | 查询/预订成功，进入支付\n\n一条有效用例应尽量覆盖所有尚未覆盖的有效类；这里 T01 一条覆盖 V1～V6。\n\n【5. 无效类用例（每次只破坏一个类）】\n\n编号 | 只破坏的类 | 输入（其余取有效值） | 预期\nT02 | I1 | 出发日期 = 今天−1 天 | 拒绝，提示日期不能早于今天\nT03 | I2 | 出发日期 = 今天+366 天 | 拒绝，提示超出可预订范围\nT04 | I3 | 2027-02-30 | 拒绝，提示日期不存在\nT05 | I4 | 人数 = 0 | 拒绝，提示至少 1 人\nT06 | I5 | 人数 = 7 | 拒绝，提示最多 6 人\nT07 | I6 | 人数 = 2.5 / 空 | 拒绝，提示人数格式错误\nT08 | I7 | CAN→CAN | 拒绝，提示出发/到达不能相同\nT09 | I8 | XXX→PEK | 拒绝，提示机场代码无效\nT10 | I9 | 姓名为空 | 拒绝，提示姓名必填\nT11 | I10 | 证件号 = 123 | 拒绝，提示证件格式错误\nT12 | I11 | 舱位 = 超级经济舱 | 拒绝，提示舱位无效\nT13 | I12 | 电话 = 12345 | 拒绝，提示手机号格式错误\n\n【6. 结论（等价类部分）】\n\n有效类 6 个、无效类 12 个。T01 覆盖全部有效类，T02～T13 每个只覆盖一个无效类；若系统对多个无效输入同时报错，还需补“组合错误”的优先级/提示策略用例，但不应替代上述单车无效类用例。\n\n【7. 边界值补充】\n\n等价类只保证“每类取代表”，边界值还要检查“刚好、差一点、超一点”。按“一次只动一个变量、其余保持有效”的原则，至少补：\n\n变量 | 边界/越界取值 | 预期\n出发日期 | 今天−1 天、今天、今天+30 天、今天+365 天、今天+366 天 | 今天−1 与 +366 拒绝；其余接受\n乘机人数 | 0、1、2、3、5、6、7 | 0 与 7 拒绝；1～6 接受\n\n若按本课 PPT 的“二值/三值”口径，日期边界还可写成“下界、下界+1、上界−1、上界、越界”；人数同理。不要把日期和人数同时取边界，否则无法判断是哪个变量的边界导致失败。",
    "url": "",
    "knowledgeTitle": "等价类与边界值综合设计",
    "knowledge": "先按输入/输出划有效类与无效类；有效类一条尽量多覆盖，无效类一次只破坏一个类；再对有序数值区间补一般/健壮或 PPT 二值/三值边界，最后补异常、格式和组合。每题写出类别、代表数据、预期结果和覆盖的类。",
    "formula": "等价类=划分类+选代表；边界值=边界+内外相邻"
  },
  {
    "id": "QA-C02",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通作业",
    "sourceDetail": "第8章 软件测试设计技术 · 【作业·实验三】充值机",
    "question": "某充值机：卡已插入；系统只接收 50 元或 100 元纸币，一次一张；一次充值金额只能为 50 元或 100 元。若投入 50 元并选择充值 50 元，则充值成功、退卡；若投入纸币后在规定时间内不选择充值按钮，则退回纸币并提示错误；若选择充值按钮后在规定时间内不投入纸币，则提示错误，超时不操作退卡。另，面额无效或与所选充值额不符时应提示错误并退币。请用决策表设计测试用例，要求给出原始决策表、简化决策表和用例。",
    "answer": "三个条件（选择/投币/面额有效且匹配）原始 8 条规则，简化 5 条；每条规则至少一例，覆盖成功、金额错误、超时、退币、退卡。",
    "explanation": "【1. 条件与动作】\n\n为便于手算，把“纸币面额有效”和“面额与所选充值额一致”合并为 C3；若老师要求拆成两个条件，展开规则即可，化简逻辑相同。\n\n• C1：在规定时间内选择了充值按钮（Y/N）\n\n• C2：在规定时间内投入了纸币（Y/N）\n\n• C3：纸币面额有效且与所选充值额一致（Y/N）\n\n• 动作：充值成功并退卡；提示金额错误并退币；提示超时并退卡；提示错误并退币；超时未操作并退卡。\n\n【2. 原始决策表（8 条规则）】\n\n条件/动作 | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8\nC1 选择充值 | Y | Y | Y | Y | N | N | N | N\nC2 投入纸币 | Y | Y | N | N | Y | Y | N | N\nC3 面额有效且匹配 | Y | N | Y | N | Y | N | Y | N\n充值成功、退卡 | √ |  |  |  |  |  |  |\n提示金额错误、退币 |  | √ |  |  |  |  |  |\n提示超时、退卡 |  |  | √ | √ |  |  |  |\n提示错误、退币 |  |  |  |  | √ | √ |  |\n超时未操作、退卡 |  |  |  |  |  |  | √ | √\n\n【3. 简化决策表（5 条规则）】\n\n条件/动作 | R1 | R2 | R3 | R4 | R5\nC1 选择充值 | Y | Y | Y | N | N\nC2 投入纸币 | Y | Y | N | Y | N\nC3 面额有效且匹配 | Y | N | — | — | —\n充值成功、退卡 | √ |  |  |  |\n提示金额错误、退币 |  | √ |  |  |\n提示超时、退卡 |  |  | √ |  |\n提示错误、退币 |  |  |  | √ |\n超时未操作、退卡 |  |  |  |  | √\n\n【4. 决策表测试用例】\n\n用例 | 规则 | 输入/前置 | 预期\nT1 | R1 | 卡已插入；投入 50 元；时限内选择充值 50 元 | 充值成功，退卡\nT2 | R2 | 卡已插入；投入 100 元；时限内选择充值 50 元 | 提示金额不匹配，退币\nT3 | R3 | 卡已插入；时限内选择充值 50 元；不投币 | 提示超时错误，退卡\nT4 | R4 | 卡已插入；投入 50 元；时限内不选择充值 | 提示错误，退币\nT5 | R5 | 卡已插入；不选择充值、不投币 | 超时未操作，退卡\nT6 | R2 | 卡已插入；投入 20 元；选择充值 50 元 | 提示面额无效/金额错误，退币\n\n【5. 结论】\n\n简化后 5 条规则覆盖所有可执行逻辑；每条规则至少一条用例。若题目把“面额合法”和“面额与充值额匹配”拆成两个条件，原始表会有更多规则，但可以先按这两个条件做等价类合并，再套同样的步骤；不要漏掉“金额不匹配”和“超时未操作”两类。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "决策表把条件、动作和规则放在同一张表中，适合检查多种条件组合、遗漏和矛盾。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-C03",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课堂练习",
    "sourceDetail": "第8章 软件测试设计技术 · 【课堂·用例测试】ATM 取款",
    "question": "以 ATM 取款为例，写出基本流、备选流/异常流，并设计场景与测试用例。要求说明最小覆盖。",
    "answer": "基本流：插卡→验卡→输密→验密→主界面→取款→验证余额/现金→出钞/更新→返回；每个备选/异常流至少一条场景。",
    "explanation": "【1. 参与者、前置/后置条件】\n\n参与者：持卡人；前置条件：ATM 有现金、网络正常、卡已插入；后置条件：取款成功时余额减少、吐钞、退卡；失败时提示错误并返回/退卡。\n\n【2. 基本流（成功取款）】\n\n• 插入银行卡；\n\n• ATM 读取并验证银行卡；\n\n• 提示输入密码；\n\n• 验证密码；\n\n• 显示主界面；\n\n• 选择“取款”并输入金额；\n\n• 验证账户余额和 ATM 现金是否足够；\n\n• 更新余额、出钞、提示取款；\n\n• 返回主界面/退卡。\n\n【3. 备选流/异常流】\n\n编号 | 触发条件 | 处理\nA1 | 银行卡无效/消磁/不被接受 | 提示无效，退卡，结束。\nA2 | 密码错误（第 1/2 次） | 提示错误，允许重试。\nA3 | 密码连续错误 3 次 | 提示锁定，吞卡/退卡，结束。\nA4 | 账户余额不足 | 提示余额不足，返回金额选择。\nA5 | ATM 现金不足 | 提示现金不足，返回金额选择。\nA6 | 用户取消/超时 | 退卡，结束。\nA7 | 通信/系统异常 | 提示系统错误，回滚/对账，退卡。\n\n【4. 场景与用例】\n\n最小覆盖：每个基本流至少一条，每个备选/异常流至少一条。\n\n场景 | 前置/输入 | 预期\nS1 基本成功 | 有效卡、正确密码、余额 1000、ATM 现金充足、取 100 | 出钞 100、余额 900、退卡\nS2 无效卡 | 无效/消磁卡 | 提示无效，退卡\nS3 密码重试后成功 | 第一次错、第二次对、取 100 | 提示重试，随后成功取款\nS4 密码错 3 次 | 连续 3 次错误 | 锁定/吞卡，结束\nS5 余额不足后改金额 | 余额 300，先取 500，再取 100 | 第一次提示不足，第二次成功\nS6 ATM 现金不足 | 余额足够，ATM 现金不足 | 提示现金不足，不改余额\nS7 取消/超时 | 取款前取消或长时间不操作 | 退卡，不改余额\n\n【5. 结论】\n\n场景测试从用户目标出发，覆盖“正常成功 + 每个备选/异常”。若还要做状态转换覆盖，应补充“插卡→验证→输密码→取款→退卡”等状态序列，特别关注“密码重试”“余额不足返回选择金额”“取消/超时”的结束状态。",
    "url": "",
    "knowledgeTitle": "状态测试与场景测试综合",
    "knowledge": "状态测试写前置状态，触发事件，期望动作/输出，结束状态；覆盖每个状态、每条可达转换和典型异常序列。场景测试以基本流为主线，每个备选/异常流至少一条，特别关注取消、超时、重试、重复提交和返回后的状态。",
    "formula": "当前状态 + 事件 → 输出 + 下一状态"
  },
  {
    "id": "QA-C04",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "课堂练习",
    "sourceDetail": "第8章 软件测试设计技术 · 【课堂·白盒覆盖】经典双判定",
    "question": "对下列程序，分别设计语句覆盖、判定覆盖、条件覆盖、判定/条件覆盖、条件组合覆盖和路径覆盖的测试用例，并说明 V(G)。\n\nif ((A > 1) && (B == 0)) { X = X / A; }\nif ((A == 2) || (X > 1)) { X = X + 1; }",
    "answer": "V(G)=3；语句 TC1；判定/条件 TC1、TC3；条件组合 TC1、TC5、TC4、TC3；路径 TC1、TC6、TC4、TC3。",
    "explanation": "【1. 条件与判定】\n\nC1：A>1；C2：B==0；C3：A==2；C4：X>1；D1=C1∧C2；D2=C3∨C4。控制流图为 5 个节点、6 条边：1→2、1→3、2→3、3→4、3→5、4→5；V(G)=6−5+2=3。\n\n【2. 用例表】\n\n用例 | A | B | X | C1/C2 | D1 | C3/C4 | D2 | 路径\nTC1 | 2 | 0 | 4 | T/T | T | T/T | T | 1-2-3-4-5\nTC2 | 1 | 0 | 1 | F/T | F | F/F | F | 1-3-5\nTC3 | 1 | 1 | 1 | F/F | F | F/F | F | 1-3-5\nTC4 | 1 | 0 | 2 | F/T | F | F/T | T | 1-3-4-5\nTC5 | 2 | 1 | 1 | T/F | F | T/F | T | 1-3-4-5\nTC6 | 3 | 0 | 1 | T/T | T | F/F | F | 1-2-3-5\n\n【3. 各覆盖的最小用例集】\n\n覆盖 | 最小用例集 | 说明\n语句覆盖 | TC1 | 两条赋值都执行。\n判定覆盖 | TC1、TC3 | D1 T/F、D2 T/F。\n条件覆盖 | TC1、TC3 | 四个原子条件均取 T/F。\n判定/条件覆盖 | TC1、TC3 | 同时满足判定与条件；不保证组合。\n条件组合覆盖 | TC1、TC5、TC4、TC3 | D1 的 TT/TF/FT/FF；D2 的 TT/TF/FT/FF。\n路径覆盖 | TC1、TC6、TC4、TC3 | 4 条可行路径；TC6 补 D1=T、D2=F。\n\n【4. 结论与说明】\n\nV(G)=3，但可行路径有 4 条；V(G) 是基本路径集大小，不是全部路径数。条件组合覆盖用 TC1、TC5、TC4、TC3 覆盖每个判定内 4 种组合，但没有覆盖 D1=T、D2=F；若题目要求路径覆盖，需加 TC6。课堂若用四个组合用例讲“路径”，应注明其实际是条件组合覆盖；严格考试按题目要求补 TC6。",
    "url": "",
    "knowledgeTitle": "白盒覆盖综合计算",
    "knowledge": "C1:A>1、C2:B==0、C3:A==2、C4:X>1；D1=C1∧C2，D2=C3∨C4。语句覆盖 TC1；判定/条件覆盖 TC1、TC3；条件组合 TC1、TC5、TC4、TC3；路径覆盖 TC1、TC6、TC4、TC3。条件组合覆盖不等于所有路径，严格路径覆盖要补 D1=T、D2=F 的 TC6。",
    "formula": "C1:A>1；C2:B==0；C3:A==2；C4:X>1；V(G)=3；路径覆盖 4 条"
  },
  {
    "id": "QA-C05",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "拓展练习",
    "sourceDetail": "第8章 软件测试设计技术 · 【拓展·基本路径】成绩等级",
    "question": "对下列程序：①画控制流图并计算 V(G)；②写出一组基本路径；③为每条路径设计测试用例。\n\nif (score >= 90) grade = 'A';\nelse if (score >= 60) grade = 'B';\nelse grade = 'C';\nreturn grade;",
    "answer": "成绩程序 N=6、E=7、V(G)=3；基本路径 1-2-6、1-3-4-6、1-3-5-6；分别取 95、75、50。",
    "explanation": "【1. 控制流图】\n\n节点：1 第一个判定；2=A 分支；3 第二个判定；4=B 分支；5=C 分支；6 结束。边：1→2、1→3、2→6、3→4、3→5、4→6、5→6。N=6、E=7，V(G)=7−6+2=3；也可用简单判定数 P=2，V(G)=P+1=3。\n\n【2. 基本路径与用例】\n\n路径 | score | 预期 grade\n1→2→6 | 95 | A\n1→3→4→6 | 75 | B\n1→3→5→6 | 50 | C\n\n【3. 补充边界】\n\n基本路径覆盖之外，可补 score=90、89、60、59：90→A、89→B、60→B、59→C。它们不是“多画路径”，而是验证重要边界。\n\n【4. 结论】\n\nV(G)=3，基本集可取上述 3 条路径，恰好保证每个可执行语句至少一次。若程序还有“非法分数”分支，需在判定前补校验节点，V(G) 会相应变化；考试要按实际代码重新画图，不要背本例。",
    "url": "",
    "knowledgeTitle": "基本路径测试",
    "knowledge": "画控制流图，按 V(G)=E−N+2=P+1 求独立路径数，找出 V(G) 条独立路径组成基本集，再为每条路径设计输入。V(G) 是基本集大小，不是全部可行路径数；对同一程序要按实际图重算。",
    "formula": "V(G)=E−N+2=P+1；基本路径集大小=V(G)"
  },
  {
    "id": "QA-C06",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通作业",
    "sourceDetail": "第8章 软件测试设计技术 · 【作业·数据流】最大值程序",
    "question": "对下列程序画出数据流图，写出变量 max、j 的定义/使用节点、du-path，并判断哪些是 dc-path。\n\nint max = 0;\nint j = s.nextInt();\nwhile (j > 0) {\n    if (j > max) { max = j; }\n    j = s.nextInt();\n}\nSystem.out.println(max);",
    "answer": "节点 1/5 定义 max，4/7 使用；2/6 定义 j，3/4/5 使用；带循环重定义不是 dc，最短代表路径是 dc。",
    "explanation": "【1. 数据流图节点与边】\n\n节点 | 语句 | DEF | USE\n1 | max = 0 | max | —\n2 | j = s.nextInt() | j | —\n3 | while (j > 0) | — | j（p-use）\n4 | if (j > max) | — | j、max（p-use）\n5 | max = j | max | j（c-use）\n6 | j = s.nextInt() | j | —\n7 | println(max) | — | max（c-use）\n\n边：1→2→3；3 真→4、3 假→7；4 真→5、4 假→6；5→6；6→3。\n\n【2. def-use 关联】\n\n变量 | 定义节点 | 使用节点 | def→use 关联\nmax | 1、5 | 4、7 | (1,4)、(1,7)、(5,4)、(5,7)\nj | 2、6 | 3、4、5 | (2,3)、(2,4)、(2,5)、(6,3)、(6,4)、(6,5)\n\n【3. du-path 与 dc-path 判断】\n\n下表对每个 def-use 关联给出一条代表路径（未把循环重复全部展开）。起点是定义，终点是使用；判断 dc 时看“除起点外是否还有同一变量的定义”。\n\ndef→use | 代表 du-path | dc? | 理由/说明\nmax 1→4 | 1-2-3-4 | 是 | 途中没有 max 的其他定义。\nmax 1→7 | 1-2-3-7 | 是 | 直接退出循环，途中没有 max 重定义。\nmax 5→4 | 5-6-3-4 | 是 | 起点 5 之后到 4，没有再定义 max。\nmax 5→7 | 5-6-3-7 | 是 | 同上。\nmax 1→4（带循环） | 1-2-3-4-5-6-3-4 | 否 | 节点 5 重新定义 max，清除了定义 1。\nmax 1→7（带循环） | 1-2-3-4-5-6-3-7 | 否 | 途中节点 5 重新定义 max。\nj 2→3 | 2-3 | 是 | 2 是起点，途中没有 j 的其他定义。\nj 2→4 | 2-3-4 | 是 | 同上。\nj 2→5 | 2-3-4-5 | 是 | 同上。\nj 6→3 | 6-3 | 是 | 6 是起点，到 3 没有 j 重定义。\nj 6→4 | 6-3-4 | 是 | 同上。\nj 6→5 | 6-3-4-5 | 是 | 同上。\nj 2→4（带循环） | 2-3-4-5-6-3-4 | 否 | 节点 6 重新定义 j。\n\n【4. 结论】\n\ndu-path 不唯一：同一 def-use 可以有多条路径，循环会产生更长路径；本题给出的最短代表路径中，不带重定义的均为 dc-path，凡经过同一变量再次定义的路径都不是 dc-path。若把循环全部展开，du-path 可能无限多，实际测试按“覆盖定义/使用关联 + 代表性路径”取舍。",
    "url": "",
    "knowledgeTitle": "数据流分析与定义清除路径",
    "knowledge": "评分点：节点 1、5 是 max 的定义，节点 4 是 p-use，节点 7 是 c-use；节点 2、6 是 j 的定义，节点 3、4 是 p-use，节点 5 是 c-use。du-pair 为 (x,d,u)，dc-path 必须在目标使用前无 x 的其他定义。路径从 max 在节点 1 的定义出发，经过节点 5 又重定义 max，再到下一轮节点 4，使用已不是节点 1 的值，所以不满足；若只判断 5→6→3→4 这一小段，则对该定义可为 dc-path。",
    "formula": "dc-path 条件：从定义到使用之间无该变量的其他定义"
  },
  {
    "id": "QA-C07",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通作业",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【作业·集成】NextDate",
    "question": "NextDate 的调用关系为：IntegrationNextDate 调用 getDate、incrementDate；incrementDate 调用 lastDayOfMonth；lastDayOfMonth 调用 isLeap。请先说明组件测试，再分别给出自顶向下广度优先、自底向上的集成过程，并说明各步桩/驱动。",
    "answer": "先组件测试；自顶向下广度：根→getDate→incrementDate→lastDayOfMonth→isLeap，用桩；自底向上用驱动，叶→上。",
    "explanation": "【1. 先做组件测试】\n\ngetDate、incrementDate、lastDayOfMonth、isLeap、IntegrationNextDate 先分别通过组件测试，确认各自功能和接口正确，再进入集成。集成过程中始终保留回归：每加入一个真实模块，重跑已通过的接口/功能用例。\n\n【2. 自顶向下·广度优先】\n\n步骤 | 加入的真实模块 | 仍在用的桩 | 验证重点\n1 | IntegrationNextDate | getDate、incrementDate | 根控制逻辑、对子模块的调用次序\n2 | getDate | incrementDate、lastDayOfMonth、isLeap | 取日期接口数据传递\n3 | incrementDate | lastDayOfMonth、isLeap | 主路径、日期增加接口\n4 | lastDayOfMonth | isLeap | 月末判断、闰年依赖\n5 | isLeap | 无 | 整体连通、真实闰年逻辑\n\n集成顺序：IntegrationNextDate → getDate → incrementDate → lastDayOfMonth → isLeap。同层的 getDate、incrementDate 可交换；关键是“先根、再同层、再下一层”。\n\n深度优先备选：IntegrationNextDate → incrementDate → lastDayOfMonth → isLeap → getDate；先沿一条主控制路径走到底，再回来集成 getDate。\n\n【3. 自底向上】\n\n步骤 | 集成内容 | 驱动/桩\n1 | isLeap | 驱动调用 isLeap\n2 | getDate | 驱动调用 getDate\n3 | lastDayOfMonth + isLeap | 驱动调用 lastDayOfMonth；isLeap 用真实\n4 | incrementDate + lastDayOfMonth + isLeap | 驱动调用 incrementDate；下层真实\n5 | IntegrationNextDate + getDate + incrementDate | 驱动可去掉；整体真实\n\n一个可行顺序：isLeap → getDate → lastDayOfMonth → incrementDate → IntegrationNextDate。叶子节点的先后、getDate 的接入时机可调整；只要下层先于上层，顺序不唯一。\n\n【4. 结论与常见扣分】\n\n自顶向下用桩，自底向上用驱动；两者都先做组件测试。注意：箭头表示“上层调用下层”，不是“先集成谁”；广度优先也不是“先测完所有叶子”，而是“先集成同一层直属模块”。答题要写清“每步替换了哪个桩/驱动”。",
    "url": "",
    "knowledgeTitle": "自顶向下广度优先集成",
    "knowledge": "评分点：明确箭头方向是“调用者→被调用者”；root 是 integrationNextDate，叶子是 getDate、isLeap；初始用桩代替未完成子模块；先 root，再第 1 层 getDate、incrementDate，再第 2 层 lastDayOfMonth，再第 3 层 isLeap；每步只替换当前层模块并回归已通过流程。自顶向下主要用桩，驱动用于自底向上；回归测试确认新增真实模块不破坏已有接口和行为。",
    "formula": ""
  },
  {
    "id": "QA-C08",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "拓展练习",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【拓展·策略】二手交易平台",
    "question": "某团队开发“校园二手交易平台”，包含注册登录、商品发布/搜索、聊天、下单、支付、评价、订单取消等模块；采用 2 周迭代，需求变化较多，支付和订单是高风险模块。请为该平台制定测试策略：选模型、分级别、选类型、选设计方法，并给出自动化与进入/退出准则建议。",
    "answer": "W/H 混合：W 做评审基线、H 做独立并发、X 补迭代探索；四级+功能/性能/安全/兼容/变更；高风险支付/订单用状态/决策表/白盒。",
    "explanation": "【1. 质量目标与风险】\n\n• 业务目标：交易能完成、资金/订单不出错、商品信息可信、用户隐私安全。\n\n• 高风险：支付、订单状态、重复提交、超卖/重复购买、权限绕过、聊天敏感信息、图片上传。\n\n• 质量属性：功能正确、性能（搜索/支付）、安全（登录/支付/隐私）、兼容（H5/小程序）、易用、可维护。\n\n【2. 模型】\n\n以W 模型做需求/设计评审的基线，同时引入H 模型的“测试独立、并发准备、就绪即执行”思想；迭代内用X 模型/探索性测试补充快速变化的界面与业务规则。理由：项目是迭代交付，纯 V/W 太串行；但支付/订单需要独立、严格的测试准备和回归，不能完全“边写边测”。\n\n【3. 级别、类型与设计方法】\n\n级别 | 重点 | 设计方法/类型\n组件 | 登录、价格计算、订单状态、支付适配、搜索过滤等函数/类。 | 等价类/边界值、判定表；关键支付/订单代码做语句/判定/条件覆盖。\n集成 | 登录→商品→下单→支付→订单；支付回调/消息通知；模块接口和数据一致性。 | 自底向上+自顶向下混合；接口测试、数据库事务、消息/回调幂等。\n系统 | 端到端功能、性能、安全、兼容、异常恢复。 | 用例/场景、状态转换、决策表；性能/安全/兼容专项。\n验收 | 学生/卖家/运营的真实任务；UAT、Beta。 | 真实用户场景、Alpha/Beta；合同/法规（隐私、支付）。\n\n类型 | 怎么测（方法/工具）\n功能 | 等价类、边界值、判定表、场景；支付/订单用状态机；搜索用组合/关键词边界。\n性能 | 搜索/首页/支付并发；负载/压力/可靠性；监控响应、吞吐、错误率、资源。\n安全 | 登录爆破/会话/越权；支付篡改/重放；文件上传；敏感信息；依赖漏洞扫描。\n兼容/易用 | 浏览器/小程序/分辨率；键盘/读屏；错误提示与恢复。\n变更 | 每个迭代做冒烟+回归；支付/订单核心用例纳入自动回归。\n\n【4. 自动化与 CI】\n\nJUnit 5 做组件/接口测试；按“等价类/边界/状态”生成参数化数据；API 层做订单/支付集成测试；UI 自动化只覆盖高频稳定主流程（登录、搜索、下单、支付成功/失败）；每次提交跑单元/接口，合并前跑冒烟，夜间跑回归；Allure 汇集报告。性能/安全用专门工具，按发布前节奏执行。\n\n【5. 进入/退出准则与度量】\n\n• 进入：需求/设计评审通过，接口契约稳定，测试环境/数据可用，冒烟通过。\n\n• 退出：高风险用例全覆盖，P0/P1 缺陷清零或有可接受绕行方案，回归通过率达到约定值，性能/安全达到门限，遗留风险经评审接受。\n\n• 度量：需求/风险覆盖率、用例通过率、缺陷密度/逃逸率、自动化通过率/稳定性、平均修复时间、性能指标。\n\n结论：用 W/H 混合保证“测试前置+独立回归”，用场景/状态/判定表打业务，用白盒保护支付/订单，用自动化保护高频回归；模型不是目的，风险覆盖才是。",
    "url": "",
    "knowledgeTitle": "测试策略选择",
    "knowledge": "先选模型、级别和类型，再按风险选设计方法：等价类/边界、决策表、状态/场景、白盒覆盖；高风险模块加自动化回归。",
    "formula": "模型→级别→类型→方法→工具/自动化"
  },
  {
    "id": "QA-C09",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "综合应用",
    "sourceDetail": "第3章 软件全面质量管理 · 【综合】质量改进",
    "question": "某软件团队现有流程运行多年，但缺陷密度高、返工多、客户投诉不断，问题反复出现。请用全面质量管理/六西格玛/PDCA 给出改进方案；说明为什么选 DMAIC 或 DFSS，如何度量、如何防止反弹。",
    "answer": "现有流程用 DMAIC；PDCA 闭环；零缺陷提供态度/目标，六西格玛提供统计工具；DFSS 只在重新设计时用。",
    "explanation": "【1. 先判断：用 DMAIC 还是 DFSS？】\n\n这是现有流程的重复性质量问题，应优先用 DMAIC（界定—测量—分析—改进—控制）；DFSS 用于新产品/新流程的早期设计或彻底再造，不是“现有流程的日常改善工具”。如果分析后发现流程架构本身必须重做，再另立 DFSS 项目，用 QFD/DOE/TRIZ 做新设计。\n\n【2. DMAIC 方案】\n\n阶段 | 本案例要做的事 | 产物/度量\nD 界定 | 用数据描述问题：缺陷密度、返工工时、客户投诉、交付延期；明确范围（需求/设计/编码/测试/发布），设定目标和责任人。 | 问题陈述、目标、流程图、项目章程\nM 测量 | 建立缺陷分类/严重度；测量当前 DPMO 或缺陷密度、评审发现率、测试逃逸率、需求变更率；检查测量系统一致性。 | 基线、数据表、测量系统分析\nA 分析 | 鱼骨图/帕累托找主因；分层分析：需求不清、评审形式化、测试覆盖不足、环境不一致、回归不充分、缺陷修复无根因分析等；用数据验证根因。 | 帕累托图、因果图、假设检验、根因清单\nI 改进 | 需求可测试性检查表；评审“入口/出口准则”；关键模块增加覆盖门禁；建立单元/接口/回归自动化；缺陷根因分析 CAPA；统一环境和版本；试点后推广。 | 改进方案、试点数据、对比结果\nC 控制 | 把有效做法写进标准/模板/检查表；用控制图/度量看板监控；定期审计；责任到人；未解决问题进入下一轮 PDCA。 | 控制计划、标准、监控报表\n\n【3. PDCA 与零缺陷/六西格玛的配合】\n\n• PDCA：每个改进项目都按“计划—执行—检查—行动”闭环；大环套小环，持续阶梯上升。\n\n• 六西格玛：用 DPMO、过程能力、统计方法减少波动；避免只靠“多测一遍”。\n\n• 零缺陷：树立“第一次做对”的准则，强调预防和每个人都对工作质量负责；但要用 DMAIC 的数据和工具把“态度”落到流程上。\n\n• 角色：管理委员会定方向/资源；执行负责人协调；黑带/绿带负责项目和培训；一线员工参与。\n\n【4. 如何防止反弹】\n\n把改进固化为标准作业/模板/检查表/自动化门禁；建立度量看板和预警阈值；用控制图或趋势图区分普通波动与异常；定期 SQA 审计；更新培训与认证；每次变更后回归验证。改进不是“写一份报告”，而是“标准 + 监控 + 责任 + 下一轮”。\n\n【5. 结论】\n\n先用 DMAIC 找到少数关键根因，用 PDCA 做闭环；零缺陷提供目标和行为准则，六西格玛提供数据和工具。只有确认现有流程无法通过改进达到目标时，才用 DFSS 重新设计。",
    "url": "",
    "knowledgeTitle": "TQM/PDCA/DMAIC 综合应用",
    "knowledge": "参考：TQM 强调全员全过程，不能只处罚个人。D：定义缺陷类型、影响、范围、目标，如线上计算错误率降低等，分值应基于实际数据；M：统计需求变更、计算规则、边界、评审、覆盖率和缺陷逃逸率；A：用流程和数据分析是需求规则不清、日期/金额边界漏测、开发与测试信息割裂还是工具问题；I：统一计算规格、建立边界与组合测试、代码评审、自动化回归、风险门禁、培训和问题闭环；C：建立 SPC/控制图或缺陷趋势、审计、回归、CAPA 跟踪，把有效措施写入模板和标准。PDCA 用于小步试验后推广，DMAIC 用于贯穿问题解决。若问题存在于现有流程，优先 DMAIC；若团队同时开发全新的计算平台，需从需求、架构和过程设计固有质量，则用 DFSS，结合顾客声音、QFD、DOE、FMEA。最终通过数据验证改进效果并把经验标准化。",
    "formula": "PDCA；DMAIC；DFSS"
  },
  {
    "id": "QA-C10",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "实验",
    "sourceDetail": "第11章 软件自动化测试及其案例 · 【实验】JUnit 5 + Allure + CI",
    "question": "以 PreviousDay 为例，说明如何设计 JUnit 5 测试、生成 Allure 报告并接入持续集成；同时说明如何审校 AI 生成的测试代码。",
    "answer": "JUnit 5 参数化+异常断言；Allure/Maven；CI 门禁；AI 初稿检查版本/API/预期/覆盖/独立性并运行。",
    "explanation": "【1. 测试设计】\n\n先按等价类/边界值/错误推测列出：普通日期、月初跨月、闰年 3 月 1 日、闰日、年初跨年、月末、世纪年 1900/2000、非法日期、非法月份、非法格式。再把稳定数据做成参数化用例，异常抛掷用独立用例。\n\n用例 | 输入 | 预期\n普通 | 2023,5,10 | 2023-05-09\n月初 | 2023,3,1 | 2023-02-28\n闰年 3 月 1 日 | 2024,3,1 | 2024-02-29\n闰日 | 2024,2,29 | 2024-02-28\n年初 | 2023,1,1 | 2022-12-31\n世纪年非闰 | 1900,3,1 | 1900-02-28\n非法日期 | 2023,2,30 | 抛 IllegalArgumentException\n\n【2. JUnit 5 骨架】\n\n@ParameterizedTest(name = \"{0}-{1}-{2} → {3}\")\n@CsvSource({\n  \"2023,5,10,2023-05-09\",\n  \"2023,3,1,2023-02-28\",\n  \"2024,3,1,2024-02-29\",\n  \"2024,2,29,2024-02-28\",\n  \"2023,1,1,2022-12-31\"\n})\nvoid testPreviousDay(int y, int m, int d, String expected) {\n    assertEquals(expected, PreviousDay.previousDay(y, m, d));\n}\n\n@Test\nvoid testInvalidDate() {\n    assertThrows(IllegalArgumentException.class,\n        () -> PreviousDay.previousDay(2023, 2, 30));\n}\n\n断言顺序：assertEquals(expected, actual)；异常用 assertThrows。状态型业务（如售票机余额/找零）不要每个测试都新建对象，否则会漏掉“第一次能找到零钱、第二次不能”的状态依赖。\n\n【3. Allure 与 Maven】\n\nmvn clean test\nallure serve target/allure-results\nallure generate target/allure-results -o target/allure-report --clean\n\n测试类加 @DisplayName、@Feature、@Story 等注解，报告可读性更好。检查报告：用例数、通过/失败/跳过、失败断言、日志/附件、耗时、是否有重跑。\n\n【4. 持续集成】\n\n流水线：检出代码 → 编译 → 静态检查/依赖扫描 → 单元测试 → 集成/接口测试 → 生成 Allure 报告 → 质量门禁（失败数/覆盖率/严重漏洞）→ 部署测试环境 → 通知。任何一步失败阻断合并；主分支保持可构建、可回滚。\n\n【5. 审校 AI 生成的测试】\n\n• 框架版本/包名/API、预期值是否独立正确；\n\n• 是否覆盖正常、边界、异常、状态；\n\n• 断言是否正确、用例是否独立/可重复；\n\n• 实际运行，查看失败/覆盖/变异，人工补关键场景。",
    "url": "",
    "knowledgeTitle": "JUnit 参数化、Allure、AI 评测与 CI",
    "knowledge": "JUnit 5 用 @ParameterizedTest + @CsvSource/@MethodSource 管理不同数据与连续状态；异常用 assertThrows。执行 mvn clean test 生成结果，再用 Allure 生成报告；CI 做检出、构建、静态检查、测试、门禁和通知。审 AI 测试：版本/包名/API、预期值、覆盖、独立性、断言，并实际运行。",
    "formula": "mvn clean test → allure-results → Allure 静态报告"
  },
  {
    "id": "QA-R01",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】边界口径",
    "question": "某系统要求年龄为 18～60 岁的整数。按“一般边界值（只测有效域内侧）”口径，n=1 时应优先取（　）。\nA. 17、18、39、60、61\nB. 18、19、39、59、60\nC. 18、39、60\nD. 17、61",
    "answer": "B",
    "explanation": "一般边界值取 min、min+1、nominal、max−1、max：18、19、39、59、60。A 是课件口径的“二值（边界+越界）”，C 缺少内侧相邻值，D 只有越界。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "一般边界值取 min、min+1、nominal、max−1、max：18、19、39、59、60。A 是课件口径的“二值（边界+越界）”，C 缺少内侧相邻值，D 只有越界。",
    "formula": "一般：4n+1；健壮：6n+1；PPT 二值：边界+越界（4n+1）；三值：内侧+边界+外侧（6n+1）"
  },
  {
    "id": "QA-R02",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】边界口径",
    "question": "仍按年龄 18～60 岁的整数，若按本课 PPT 的“二值边界（边界+越界）”口径，应取（　）。\nA. 17、18、39、60、61\nB. 18、19、39、59、60\nC. 17、18、19、39、59、60、61\nD. 18、60",
    "answer": "A",
    "explanation": "课件“二值”取边界和刚越界的值：下界 17、18，上界 60、61，再加基准 39。B 是“一般边界”；C 是“三值/健壮边界”。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "课件“二值”取边界和刚越界的值：下界 17、18，上界 60、61，再加基准 39。B 是“一般边界”；C 是“三值/健壮边界”。",
    "formula": "一般：4n+1；健壮：6n+1；PPT 二值：边界+越界（4n+1）；三值：内侧+边界+外侧（6n+1）"
  },
  {
    "id": "QA-R03",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】决策表",
    "question": "某决策表有 4 个二值条件、每个条件都独立取 Y/N，其初始规则数为（　）。\nA. 4\nB. 8\nC. 16\nD. 32",
    "answer": "C",
    "explanation": "n 个二值条件初始有 2ⁿ 条规则；n=4 时为 2⁴=16。之后才删除不可行/矛盾组合并合并规则。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "n 个二值条件初始有 2ⁿ 条规则；n=4 时为 2⁴=16。之后才删除不可行/矛盾组合并合并规则。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-R04",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】数据流",
    "question": "关于变量 x 的 dc-path，正确的是（　）。\nA. 路径上不能出现任何变量的重定义\nB. 从 x 的定义到使用，途中不能再有 x 的其他定义\nC. 只要最终到达使用点就是 dc-path\nD. dc-path 只适用于循环结构",
    "answer": "B",
    "explanation": "dc-path 比 du-path 多一个条件：除起点外，途中不能出现同一变量 x 的定义。其他变量被重定义不影响。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "dc-path 比 du-path 多一个条件：除起点外，途中不能出现同一变量 x 的定义。其他变量被重定义不影响。",
    "formula": ""
  },
  {
    "id": "QA-R05",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "知识点强化",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【知识点强化】测试模型",
    "question": "测试过程独立、与其他流程并发，某个测试点准备就绪即可从准备转入执行的模型是（　）。\nA. V 模型\nB. W 模型\nC. H 模型\nD. 前置测试模型",
    "answer": "C",
    "explanation": "H 模型强调测试独立、并发、按就绪点启动；V/W 仍是串行开发视角，X 强调动态迭代和探索性，前置强调测试前移。",
    "url": "",
    "knowledgeTitle": "V/W/H/X 测试模型",
    "knowledge": "H 模型强调测试独立、并发、按就绪点启动；V/W 仍是串行开发视角，X 强调动态迭代和探索性，前置强调测试前移。",
    "formula": "V=串行；W=双 V 并行；H=独立并发/就绪点；X=迭代探索；前置=测试前移"
  },
  {
    "id": "QA-R06",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "知识点强化",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【知识点强化】性能测试",
    "question": "让系统在其能忍受的压力极限范围内连续运行，重点找处理极限、为调优提供依据的测试是（　）。\nA. 压力测试\nB. 负载测试\nC. 可靠性测试\nD. 大数据量测试",
    "answer": "B",
    "explanation": "负载测试强调在极限附近持续运行、找处理极限；压力测试强调不断加压直到压垮；可靠性强调一段时间内稳定性。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "负载测试强调在极限附近持续运行、找处理极限；压力测试强调不断加压直到压垮；可靠性强调一段时间内稳定性。",
    "formula": ""
  },
  {
    "id": "QA-R07",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "知识点强化",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【知识点强化】变更测试",
    "question": "缺陷修复后，在最新版本上重跑之前失败的用例，并检查未修改模块是否受影响，应组合使用（　）。\nA. 确认测试 + 回归测试\nB. 压力测试 + 负载测试\nC. Alpha + Beta\nD. 单元测试 + 静态分析",
    "answer": "A",
    "explanation": "确认测试验证缺陷是否修好；回归测试检查修改/升级是否给未修改部分带来副作用。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "确认测试验证缺陷是否修好；回归测试检查修改/升级是否给未修改部分带来副作用。",
    "formula": ""
  },
  {
    "id": "QA-R08",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "知识点强化",
    "sourceDetail": "第3章 软件全面质量管理 · 【知识点强化】DFSS",
    "question": "DFSS 的核心应用时机是（　）。\nA. 现有流程稳定运行后，专门用来消除波动\nB. 产品/流程的早期设计阶段，在设计时就把质量做进去\nC. 只用于产品发布后的客户投诉处理\nD. 只用于财务核算",
    "answer": "B",
    "explanation": "DFSS 用于新产品、新服务、新流程的早期设计或旧流程再造；现有流程的日常改进用 DMAIC。",
    "url": "",
    "knowledgeTitle": "DFSS 与质量功能展开",
    "knowledge": "DFSS 用于新产品、新服务、新流程的早期设计或旧流程再造；现有流程的日常改进用 DMAIC。",
    "formula": "QFD=需求→特性；DOE=试验找参数；TRIZ=40 条原则"
  },
  {
    "id": "QA-R09",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "知识点强化",
    "sourceDetail": "第4章 软件质量保证 · 【知识点强化】CAPA",
    "question": "针对“潜在”不合格的原因采取措施，防止其发生，属于（　）。\nA. 返工/返修\nB. 纠正措施\nC. 预防措施\nD. 确认测试",
    "answer": "C",
    "explanation": "纠正措施针对已发生问题的根因，防止再发；预防措施针对潜在问题的原因，防止发生；返工只是处理已发现的不合格。",
    "url": "",
    "knowledgeTitle": "纠正与预防措施 CAPA",
    "knowledge": "纠正措施针对已发生问题的根因，防止再发；预防措施针对潜在问题的原因，防止发生；返工只是处理已发现的不合格。",
    "formula": ""
  },
  {
    "id": "QA-R10",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 10,
    "chapterLabel": "第10章 软件测试工具",
    "source": "知识点强化",
    "sourceDetail": "第10章 软件测试工具 · 【知识点强化】测试工具",
    "question": "下列属于测试管理工具典型功能的是（　）。\nA. 管理测试计划、用例、执行结果与缺陷跟踪\nB. 只负责生成系统负载\nC. 只负责编译源代码\nD. 只负责代码风格美化",
    "answer": "A",
    "explanation": "测试管理工具管计划、需求/用例、执行结果、缺陷和报告；生成负载是性能工具，编译/格式化是开发/构建工具。",
    "url": "",
    "knowledgeTitle": "测试工具与自动化",
    "knowledge": "测试管理工具管计划、需求/用例、执行结果、缺陷和报告；生成负载是性能工具，编译/格式化是开发/构建工具。",
    "formula": "管理工具≠执行工具；自动化≠自动生成用例"
  },
  {
    "id": "QA-R11",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】等价类与边界",
    "question": "关于等价类与边界值，正确的有（　）。\nA. 有效类从每个类取代表值\nB. 每个无效类通常单独一条用例\nC. 对有序等价类应补边界值\nD. 一般边界约 4n+1 条，健壮边界约 6n+1 条\nE. 边界值可以完全替代等价类",
    "answer": "ABCD",
    "explanation": "等价类负责缩减输入，边界值负责边界附近；二者互补。E 错：边界值不能替代等价类对输入域的划分。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "等价类负责缩减输入，边界值负责边界附近；二者互补。E 错：边界值不能替代等价类对输入域的划分。",
    "formula": ""
  },
  {
    "id": "QA-R12",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】状态与场景",
    "question": "关于状态转换与用例/场景，正确的有（　）。\nA. 状态测试用例应写前置状态、触发事件、期望输出和结束状态\nB. 状态覆盖要求每个状态至少到达一次、每条可达转换至少执行一次\nC. 场景法最小覆盖要求每个基本流和每个备选/异常流至少一条\nD. 探索性测试就是没有计划的随意点击\nE. 订单、登录、支付等历史状态影响结果的场景适合状态/场景测试",
    "answer": "ABCE",
    "explanation": "D 错：探索性测试应有测试章程、时间盒、探索目标和记录，不是随意点击。",
    "url": "",
    "knowledgeTitle": "基于状态的测试",
    "knowledge": "D 错：探索性测试应有测试章程、时间盒、探索目标和记录，不是随意点击。",
    "formula": ""
  },
  {
    "id": "QA-R13",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "知识点强化",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【知识点强化】级别与集成",
    "question": "关于测试级别与集成，正确的有（　）。\nA. 组件测试可用驱动和桩\nB. 集成测试只测功能，不测接口\nC. 自顶向下集成主要用桩\nD. 自底向上集成主要用驱动\nE. 系统测试以系统需求为依据，验证端到端功能和非功能需求",
    "answer": "ACDE",
    "explanation": "B 错：集成测试重点正是接口、数据传递、调用时序、全局数据和误差累积。",
    "url": "",
    "knowledgeTitle": "四个测试级别",
    "knowledge": "B 错：集成测试重点正是接口、数据传递、调用时序、全局数据和误差累积。",
    "formula": ""
  },
  {
    "id": "QA-R14",
    "category": "选择",
    "subtype": "多选",
    "score": 2,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "知识点强化",
    "sourceDetail": "第4章 软件质量保证 · 【知识点强化】SQA 活动",
    "question": "关于 SQA、V&V 与 CAPA，正确的有（　）。\nA. 软件评审、验证与确认、纠正与预防措施属于 SQA 主要活动\nB. CAPA 的目的主要是处罚责任人\nC. 纠正措施针对已发生问题的根因，防止再发生\nD. 预防措施针对潜在问题的原因，防止发生\nE. SQA 只负责产品测试，不关心过程",
    "answer": "ACD",
    "explanation": "B 错：CAPA 不是处罚，而是找根因、制定并跟踪措施；E 错：SQA 关注过程评价与改进，测试只是 QC 的一部分。",
    "url": "",
    "knowledgeTitle": "SQA 活动",
    "knowledge": "B 错：CAPA 不是处罚，而是找根因、制定并跟踪措施；E 错：SQA 关注过程评价与改进，测试只是 QC 的一部分。",
    "formula": ""
  },
  {
    "id": "QA-R15",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】决策表公式",
    "question": "决策表有 n 个二值条件时，初始规则数为________；简化合并时，若某条件取 Y/N 都不影响动作，该条件项写________。",
    "answer": "(1) 2^n；(2) —",
    "explanation": "初始 2ⁿ 条规则；合并“无关条件”用“—”，但只有动作相同才可合并。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "初始 2ⁿ 条规则；合并“无关条件”用“—”，但只有动作相同才可合并。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "QA-R16",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 2,
    "chapterLabel": "第2章 软件质量标准",
    "source": "知识点强化",
    "sourceDetail": "第2章 软件质量标准 · 【知识点强化】CMMI",
    "question": "CMMI 连续式表示法中，过程域能力等级 0～5 依次为：不完整、________、________、已定义、量化管理、持续优化。",
    "answer": "(1) 已执行；(2) 已管理",
    "explanation": "连续式 0～5：不完整 → 已执行 → 已管理 → 已定义 → 量化管理 → 持续优化。",
    "url": "",
    "knowledgeTitle": "CMMI 五级与表示法",
    "knowledge": "连续式 0～5：不完整 → 已执行 → 已管理 → 已定义 → 量化管理 → 持续优化。",
    "formula": "阶段式 1～5；连续式 0～5；CMMI≠CMM"
  },
  {
    "id": "QA-R17",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "知识点强化",
    "sourceDetail": "第8章 软件测试设计技术 · 【知识点强化】边界辨析",
    "question": "说明一般边界值、健壮边界值和本课 PPT 的“二值边界”有什么区别，并用输入域 1～100 各举一组取值。",
    "answer": "一般边界取有效内侧 4n+1；健壮内外都取 6n+1；PPT 二值取边界+越界 4n+1；公式同但取点不同。",
    "explanation": "【区别】\n\n• 一般边界：只取有效域内侧的相邻值，n 个变量约 4n+1 条；1～100 时取 1、2、50、99、100。\n\n• 健壮边界：把内侧、边界、外侧都取，约 6n+1 条；1～100 时取 0、1、2、50、99、100、101。\n\n• 本课 PPT 的“二值”：取边界和刚越界的值，不是取内侧相邻值；1～100 时取 0、1、50、100、101。它和“一般边界”数量同为 4n+1，但取点位置不同。\n\n【结论】\n\n三者都是对“边界附近”的取点策略，数量公式相同不等于取点相同。答题先看题目口径：写“一般/健壮”还是“二值/三值”，再决定取内侧还是外侧；高风险时用更充分的健壮/三值边界。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "一般边界取有效域内侧：min、min+、nominal、max-、max；健壮边界把内侧、边界、外侧都取。PPT 的“二值”取边界和刚越界值，“三值”取内侧、边界、外侧。公式都是低强度约 4n+1、高强度约 6n+1，但取点口径要看题目。",
    "formula": "一般：4n+1；健壮：6n+1；PPT 二值：边界+越界（4n+1）；三值：内侧+边界+外侧（6n+1）"
  },
  {
    "id": "QA-R18",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 7,
    "chapterLabel": "第7章 软件静态测试技术",
    "source": "知识点强化",
    "sourceDetail": "第7章 软件静态测试技术 · 【知识点强化】正式评审",
    "question": "正式评审有哪四种常见类型？为什么在审查（Inspection）中作者不能担任评审组长或记录员？",
    "answer": "四种评审：非正式、走查、技术评审、审查；审查中作者不能当组长/记录员以保证独立客观。",
    "explanation": "【四种类型】\n\n• 非正式评审：不遵循正式过程，如结对检查，轻量快速；\n\n• 走查：由作者主持，指定记录员，作者讲解、大家跟随检查；\n\n• 技术评审：可由非作者主持人主持，会前准备，必要时开评审会；\n\n• 审查：最正式，有明确角色、检查表、入口/出口准则和评审报告。\n\n【作者为什么不能担任组长/记录员】\n\n审查的核心是独立、客观地发现缺陷。作者对自己的工作产品有天然视角和情感投入，既当组长又当记录员会削弱独立性和客观性，也可能过滤/弱化对自己不利的问题。因此审查要求作者不能担任评审组长或记录员，讨论和修改仍由作者参与/确认。",
    "url": "",
    "knowledgeTitle": "正式评审类型与角色",
    "knowledge": "正式审查要求明确角色和独立性，作者不能担任评审组长或记录员。",
    "formula": ""
  },
  {
    "id": "QA-R19",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "知识点强化",
    "sourceDetail": "第6章 软件生命周期中的测试 · 【知识点强化】模型选择",
    "question": "某项目采用 2 周迭代，需求变化频繁，但测试团队相对独立，希望尽早准备、按就绪点执行，并保留需求和设计评审。请选择测试模型并说明理由。",
    "answer": "以 H 为主，W 做需求/设计评审，X 补迭代探索；V/W 串行不适应频繁变更，H 支持独立准备和就绪点。",
    "explanation": "【选择】\n\n建议以 H 模型 为主，保留 W 模型 的需求/设计评审基线，迭代内用 X 模型/探索性测试 补充快速变化的部分；不宜只用 V/W 串行模型。\n\n【理由】\n\n• 2 周迭代、需求频繁变化：V/W 的串行和文档依赖会拖慢反馈，需 H 的并发、就绪点、分层次迭代；\n\n• 测试团队独立、希望尽早准备：H 模型允许测试独立准备、按就绪点执行；\n\n• 仍要需求和设计评审：用 W 模型的思想把评审前移，保证每个交付物被检查；\n\n• 迭代内细节不稳定：用 X/探索性测试补快速反馈，但不能替代正式回归。\n\n结论：模型可以组合，关键是根据项目风险、需求稳定性和测试独立性选择，而不是背一个模型名称。",
    "url": "",
    "knowledgeTitle": "软件测试模型比较",
    "knowledge": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "formula": ""
  },
  {
    "id": "QA-R20",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "知识点强化",
    "sourceDetail": "第5章 软件测试基础 · 【知识点强化】测试过程",
    "question": "测试过程七个活动组是什么？一条测试用例至少应包含哪些要素？",
    "answer": "七活动组：计划监控、分析、设计、实施、执行、评估报告、结束；用例最少输入/步骤+预期结果。",
    "explanation": "【七个活动组】\n\n测试计划和监控、测试分析、测试设计、测试实施、测试执行、测试评估和报告、测试结束。\n\n【测试用例要素】\n\n• 用例编号/标题；\n\n• 前置条件（环境、数据、状态）；\n\n• 测试步骤和输入数据；\n\n• 预期结果（输出、界面、数据/状态变化）；\n\n• 优先级/类型/覆盖目标；\n\n• 实际结果与结论（执行后填写）。\n\n结论：测试用例至少要有“输入/步骤 + 预期结果”，否则无法判断通过还是失败；测试过程也不只是执行，还包括计划、分析、设计、实施、评估和结束。",
    "url": "",
    "knowledgeTitle": "测试过程与测试用例",
    "knowledge": "测试过程七活动组：计划监控、分析、设计、实施、执行、评估报告、结束。测试用例至少要有输入/步骤和预期结果，最好写前置条件、优先级、覆盖目标和实际结果。",
    "formula": "7 个活动组；用例=输入/步骤+预期"
  }
];

window.QUALITY_ASSURANCE_KNOWLEDGE_CARDS = [
  {
    "title": "白盒测试别名",
    "explanation": "白盒测试基于内部结构、控制流和数据流设计用例，又称结构测试或逻辑驱动测试。黑盒测试常称功能测试或数据驱动测试。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "一般边界值与健壮边界值",
    "explanation": "一般边界取有效域内侧：min、min+、nominal、max-、max；健壮边界把内侧、边界、外侧都取。PPT 的“二值”取边界和刚越界值，“三值”取内侧、边界、外侧。公式都是低强度约 4n+1、高强度约 6n+1，但取点口径要看题目。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "一般：4n+1；健壮：6n+1",
      "PPT 二值：边界+越界（4n+1）；三值：内侧+边界+外侧（6n+1）"
    ],
    "count": 4,
    "questionTypes": [
      "选择",
      "填空",
      "简答"
    ]
  },
  {
    "title": "决策表测试",
    "explanation": "决策表把条件、动作和规则放在同一张表中，适合检查多种条件组合、遗漏和矛盾。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "n 个二值条件初始规则数=2^n"
    ],
    "count": 6,
    "questionTypes": [
      "选择",
      "填空",
      "综合"
    ]
  },
  {
    "title": "判定覆盖与条件覆盖",
    "explanation": "判定覆盖又称分支覆盖，只要求判定整体 T/F 各至少一次，不要求内部每个原子条件各自 T/F。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "判断"
    ]
  },
  {
    "title": "条件组合覆盖",
    "explanation": "t 个独立二值条件有 2^t 种组合，3 个条件为 2^3=8 种，但要剔除逻辑上不可行的组合。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "组合数=2^t"
    ],
    "count": 1,
    "questionTypes": [
      "判断"
    ]
  },
  {
    "title": "定义清除路径 dc-path",
    "explanation": "定义清除路径是相对于某一个变量的定义与使用而言的，其他变量是否变化不影响；同名变量中间重定义才使路径不再是 dc-path。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 3,
    "questionTypes": [
      "选择",
      "填空",
      "判断"
    ]
  },
  {
    "title": "基于状态的测试",
    "explanation": "当前结果依赖历史状态时应建状态图并连续操作，每一步检查输出与结束状态。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 4,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "探索性测试",
    "explanation": "探索性测试有测试章程和时间盒，不是随意测试；执行结果会影响后续设计。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "McCabe 圈复杂度",
    "explanation": "V(G) 衡量控制流图的独立路径/逻辑复杂度：V(G)=E−N+2=P+1=区域数；它是基本路径集大小，不等同于全部可行路径数。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "V(G)=E−N+2=P+1=区域数"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "V/W/H/X 测试模型",
    "explanation": "V=瀑布扩展、编码为分界、级别对应；W=双 V、开发测试并行、测试前置；H=测试独立、并发、按就绪点执行；X=动态迭代、探索性；前置=计划/设计前置、每个交付物都测试。模型可组合，按项目规模、需求稳定性、风险和团队能力选择。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [
      "V=串行；W=双 V 并行；H=独立并发/就绪点；X=迭代探索；前置=测试前移"
    ],
    "count": 3,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "桩模块与驱动模块",
    "explanation": "桩模拟被调用的下层；驱动模拟调用被测模块的上层调用者。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [
      "自顶向下用桩；自底向上用驱动"
    ],
    "count": 4,
    "questionTypes": [
      "选择",
      "填空",
      "判断",
      "简答"
    ]
  },
  {
    "title": "压力测试与负载测试",
    "explanation": "压力测试强调不断加大的压力；负载测试在可承受极限附近连续运行，更强调持续时间和处理极限。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 4,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "确认测试与回归测试",
    "explanation": "回归测试检测变更引起的副作用；确认测试更侧重验证原缺陷已修复且原失败用例通过。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 5,
    "questionTypes": [
      "选择",
      "填空",
      "判断",
      "简答"
    ]
  },
  {
    "title": "Alpha 测试与 Beta 测试",
    "explanation": "Alpha 测试在开发方或受控场地；Beta 测试由用户在真实环境进行。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "PDCA 循环",
    "explanation": "PDCA=Plan 计划、Do 执行、Check 检查、Act 行动或处理。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "Plan-Do-Check-Act"
    ],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "DMAIC 与 DFSS",
    "explanation": "DMAIC 面向现有流程改善；DFSS 面向新产品和新流程设计。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "DMAIC=Define-Measure-Analyze-Improve-Control"
    ],
    "count": 2,
    "questionTypes": [
      "判断",
      "简答"
    ]
  },
  {
    "title": "六西格玛角色",
    "explanation": "黑带通常全职领导改进项目；绿带通常兼职；黑带大师是最高级统计专家，提供技术指导。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "DFSS 与质量功能展开",
    "explanation": "DFSS 在早期设计阶段用 QFD 把顾客需求转为工程特性，用 DOE 安排试验、找最佳参数，用 TRIZ（40 条发明原则）解决技术矛盾；三种方法综合应用，而不是只靠一种。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "QFD=需求→特性；DOE=试验找参数；TRIZ=40 条原则"
    ],
    "count": 2,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "ISO/IEC 25010 质量模型",
    "explanation": "准确性或功能正确性描述功能结果的正确程度，属于功能性。",
    "chapters": [
      "第1章 软件质量和软件测试概述"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "SQA 活动",
    "explanation": "SQA 主要活动包括评审、V&V、CAPA 和度量反馈，市场推广不是质量保证过程活动。",
    "chapters": [
      "第4章 软件质量保证"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "验证与确认 V&V",
    "explanation": "验证关注是否符合各阶段规定要求；确认关注是否满足用户真实用途和预期。",
    "chapters": [
      "第4章 软件质量保证"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "软件测试原则",
    "explanation": "七原则：测试说明缺陷存在而非不存在；穷尽测试不可能；测试尽早介入；缺陷群集；杀虫剂悖论；测试依赖情境；无缺陷谬论。测试不能证明软件无缺陷，也不等同于调试。",
    "chapters": [
      "第5章 软件测试基础"
    ],
    "formulas": [
      "7 条测试原则"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "正式评审类型与角色",
    "explanation": "正式审查要求明确角色和独立性，作者不能担任评审组长或记录员。",
    "chapters": [
      "第7章 软件静态测试技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "等价类划分",
    "explanation": "有效类验证规定功能，无效类验证异常处理。每次只放入一个无效输入，避免错误屏蔽。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 5,
    "questionTypes": [
      "选择",
      "填空",
      "判断"
    ]
  },
  {
    "title": "四个测试级别",
    "explanation": "组件验证单元，集成验证接口，系统验证整体，验收确认用户可接受。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "六西格玛 DMAIC",
    "explanation": "DMAIC 用数据改进现有流程，并在控制阶段固化成果。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "Define-Measure-Analyze-Improve-Control"
    ],
    "count": 2,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "六西格玛与 DPMO",
    "explanation": "每百万机会缺陷数 DPMO 常与西格玛水平对应，六西格玛约为 3.4 DPMO。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "6σ 约等于 3.4 DPMO"
    ],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "纠正与预防措施 CAPA",
    "explanation": "CAPA 用于纠正已发生问题和预防潜在问题，关键是消除根因并验证效果。",
    "chapters": [
      "第4章 软件质量保证"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "JUnit 5 断言",
    "explanation": "assertEquals(expected, actual) 预期值在前、实际值在后；assertTrue/assertFalse、assertNull/assertNotNull、assertSame（引用相同）与 assertEquals（值相等）意义不同；assertThrows 用于断言异常。",
    "chapters": [
      "第11章 软件自动化测试及其案例"
    ],
    "formulas": [
      "assertEquals(expected, actual)；assertThrows(...)"
    ],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "语句覆盖",
    "explanation": "语句覆盖要求每条可执行语句至少执行一次；它最弱，不保证每个判定都取 T/F，也不检查条件内部组合。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "语句覆盖=每条可执行语句至少一次"
    ],
    "count": 1,
    "questionTypes": [
      "判断"
    ]
  },
  {
    "title": "集成测试",
    "explanation": "模块内部主要是组件测试；集成测试重点是接口、协作、时序、全局数据和误差累积。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "零缺陷与六西格玛",
    "explanation": "零缺陷是质量文化和行动准则，六西格玛是数据驱动的改进方法体系。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "判断",
      "简答"
    ]
  },
  {
    "title": "SQA 组织与独立性",
    "explanation": "可采用独立部门、项目内 SQA 或独立 SQA 小组。关键是具备足够独立性并可客观报告，不一定是独立行政部门。",
    "chapters": [
      "第4章 软件质量保证"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "简答"
    ]
  },
  {
    "title": "静态测试与静态分析",
    "explanation": "静态分析可早期发现规范、控制流和数据流问题，但需要人工核实告警。",
    "chapters": [
      "第7章 软件静态测试技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "等价类与边界值综合设计",
    "explanation": "先按输入/输出划有效类与无效类；有效类一条尽量多覆盖，无效类一次只破坏一个类；再对有序数值区间补一般/健壮或 PPT 二值/三值边界，最后补异常、格式和组合。每题写出类别、代表数据、预期结果和覆盖的类。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "等价类=划分类+选代表；边界值=边界+内外相邻"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "白盒逻辑覆盖比较",
    "explanation": "评分点：五种覆盖定义准确；指出强度大致关系；指出语句覆盖不保证分支，条件覆盖不保证判定覆盖；条件组合覆盖不等于路径覆盖；说明复合条件和短路求值。可举 D=C1 AND C2：若输入总使 C1=False、C2 不执行，或数据表声称 C2 取真伪却没有实际求值，就不能据此认定覆盖；即使每个原子条件形式上都出现 T/F，某个复合判定整体仍可能只出现一种结果。必须按实际执行检查求值并补能产生相反整体结果的用例。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 4,
    "questionTypes": [
      "选择",
      "填空",
      "简答"
    ]
  },
  {
    "title": "数据流分析与定义清除路径",
    "explanation": "评分点：节点 1、5 是 max 的定义，节点 4 是 p-use，节点 7 是 c-use；节点 2、6 是 j 的定义，节点 3、4 是 p-use，节点 5 是 c-use。du-pair 为 (x,d,u)，dc-path 必须在目标使用前无 x 的其他定义。路径从 max 在节点 1 的定义出发，经过节点 5 又重定义 max，再到下一轮节点 4，使用已不是节点 1 的值，所以不满足；若只判断 5→6→3→4 这一小段，则对该定义可为 dc-path。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "dc-path 条件：从定义到使用之间无该变量的其他定义"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "综合"
    ]
  },
  {
    "title": "软件测试模型比较",
    "explanation": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "自顶向下广度优先集成",
    "explanation": "评分点：明确箭头方向是“调用者→被调用者”；root 是 integrationNextDate，叶子是 getDate、isLeap；初始用桩代替未完成子模块；先 root，再第 1 层 getDate、incrementDate，再第 2 层 lastDayOfMonth，再第 3 层 isLeap；每步只替换当前层模块并回归已通过流程。自顶向下主要用桩，驱动用于自底向上；回归测试确认新增真实模块不破坏已有接口和行为。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "质量改进方法体系",
    "explanation": "评分点：TQM 以顾客为中心、全员参与、全过程改进和数据/统计方法；零缺陷是文化与工作准则；六西格玛既是质量尺度、工具体系也是经营策略，约 3.4 DPMO；DMAIC 五阶段；DFSS 面向新设计，强调顾客声音、QFD、DOE、稳健设计、FMEA 等。区别：理念 vs 方法、改进现有流程 vs 新设计；联系：都以满足顾客和预防缺陷为目标，可在 PDCA 持续改进体系中结合。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "PDCA；DMAIC；DFSS"
    ],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "状态测试与场景测试综合",
    "explanation": "状态测试写前置状态，触发事件，期望动作/输出，结束状态；覆盖每个状态、每条可达转换和典型异常序列。场景测试以基本流为主线，每个备选/异常流至少一条，特别关注取消、超时、重试、重复提交和返回后的状态。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "当前状态 + 事件 → 输出 + 下一状态"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "综合"
    ]
  },
  {
    "title": "白盒覆盖综合计算",
    "explanation": "C1:A>1、C2:B==0、C3:A==2、C4:X>1；D1=C1∧C2，D2=C3∨C4。语句覆盖 TC1；判定/条件覆盖 TC1、TC3；条件组合 TC1、TC5、TC4、TC3；路径覆盖 TC1、TC6、TC4、TC3。条件组合覆盖不等于所有路径，严格路径覆盖要补 D1=T、D2=F 的 TC6。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "C1:A>1；C2:B==0；C3:A==2；C4:X>1",
      "V(G)=3；路径覆盖 4 条"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "TQM/PDCA/DMAIC 综合应用",
    "explanation": "参考：TQM 强调全员全过程，不能只处罚个人。D：定义缺陷类型、影响、范围、目标，如线上计算错误率降低等，分值应基于实际数据；M：统计需求变更、计算规则、边界、评审、覆盖率和缺陷逃逸率；A：用流程和数据分析是需求规则不清、日期/金额边界漏测、开发与测试信息割裂还是工具问题；I：统一计算规格、建立边界与组合测试、代码评审、自动化回归、风险门禁、培训和问题闭环；C：建立 SPC/控制图或缺陷趋势、审计、回归、CAPA 跟踪，把有效措施写入模板和标准。PDCA 用于小步试验后推广，DMAIC 用于贯穿问题解决。若问题存在于现有流程，优先 DMAIC；若团队同时开发全新的计算平台，需从需求、架构和过程设计固有质量，则用 DFSS，结合顾客声音、QFD、DOE、FMEA。最终通过数据验证改进效果并把经验标准化。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "PDCA；DMAIC；DFSS"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "JUnit 参数化、Allure、AI 评测与 CI",
    "explanation": "JUnit 5 用 @ParameterizedTest + @CsvSource/@MethodSource 管理不同数据与连续状态；异常用 assertThrows。执行 mvn clean test 生成结果，再用 Allure 生成报告；CI 做检出、构建、静态检查、测试、门禁和通知。审 AI 测试：版本/包名/API、预期值、覆盖、独立性、断言，并实际运行。",
    "chapters": [
      "第11章 软件自动化测试及其案例"
    ],
    "formulas": [
      "mvn clean test → allure-results → Allure 静态报告"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "基本路径测试",
    "explanation": "画控制流图，按 V(G)=E−N+2=P+1 求独立路径数，找出 V(G) 条独立路径组成基本集，再为每条路径设计输入。V(G) 是基本集大小，不是全部可行路径数；对同一程序要按实际图重算。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "V(G)=E−N+2=P+1",
      "基本路径集大小=V(G)"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "CMMI 五级与表示法",
    "explanation": "阶段式五级：初始、已管理、已定义、量化管理、优化；连续式按过程域 0～5 级能力。CMM 旧名中的 2 级可重复、4 级已管理，注意不要和 CMMI 混。",
    "chapters": [
      "第2章 软件质量标准"
    ],
    "formulas": [
      "阶段式 1～5；连续式 0～5；CMMI≠CMM"
    ],
    "count": 3,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "黑盒测试方法选择",
    "explanation": "按依据选：等价类/边界值看输入域，决策表看多条件组合，状态转换看历史状态，用例/场景看业务流程，错误推测/探索性测试补经验。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "输入域→等价类/边界；组合→决策表；历史→状态；流程→场景"
    ],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "TQM 与 ISO 9000",
    "explanation": "TQM 以人为中心、改变现状、持续改进；ISO 9000 以标准为中心、维持标准、按国际标准接受审核。两者都强调 PDCA、全过程、系统管理、顾客和持续改进。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [
      "TQM=改变/人本；ISO=维持/标准"
    ],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "黑盒与白盒测试",
    "explanation": "黑盒依据需求规格，关注输入输出；白盒依据代码/结构，关注判定、条件、路径和数据流。两者互补，不能互相替代。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "黑盒=规格/输入输出；白盒=结构/代码"
    ],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "测试策略选择",
    "explanation": "先选模型、级别和类型，再按风险选设计方法：等价类/边界、决策表、状态/场景、白盒覆盖；高风险模块加自动化回归。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [
      "模型→级别→类型→方法→工具/自动化"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "测试过程与测试用例",
    "explanation": "测试过程七活动组：计划监控、分析、设计、实施、执行、评估报告、结束。测试用例至少要有输入/步骤和预期结果，最好写前置条件、优先级、覆盖目标和实际结果。",
    "chapters": [
      "第5章 软件测试基础"
    ],
    "formulas": [
      "7 个活动组；用例=输入/步骤+预期"
    ],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "测试工具与自动化",
    "explanation": "工具分测试管理、设计/执行、静态、性能、特定工具；管理工具管计划/用例/缺陷，执行/性能工具管脚本/负载；自动化优先高频、稳定、机器可判定的任务。",
    "chapters": [
      "第10章 软件测试工具"
    ],
    "formulas": [
      "管理工具≠执行工具；自动化≠自动生成用例"
    ],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  }
];

window.QUALITY_ASSURANCE_BANK_META = {
  "heroTitle": "第 8、6、3 章优先：\n先会写过程，再补强化题",
  "heroText": "题库依据学习通学生版 PPT、10 份课程 PDF、14 项学习通作业、2 项随堂练习和实验报告整理，共 100 题：80 道新版核心题 + 20 道知识点强化练习。简答与综合共 24 道，按建议分值约占 76%。",
  "examPlan": [
    "第一阶段：按选择、填空、判断快速扫清定义、公式和边界口径。",
    "第二阶段：闭卷完成简答与综合，必须在纸上写表格、路径、状态或步骤。",
    "第三阶段：打开答案核对评分点，把漏掉的依据、用例和结论加入错题本。",
    "第四阶段：用“知识点强化”来源专项补弱项，再做随机自测和知识卡回顾。"
  ]
};
