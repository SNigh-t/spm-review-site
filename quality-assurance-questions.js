// Generated from work/content/questions.json by work/tools/build_outputs.py
window.QUALITY_ASSURANCE_QUESTION_BANK = [
  {
    "id": "Q-X01",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X01",
    "question": "下列属于白盒测试别名的是（ ）。\nA. 数据驱动测试\nB. 结构测试或逻辑驱动测试\nC. 场景测试\nD. 验收测试",
    "answer": "B",
    "explanation": "白盒测试基于内部结构、控制流和数据流设计用例，又称结构测试或逻辑驱动测试。黑盒测试常称功能测试或数据驱动测试。",
    "url": "",
    "knowledgeTitle": "白盒测试别名",
    "knowledge": "白盒测试基于内部结构、控制流和数据流设计用例，又称结构测试或逻辑驱动测试。黑盒测试常称功能测试或数据驱动测试。",
    "formula": ""
  },
  {
    "id": "Q-X02",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X02",
    "question": "输入域为 1-100 的整数，一般边界值分析通常应优先包含（ ）。\nA. 1、2、50、99、100\nB. 1、50、100\nC. 0、1、2、50、99、100、101\nD. 0、101",
    "answer": "A",
    "explanation": "一般边界值取 min、min+、nominal、max-、max，即 1、2、50、99、100。加入 0 和 101 后属于健壮边界值。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "一般边界值取 min、min+、nominal、max-、max，即 1、2、50、99、100。加入 0 和 101 后属于健壮边界值。",
    "formula": "一般边界：min,min+,nominal,max-,max；健壮边界另加 min-,max+"
  },
  {
    "id": "Q-X03",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X03",
    "question": "多个输入条件的组合共同决定输出时，最系统的黑盒设计方法是（ ）。\nA. 状态转换\nB. 决策表\nC. 错误推测\nD. 语句覆盖",
    "answer": "B",
    "explanation": "决策表把条件、动作和规则放在同一张表中，适合检查多种条件组合、遗漏和矛盾。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "决策表把条件、动作和规则放在同一张表中，适合检查多种条件组合、遗漏和矛盾。",
    "formula": ""
  },
  {
    "id": "Q-X04",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X04",
    "question": "每个判定的整体结果至少取一次 True 和一次 False，这属于（ ）。\nA. 语句覆盖\nB. 判定覆盖\nC. 条件覆盖\nD. 全定义覆盖",
    "answer": "B",
    "explanation": "判定覆盖又称分支覆盖，只要求判定整体 T/F 各至少一次，不要求内部每个原子条件各自 T/F。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "判定覆盖又称分支覆盖，只要求判定整体 T/F 各至少一次，不要求内部每个原子条件各自 T/F。",
    "formula": ""
  },
  {
    "id": "Q-X05",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X05",
    "question": "对 D=(A>0) AND (B<5)，只要求 A>0 和 B<5 各取得一次真和假，属于（ ）。\nA. 条件覆盖\nB. 判定覆盖\nC. 路径覆盖\nD. 全使用覆盖",
    "answer": "A",
    "explanation": "条件覆盖针对每个原子条件分别取 T/F；判定覆盖只看 D 这个整体。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "条件覆盖针对每个原子条件分别取 T/F；判定覆盖只看 D 这个整体。",
    "formula": ""
  },
  {
    "id": "Q-X06",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X06",
    "question": "一个含 3 个相互独立二值条件的判定，其条件组合覆盖需要覆盖的形式组合数是（ ）。\nA. 3\nB. 4\nC. 6\nD. 8",
    "answer": "D",
    "explanation": "t 个独立二值条件有 2^t 种组合，3 个条件为 2^3=8 种，但要剔除逻辑上不可行的组合。",
    "url": "",
    "knowledgeTitle": "条件组合覆盖",
    "knowledge": "t 个独立二值条件有 2^t 种组合，3 个条件为 2^3=8 种，但要剔除逻辑上不可行的组合。",
    "formula": "组合数=2^t"
  },
  {
    "id": "Q-X07",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X07",
    "question": "关于 dc-path，说法正确的是（ ）。\nA. 路径上任何变量都不能重新定义\nB. 路径上同一变量 x 不能出现其他定义\nC. 只要到达使用点就算\nD. 只适用于控制流，不适用于循环",
    "answer": "B",
    "explanation": "定义清除路径是相对于某一个变量的定义与使用而言的，其他变量是否变化不影响；同名变量中间重定义才使路径不再是 dc-path。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "定义清除路径是相对于某一个变量的定义与使用而言的，其他变量是否变化不影响；同名变量中间重定义才使路径不再是 dc-path。",
    "formula": ""
  },
  {
    "id": "Q-X08",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X08",
    "question": "同一投入金额在不同剩余零钱状态下得到不同结果，最适合补充（ ）。\nA. 仅等价类\nB. 仅语句覆盖\nC. 状态转换或状态序列测试\nD. 仅文档评审",
    "answer": "C",
    "explanation": "当前结果依赖历史状态时应建状态图并连续操作，每一步检查输出与结束状态。",
    "url": "",
    "knowledgeTitle": "基于状态的测试",
    "knowledge": "当前结果依赖历史状态时应建状态图并连续操作，每一步检查输出与结束状态。",
    "formula": ""
  },
  {
    "id": "Q-X09",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X09",
    "question": "探索性测试的主要特征是（ ）。\nA. 完全不记录\nB. 只执行预设脚本\nC. 学习、设计、执行和评估同步并随结果调整\nD. 自动生成全部用例",
    "answer": "C",
    "explanation": "探索性测试有测试章程和时间盒，不是随意测试；执行结果会影响后续设计。",
    "url": "",
    "knowledgeTitle": "探索性测试",
    "knowledge": "探索性测试有测试章程和时间盒，不是随意测试；执行结果会影响后续设计。",
    "formula": ""
  },
  {
    "id": "Q-X10",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-X10",
    "question": "对顺序执行、只有一个简单 while 判定的函数，若按 P+1 计算，圈复杂度通常为（ ）。\nA. 0\nB. 1\nC. 2\nD. 3",
    "answer": "C",
    "explanation": "一个简单判定贡献 1，V(G)=P+1=2。",
    "url": "",
    "knowledgeTitle": "McCabe 圈复杂度",
    "knowledge": "一个简单判定贡献 1，V(G)=P+1=2。",
    "formula": "V(G)=P+1"
  },
  {
    "id": "Q-X11",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-X11",
    "question": "开发和测试并行、由两个 V 组成的是（ ）。\nA. V 模型\nB. W 模型\nC. H 模型\nD. X 模型",
    "answer": "B",
    "explanation": "W 模型由开发 V 与测试 V 组成，强调测试伴随开发生命周期。",
    "url": "",
    "knowledgeTitle": "V/W/H/X 测试模型",
    "knowledge": "W 模型由开发 V 与测试 V 组成，强调测试伴随开发生命周期。",
    "formula": ""
  },
  {
    "id": "Q-X12",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-X12",
    "question": "自顶向下集成主要使用（ ）模拟尚未完成的下层模块。\nA. 驱动模块\nB. 桩模块\nC. 测试报告\nD. 回归套件",
    "answer": "B",
    "explanation": "桩模拟被调用的下层；驱动模拟调用被测模块的上层调用者。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "桩模拟被调用的下层；驱动模拟调用被测模块的上层调用者。",
    "formula": "自顶向下用桩；自底向上用驱动"
  },
  {
    "id": "Q-X13",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-X13",
    "question": "不断增加负载直到系统被压垮，重点是压力大小的是（ ）。\nA. 负载测试\nB. 压力测试\nC. 常规性能测试\nD. 确认测试",
    "answer": "B",
    "explanation": "压力测试强调不断加大的压力；负载测试在可承受极限附近连续运行，更强调持续时间和处理极限。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "压力测试强调不断加大的压力；负载测试在可承受极限附近连续运行，更强调持续时间和处理极限。",
    "formula": ""
  },
  {
    "id": "Q-X14",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-X14",
    "question": "修复代码后检查未修改部分是否出现意外行为，属于（ ）。\nA. 回归测试\nB. 验收测试\nC. 静态评审\nD. 安装测试",
    "answer": "A",
    "explanation": "回归测试检测变更引起的副作用；确认测试更侧重验证原缺陷已修复且原失败用例通过。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "回归测试检测变更引起的副作用；确认测试更侧重验证原缺陷已修复且原失败用例通过。",
    "formula": ""
  },
  {
    "id": "Q-X15",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-X15",
    "question": "在用户真实环境中由最终用户执行的测试通常是（ ）。\nA. Alpha 测试\nB. Beta 测试\nC. 组件测试\nD. 静态分析",
    "answer": "B",
    "explanation": "Alpha 测试在开发方或受控场地；Beta 测试由用户在真实环境进行。",
    "url": "",
    "knowledgeTitle": "Alpha 测试与 Beta 测试",
    "knowledge": "Alpha 测试在开发方或受控场地；Beta 测试由用户在真实环境进行。",
    "formula": ""
  },
  {
    "id": "Q-X16",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-X16",
    "question": "PDCA 中“A”表示（ ）。\nA. 分析\nB. 行动\nC. 自动化\nD. 验收",
    "answer": "B",
    "explanation": "PDCA=Plan 计划、Do 执行、Check 检查、Act 行动或处理。",
    "url": "",
    "knowledgeTitle": "PDCA 循环",
    "knowledge": "PDCA=Plan 计划、Do 执行、Check 检查、Act 行动或处理。",
    "formula": "Plan-Do-Check-Act"
  },
  {
    "id": "Q-X17",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-X17",
    "question": "用于改进现有流程的典型六西格玛模式是（ ）。\nA. DFSS\nB. DMAIC\nC. PDCA 的前两步\nD. CMMI",
    "answer": "B",
    "explanation": "DMAIC 面向现有流程改善；DFSS 面向新产品和新流程设计。",
    "url": "",
    "knowledgeTitle": "DMAIC 与 DFSS",
    "knowledge": "DMAIC 面向现有流程改善；DFSS 面向新产品和新流程设计。",
    "formula": "DMAIC=Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "Q-X18",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-X18",
    "question": "关于六西格玛角色，正确的是（ ）。\nA. 绿带通常专职\nB. 黑带通常全职负责改进项目\nC. 黑带大师通常只管培训\nD. 管理委员会负责编写全部代码",
    "answer": "B",
    "explanation": "黑带通常全职领导改进项目；绿带通常兼职；黑带大师是最高级统计专家，提供技术指导。",
    "url": "",
    "knowledgeTitle": "六西格玛角色",
    "knowledge": "黑带通常全职领导改进项目；绿带通常兼职；黑带大师是最高级统计专家，提供技术指导。",
    "formula": ""
  },
  {
    "id": "Q-X19",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-X19",
    "question": "DFSS 中把顾客需求转化为产品具体特性的重要方法是（ ）。\nA. QFD\nB. UAT\nC. CAPA\nD. WBS",
    "answer": "A",
    "explanation": "质量功能展开 QFD 是连接顾客需求与工程特性的常用方法。",
    "url": "",
    "knowledgeTitle": "DFSS 与质量功能展开",
    "knowledge": "质量功能展开 QFD 是连接顾客需求与工程特性的常用方法。",
    "formula": ""
  },
  {
    "id": "Q-X20",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 1,
    "chapterLabel": "第1章 软件质量和软件测试概述",
    "source": "学习通PPT重点",
    "sourceDetail": "第1章 软件质量和软件测试概述 · Q-X20",
    "question": "下列质量特性中，准确性通常属于（ ）。\nA. 功能性\nB. 兼容性\nC. 可靠性\nD. 可移植性",
    "answer": "A",
    "explanation": "准确性或功能正确性描述功能结果的正确程度，属于功能性。",
    "url": "",
    "knowledgeTitle": "ISO/IEC 25010 质量模型",
    "knowledge": "准确性或功能正确性描述功能结果的正确程度，属于功能性。",
    "formula": ""
  },
  {
    "id": "Q-X21",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "学习通PPT重点",
    "sourceDetail": "第4章 软件质量保证 · Q-X21",
    "question": "下列不属于 SQA 主要活动的是（ ）。\nA. 软件评审\nB. 验证与确认\nC. 纠正与预防措施\nD. 产品市场推广",
    "answer": "D",
    "explanation": "SQA 主要活动包括评审、V&V、CAPA 和度量反馈，市场推广不是质量保证过程活动。",
    "url": "",
    "knowledgeTitle": "SQA 活动",
    "knowledge": "SQA 主要活动包括评审、V&V、CAPA 和度量反馈，市场推广不是质量保证过程活动。",
    "formula": ""
  },
  {
    "id": "Q-X22",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "学习通PPT重点",
    "sourceDetail": "第4章 软件质量保证 · Q-X22",
    "question": "“是否正确地构建了产品”对应（ ）。\nA. 验证\nB. 确认\nC. 测试结束\nD. 回归",
    "answer": "A",
    "explanation": "验证关注是否符合各阶段规定要求；确认关注是否满足用户真实用途和预期。",
    "url": "",
    "knowledgeTitle": "验证与确认 V&V",
    "knowledge": "验证关注是否符合各阶段规定要求；确认关注是否满足用户真实用途和预期。",
    "formula": ""
  },
  {
    "id": "Q-X23",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "学习通PPT重点",
    "sourceDetail": "第5章 软件测试基础 · Q-X23",
    "question": "下列属于测试原则的是（ ）。\nA. 穷尽测试可能\nB. 测试证明软件无缺陷\nC. 杀虫剂悖论\nD. 测试等于调试",
    "answer": "C",
    "explanation": "重复相同用例发现新缺陷的能力会下降，即杀虫剂悖论。测试不能证明无缺陷。",
    "url": "",
    "knowledgeTitle": "软件测试原则",
    "knowledge": "重复相同用例发现新缺陷的能力会下降，即杀虫剂悖论。测试不能证明无缺陷。",
    "formula": ""
  },
  {
    "id": "Q-X24",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 7,
    "chapterLabel": "第7章 软件静态测试技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第7章 软件静态测试技术 · Q-X24",
    "question": "正式审查中，作者不能担任（ ）。\nA. 被审查工作产品作者\nB. 评审组长或记录员\nC. 解释设计思路的人\nD. 整改责任人",
    "answer": "B",
    "explanation": "正式审查要求明确角色和独立性，作者不能担任评审组长或记录员。",
    "url": "",
    "knowledgeTitle": "正式评审类型与角色",
    "knowledge": "正式审查要求明确角色和独立性，作者不能担任评审组长或记录员。",
    "formula": ""
  },
  {
    "id": "Q-X25",
    "category": "选择",
    "subtype": "单选",
    "score": 1,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "学习通PPT重点",
    "sourceDetail": "第11章 软件自动化测试及其案例 · Q-X25",
    "question": "最适合优先自动化的对象是（ ）。\nA. 一次性主观体验测试\nB. 高频稳定的回归测试\nC. 尚在频繁变化的产品概念\nD. 只能人工判断的美观评价",
    "answer": "B",
    "explanation": "高频、稳定、规则明确、机器可判定的回归与冒烟测试投资回报较高。",
    "url": "",
    "knowledgeTitle": "自动化测试适用性",
    "knowledge": "高频、稳定、规则明确、机器可判定的回归与冒烟测试投资回报较高。",
    "formula": ""
  },
  {
    "id": "Q-T01",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T01",
    "question": "等价类分为________和________；设计无效类用例时通常每次只覆盖________个无效类。",
    "answer": "有效等价类；无效等价类；1",
    "explanation": "有效类验证规定功能，无效类验证异常处理。每次只放入一个无效输入，避免错误屏蔽。",
    "url": "",
    "knowledgeTitle": "等价类划分",
    "knowledge": "有效类验证规定功能，无效类验证异常处理。每次只放入一个无效输入，避免错误屏蔽。",
    "formula": ""
  },
  {
    "id": "Q-T02",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T02",
    "question": "n 个独立数值变量时，一般边界值约需________条，健壮边界值约需________条。",
    "answer": "4n+1；6n+1",
    "explanation": "一般边界含 5 个取值并用正常值作基准；健壮边界增加两个越界点。",
    "url": "",
    "knowledgeTitle": "一般边界值与健壮边界值",
    "knowledge": "一般边界含 5 个取值并用正常值作基准；健壮边界增加两个越界点。",
    "formula": "一般：4n+1；健壮：6n+1"
  },
  {
    "id": "Q-T03",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T03",
    "question": "决策表四部分是条件桩、________、条件项和________。",
    "answer": "动作桩；动作项",
    "explanation": "条件桩列条件，动作桩列可能动作，条件项和动作项给出每条规则中的取值。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "条件桩列条件，动作桩列可能动作，条件项和动作项给出每条规则中的取值。",
    "formula": ""
  },
  {
    "id": "Q-T04",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T04",
    "question": "每个判定整体至少取一次 T/F 是________覆盖；每个原子条件至少取一次 T/F 是________覆盖。",
    "answer": "判定或分支；条件",
    "explanation": "判定覆盖看整体布尔结果，条件覆盖看原子条件。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "判定覆盖看整体布尔结果，条件覆盖看原子条件。",
    "formula": ""
  },
  {
    "id": "Q-T05",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T05",
    "question": "关于变量 x，从定义 d 到使用 u 之间没有 x 的其他定义的路径称为________。",
    "answer": "定义清除路径或 dc-path",
    "explanation": "dc-path 必须相对于具体变量和具体定义判断。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "dc-path 必须相对于具体变量和具体定义判断。",
    "formula": ""
  },
  {
    "id": "Q-T06",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-T06",
    "question": "圈复杂度可写为 V(G)=________=________，其中 E 是边数、N 是节点数、P 是简单判定数。",
    "answer": "E-N+2；P+1",
    "explanation": "两种公式用于连通控制流图；复杂度也可等于区域数。",
    "url": "",
    "knowledgeTitle": "McCabe 圈复杂度",
    "knowledge": "两种公式用于连通控制流图；复杂度也可等于区域数。",
    "formula": "V(G)=E-N+2=P+1"
  },
  {
    "id": "Q-T07",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-T07",
    "question": "四类测试级别按自底向上顺序是组件测试、________、________和验收测试。",
    "answer": "集成测试；系统测试",
    "explanation": "组件验证单元，集成验证接口，系统验证整体，验收确认用户可接受。",
    "url": "",
    "knowledgeTitle": "四个测试级别",
    "knowledge": "组件验证单元，集成验证接口，系统验证整体，验收确认用户可接受。",
    "formula": ""
  },
  {
    "id": "Q-T08",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-T08",
    "question": "自顶向下集成主要需要________模块，自底向上集成主要需要________模块。",
    "answer": "桩；驱动",
    "explanation": "桩模拟下层，驱动模拟上层调用者。",
    "url": "",
    "knowledgeTitle": "桩模块与驱动模块",
    "knowledge": "桩模拟下层，驱动模拟上层调用者。",
    "formula": ""
  },
  {
    "id": "Q-T09",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-T09",
    "question": "不断增大压力直至系统被压垮的是________测试；在极限附近持续运行以找处理极限的是________测试。",
    "answer": "压力；负载",
    "explanation": "压力测试强调压力大小，负载测试强调持续时间和处理极限。",
    "url": "",
    "knowledgeTitle": "压力测试与负载测试",
    "knowledge": "压力测试强调压力大小，负载测试强调持续时间和处理极限。",
    "formula": ""
  },
  {
    "id": "Q-T10",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-T10",
    "question": "PDCA 四阶段是 Plan、________、________、Act，中文分别为计划、执行、检查、行动。",
    "answer": "Do；Check",
    "explanation": "PDCA 又称戴明循环，可循环前进并阶梯式上升。",
    "url": "",
    "knowledgeTitle": "PDCA 循环",
    "knowledge": "PDCA 又称戴明循环，可循环前进并阶梯式上升。",
    "formula": "Plan-Do-Check-Act"
  },
  {
    "id": "Q-T11",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-T11",
    "question": "DMAIC 五阶段为定义或界定、________、分析、________、控制。",
    "answer": "测量；改进",
    "explanation": "DMAIC 用数据改进现有流程，并在控制阶段固化成果。",
    "url": "",
    "knowledgeTitle": "六西格玛 DMAIC",
    "knowledge": "DMAIC 用数据改进现有流程，并在控制阶段固化成果。",
    "formula": "Define-Measure-Analyze-Improve-Control"
  },
  {
    "id": "Q-T12",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-T12",
    "question": "六西格玛水平约对应每百万机会缺陷数________个，英文缩写为________。",
    "answer": "3.4；DPMO",
    "explanation": "每百万机会缺陷数 DPMO 常与西格玛水平对应，六西格玛约为 3.4 DPMO。",
    "url": "",
    "knowledgeTitle": "六西格玛与 DPMO",
    "knowledge": "每百万机会缺陷数 DPMO 常与西格玛水平对应，六西格玛约为 3.4 DPMO。",
    "formula": "6σ 约等于 3.4 DPMO"
  },
  {
    "id": "Q-T13",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "学习通PPT重点",
    "sourceDetail": "第4章 软件质量保证 · Q-T13",
    "question": "CAPA 的闭环过程包括收集信息与分析、制定方案、实施以及________；它针对的是________而非只处罚人。",
    "answer": "持续跟踪与验证效果；根因",
    "explanation": "CAPA 用于纠正已发生问题和预防潜在问题，关键是消除根因并验证效果。",
    "url": "",
    "knowledgeTitle": "纠正与预防措施 CAPA",
    "knowledge": "CAPA 用于纠正已发生问题和预防潜在问题，关键是消除根因并验证效果。",
    "formula": ""
  },
  {
    "id": "Q-T14",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "学习通PPT重点",
    "sourceDetail": "第5章 软件测试基础 · Q-T14",
    "question": "测试用例至少应由测试________或步骤以及预期________两部分组成。",
    "answer": "输入；输出或结果",
    "explanation": "没有明确预期结果的步骤只能称为操作记录，不能可靠判定通过或失败。",
    "url": "",
    "knowledgeTitle": "测试用例要素",
    "knowledge": "没有明确预期结果的步骤只能称为操作记录，不能可靠判定通过或失败。",
    "formula": ""
  },
  {
    "id": "Q-T15",
    "category": "填空",
    "subtype": "每空 2 分",
    "score": 2,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "学习通PPT重点",
    "sourceDetail": "第11章 软件自动化测试及其案例 · Q-T15",
    "question": "JUnit 5 的断言 assertEquals 中，第 1 个参数是________，第 2 个参数是________。",
    "answer": "预期值 expected；实际值 actual",
    "explanation": "参数顺序颠倒虽然有时比较仍对称，但失败信息和语义会错误。",
    "url": "",
    "knowledgeTitle": "JUnit 5 断言",
    "knowledge": "参数顺序颠倒虽然有时比较仍对称，但失败信息和语义会错误。",
    "formula": ""
  },
  {
    "id": "Q-P01",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-P01",
    "question": "语句覆盖一定能保证每个判定都取得 True 和 False。",
    "answer": "错误",
    "explanation": "语句覆盖只保证每条可执行语句运行一次，可能只经过某个判定的一种出口。",
    "url": "",
    "knowledgeTitle": "语句覆盖",
    "knowledge": "语句覆盖只保证每条可执行语句运行一次，可能只经过某个判定的一种出口。",
    "formula": ""
  },
  {
    "id": "Q-P02",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-P02",
    "question": "判定覆盖能保证复合判定中的每个原子条件分别取真和伪。",
    "answer": "错误",
    "explanation": "判定覆盖只看整体布尔结果，原子条件真假由条件覆盖进一步要求。",
    "url": "",
    "knowledgeTitle": "判定覆盖与条件覆盖",
    "knowledge": "判定覆盖只看整体布尔结果，原子条件真假由条件覆盖进一步要求。",
    "formula": ""
  },
  {
    "id": "Q-P03",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-P03",
    "question": "条件组合覆盖通常不等同于程序中所有实际路径的路径覆盖。",
    "answer": "正确",
    "explanation": "条件组合覆盖在每个判定内部枚举组合，不要求跨多个判定的所有路径组合。",
    "url": "",
    "knowledgeTitle": "条件组合覆盖",
    "knowledge": "条件组合覆盖在每个判定内部枚举组合，不要求跨多个判定的所有路径组合。",
    "formula": ""
  },
  {
    "id": "Q-P04",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-P04",
    "question": "判断 dc-path 时，只要路径中出现任意变量被重新赋值，就不满足定义清除。",
    "answer": "错误",
    "explanation": "定义清除只相对于起点变量判断，其他变量重定义不影响。",
    "url": "",
    "knowledgeTitle": "定义清除路径 dc-path",
    "knowledge": "定义清除只相对于起点变量判断，其他变量重定义不影响。",
    "formula": ""
  },
  {
    "id": "Q-P05",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-P05",
    "question": "边界值分析可以用于非数值的有序类型，如日期、时间和长度。",
    "answer": "正确",
    "explanation": "只要存在有序取值或可比较边界，就可针对边缘和越界情况设计测试。",
    "url": "",
    "knowledgeTitle": "边界值分析",
    "knowledge": "只要存在有序取值或可比较边界，就可针对边缘和越界情况设计测试。",
    "formula": ""
  },
  {
    "id": "Q-P06",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-P06",
    "question": "W 模型完全支持敏捷迭代和频繁需求变化。",
    "answer": "错误",
    "explanation": "W 模型较 V 模型增强了测试并行性，但整体仍偏串行、依赖文档，对需求和设计变更不够灵活。",
    "url": "",
    "knowledgeTitle": "V/W/H/X 测试模型",
    "knowledge": "W 模型较 V 模型增强了测试并行性，但整体仍偏串行、依赖文档，对需求和设计变更不够灵活。",
    "formula": ""
  },
  {
    "id": "Q-P07",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-P07",
    "question": "集成测试重点关注模块内部每条语句是否正确，不关注模块接口。",
    "answer": "错误",
    "explanation": "模块内部主要是组件测试；集成测试重点是接口、协作、时序、全局数据和误差累积。",
    "url": "",
    "knowledgeTitle": "集成测试",
    "knowledge": "模块内部主要是组件测试；集成测试重点是接口、协作、时序、全局数据和误差累积。",
    "formula": ""
  },
  {
    "id": "Q-P08",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-P08",
    "question": "回归测试只能在系统测试级别执行。",
    "answer": "错误",
    "explanation": "回归测试可应用于组件、集成、系统和验收等所有测试级别。",
    "url": "",
    "knowledgeTitle": "确认测试与回归测试",
    "knowledge": "回归测试可应用于组件、集成、系统和验收等所有测试级别。",
    "formula": ""
  },
  {
    "id": "Q-P09",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-P09",
    "question": "DMAIC 与 DFSS 都主要用来在现有流程完成后再集中找缺陷。",
    "answer": "错误",
    "explanation": "DMAIC 改进现有流程；DFSS 面向新设计和早期开发，强调把质量设计进去。",
    "url": "",
    "knowledgeTitle": "DMAIC 与 DFSS",
    "knowledge": "DMAIC 改进现有流程；DFSS 面向新设计和早期开发，强调把质量设计进去。",
    "formula": ""
  },
  {
    "id": "Q-P10",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-P10",
    "question": "零缺陷强调第一次把事情做对，六西格玛更强调用统计数据和工具有效改进。",
    "answer": "正确",
    "explanation": "零缺陷是质量文化和行动准则，六西格玛是数据驱动的改进方法体系。",
    "url": "",
    "knowledgeTitle": "零缺陷与六西格玛",
    "knowledge": "零缺陷是质量文化和行动准则，六西格玛是数据驱动的改进方法体系。",
    "formula": ""
  },
  {
    "id": "Q-P11",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 1,
    "chapterLabel": "第1章 软件质量和软件测试概述",
    "source": "学习通PPT重点",
    "sourceDetail": "第1章 软件质量和软件测试概述 · Q-P11",
    "question": "兼容性和信息安全性都属于功能性下的子特性。",
    "answer": "错误",
    "explanation": "二者是 ISO/IEC 25010 的独立质量特性，不属于功能性。",
    "url": "",
    "knowledgeTitle": "ISO/IEC 25010 质量模型",
    "knowledge": "二者是 ISO/IEC 25010 的独立质量特性，不属于功能性。",
    "formula": ""
  },
  {
    "id": "Q-P12",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 4,
    "chapterLabel": "第4章 软件质量保证",
    "source": "学习通PPT重点",
    "sourceDetail": "第4章 软件质量保证 · Q-P12",
    "question": "SQA 独立性要求必须成立一个行政上的独立部门。",
    "answer": "错误",
    "explanation": "可采用独立部门、项目内 SQA 或独立 SQA 小组。关键是具备足够独立性并可客观报告，不一定是独立行政部门。",
    "url": "",
    "knowledgeTitle": "SQA 组织与独立性",
    "knowledge": "可采用独立部门、项目内 SQA 或独立 SQA 小组。关键是具备足够独立性并可客观报告，不一定是独立行政部门。",
    "formula": ""
  },
  {
    "id": "Q-P13",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 5,
    "chapterLabel": "第5章 软件测试基础",
    "source": "学习通PPT重点",
    "sourceDetail": "第5章 软件测试基础 · Q-P13",
    "question": "软件测试能够证明软件绝对没有缺陷。",
    "answer": "错误",
    "explanation": "测试是抽样和验证活动，可发现缺陷、建立信心，但不能证明不存在缺陷。",
    "url": "",
    "knowledgeTitle": "软件测试原则",
    "knowledge": "测试是抽样和验证活动，可发现缺陷、建立信心，但不能证明不存在缺陷。",
    "formula": ""
  },
  {
    "id": "Q-P14",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 7,
    "chapterLabel": "第7章 软件静态测试技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第7章 软件静态测试技术 · Q-P14",
    "question": "静态分析不执行程序，执行速度快，但可能产生误报。",
    "answer": "正确",
    "explanation": "静态分析可早期发现规范、控制流和数据流问题，但需要人工核实告警。",
    "url": "",
    "knowledgeTitle": "静态测试与静态分析",
    "knowledge": "静态分析可早期发现规范、控制流和数据流问题，但需要人工核实告警。",
    "formula": ""
  },
  {
    "id": "Q-P15",
    "category": "判断",
    "subtype": "对或错",
    "score": 1,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "学习通PPT重点",
    "sourceDetail": "第11章 软件自动化测试及其案例 · Q-P15",
    "question": "自动化测试可以完全替代探索性测试和人的业务判断。",
    "answer": "错误",
    "explanation": "自动化适合可重复、规则明确、机器可判定的任务，不能替代探索性测试和主观判断。",
    "url": "",
    "knowledgeTitle": "自动化测试适用性",
    "knowledge": "自动化适合可重复、规则明确、机器可判定的任务，不能替代探索性测试和主观判断。",
    "formula": ""
  },
  {
    "id": "Q-J01",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-J01",
    "question": "某系统要求贷款金额为 500000-5000000 元、步长为 1000 元，房屋数量为 1-200 套，房屋类型为别墅、塔楼、单身公寓，且只能个人办理。请说明如何综合使用等价类和边界值设计黑盒用例，并列出关键数据。",
    "answer": "先划分有效类和无效类，再对有序数值区间补一般或健壮边界，数值、枚举和身份变量分别处理；对大题要给出类别、代表数据及预期。",
    "explanation": "参考要点：金额有效区间 500000-5000000；边界取 500000、501000、2750000、4999000、5000000，健壮性再取 499000、5001000。数量有效 1-200；边界取 1、2、100、199、200，健壮性再取 0、201。类型分别覆盖别墅、塔楼、单身公寓，以及空值或其他类型无效类。身份覆盖个人有效类，企业、缺失等作为无效类。有效类可合理组合；无效类每次只放一个，其他输入保持有效。最后补金额非数字、小数不符合步长、负数等异常场景，并写明预期拒绝或提示。",
    "url": "",
    "knowledgeTitle": "等价类与边界值综合设计",
    "knowledge": "参考要点：金额有效区间 500000-5000000；边界取 500000、501000、2750000、4999000、5000000，健壮性再取 499000、5001000。数量有效 1-200；边界取 1、2、100、199、200，健壮性再取 0、201。类型分别覆盖别墅、塔楼、单身公寓，以及空值或其他类型无效类。身份覆盖个人有效类，企业、缺失等作为无效类。有效类可合理组合；无效类每次只放一个，其他输入保持有效。最后补金额非数字、小数不符合步长、负数等异常场景，并写明预期拒绝或提示。",
    "formula": "一般边界：min,min+,nominal,max-,max"
  },
  {
    "id": "Q-J02",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-J02",
    "question": "什么是决策表？请写出从需求建立决策表并转换为测试用例的完整步骤，并说明为什么要同时保留原始表和简化表。",
    "answer": "决策表用条件桩、动作桩、条件项和动作项表达条件组合与动作；按列条件、展开组合、删不可行、合并无关项、转用例。",
    "explanation": "评分点：四部分定义；列出全部条件和动作；n 个二值条件形成 2^n 个初始规则；删除矛盾和不可行规则；对不影响动作的条件用“-”合并；每条保留规则对应至少一条用例；条件项作输入或前置，动作项作预期。原始表用于检查遗漏、矛盾和不完整需求；简化表用于去除冗余、提高执行效率。仅保留简化表会丢失完整分析过程。",
    "url": "",
    "knowledgeTitle": "决策表测试",
    "knowledge": "评分点：四部分定义；列出全部条件和动作；n 个二值条件形成 2^n 个初始规则；删除矛盾和不可行规则；对不影响动作的条件用“-”合并；每条保留规则对应至少一条用例；条件项作输入或前置，动作项作预期。原始表用于检查遗漏、矛盾和不完整需求；简化表用于去除冗余、提高执行效率。仅保留简化表会丢失完整分析过程。",
    "formula": "n 个二值条件初始规则数=2^n"
  },
  {
    "id": "Q-J03",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-J03",
    "question": "比较语句覆盖、判定覆盖、条件覆盖、判定/条件覆盖和条件组合覆盖，并举例说明“条件覆盖不一定推出判定覆盖”。",
    "answer": "依次说明每条语句、每个判定整体 T/F、每个原子条件 T/F、两者同时、每个判定内部全部可行组合；条件覆盖不保证整体判定 T/F，尤其受短路和取值关联影响。",
    "explanation": "评分点：五种覆盖定义准确；指出强度大致关系；指出语句覆盖不保证分支，条件覆盖不保证判定覆盖；条件组合覆盖不等于路径覆盖；说明复合条件和短路求值。可举 D=C1 AND C2：若输入总使 C1=False、C2 不执行，或数据表声称 C2 取真伪却没有实际求值，就不能据此认定覆盖；即使每个原子条件形式上都出现 T/F，某个复合判定整体仍可能只出现一种结果。必须按实际执行检查求值并补能产生相反整体结果的用例。",
    "url": "",
    "knowledgeTitle": "白盒逻辑覆盖比较",
    "knowledge": "评分点：五种覆盖定义准确；指出强度大致关系；指出语句覆盖不保证分支，条件覆盖不保证判定覆盖；条件组合覆盖不等于路径覆盖；说明复合条件和短路求值。可举 D=C1 AND C2：若输入总使 C1=False、C2 不执行，或数据表声称 C2 取真伪却没有实际求值，就不能据此认定覆盖；即使每个原子条件形式上都出现 T/F，某个复合判定整体仍可能只出现一种结果。必须按实际执行检查求值并补能产生相反整体结果的用例。",
    "formula": ""
  },
  {
    "id": "Q-J04",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-J04",
    "question": "对 D1=(A>1) AND (B=0)、D2=(A=2) OR (X>1)，说明判定覆盖、条件覆盖和条件组合覆盖分别要求什么，并给出一组能覆盖两个判定各自四种可行形式组合的数据。",
    "answer": "判定覆盖要求 D1、D2 各 T/F；条件覆盖要求 C1-C4 各 T/F；条件组合覆盖要求每个判定内可行组合齐全。可采用 A=2,B=0,X=2；A=2,B=1,X=1；A=1,B=0,X=2；A=1,B=1,X=1。",
    "explanation": "评分点：正确识别 C1:A>1、C2:B=0、C3:A=2、C4:X>1；前三组数据应逐项写出 D1、D2 结果；说明 A 使 C1=False 与 C3=True 不可同时满足，因此不能机械枚举跨判定 16 种组合；说明 &&、|| 短路下 C2、C4 可能未被求值，若工具按这项计数，应补充能使后置条件被实际求值的用例或注明口径。最后一个“可行形式组合”应强调仅覆盖各自判定内四种布尔组合，并非所有跨判定程序路径。",
    "url": "",
    "knowledgeTitle": "复合判定覆盖设计",
    "knowledge": "评分点：正确识别 C1:A>1、C2:B=0、C3:A=2、C4:X>1；前三组数据应逐项写出 D1、D2 结果；说明 A 使 C1=False 与 C3=True 不可同时满足，因此不能机械枚举跨判定 16 种组合；说明 &&、|| 短路下 C2、C4 可能未被求值，若工具按这项计数，应补充能使后置条件被实际求值的用例或注明口径。最后一个“可行形式组合”应强调仅覆盖各自判定内四种布尔组合，并非所有跨判定程序路径。",
    "formula": "D1=C1 AND C2；D2=C3 OR C4"
  },
  {
    "id": "Q-J05",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-J05",
    "question": "某循环程序为：1 max=0；2 j=input()；3 while(j>0){4 if(j>max) 5 max=j；6 j=input()；} 7 print(max)。请解释 def、c-use、p-use、du-pair 和 dc-path，并判断路径 1→2→3→4→5→6→3→4 对变量 max 是否为 dc-path。",
    "answer": "def 是定义、c-use 是计算使用、p-use 是谓词使用、du-pair 是定义到可达使用的关联、dc-path 是同一变量中途无重定义的路径；该路径对 max 的初值不是 dc-path。",
    "explanation": "评分点：节点 1、5 是 max 的定义，节点 4 是 p-use，节点 7 是 c-use；节点 2、6 是 j 的定义，节点 3、4 是 p-use，节点 5 是 c-use。du-pair 为 (x,d,u)，dc-path 必须在目标使用前无 x 的其他定义。路径从 max 在节点 1 的定义出发，经过节点 5 又重定义 max，再到下一轮节点 4，使用已不是节点 1 的值，所以不满足；若只判断 5→6→3→4 这一小段，则对该定义可为 dc-path。",
    "url": "",
    "knowledgeTitle": "数据流分析与定义清除路径",
    "knowledge": "评分点：节点 1、5 是 max 的定义，节点 4 是 p-use，节点 7 是 c-use；节点 2、6 是 j 的定义，节点 3、4 是 p-use，节点 5 是 c-use。du-pair 为 (x,d,u)，dc-path 必须在目标使用前无 x 的其他定义。路径从 max 在节点 1 的定义出发，经过节点 5 又重定义 max，再到下一轮节点 4，使用已不是节点 1 的值，所以不满足；若只判断 5→6→3→4 这一小段，则对该定义可为 dc-path。",
    "formula": "dc-path 条件：从定义到使用之间无该变量的其他定义"
  },
  {
    "id": "Q-J06",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-J06",
    "question": "比较 V、W、H、X 和前置测试模型的基本思想、优点和局限，并说明它们分别适合回答什么问题。",
    "answer": "V 明确开发测试对应但介入晚；W 测试与开发并行但阶段偏串行；H 测试独立并发灵活但管理难；X 强调迭代与探索；前置强调测试设计前置、开发测试结合。",
    "explanation": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "url": "",
    "knowledgeTitle": "软件测试模型比较",
    "knowledge": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "formula": ""
  },
  {
    "id": "Q-J07",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-J07",
    "question": "给出一张模块调用图时，应如何设计自顶向下广度优先集成？结合 integrationNextDate 调用 getDate、incrementDate，incrementDate 调用 lastDayOfMonth，lastDayOfMonth 调用 isLeap，写出集成顺序，并说明桩、驱动和回归测试的作用。",
    "answer": "先识别顶层和调用层级，再用桩替换下层，广度优先按层集成；顺序为 integrationNextDate→getDate→incrementDate→lastDayOfMonth→isLeap。",
    "explanation": "评分点：明确箭头方向是“调用者→被调用者”；root 是 integrationNextDate，叶子是 getDate、isLeap；初始用桩代替未完成子模块；先 root，再第 1 层 getDate、incrementDate，再第 2 层 lastDayOfMonth，再第 3 层 isLeap；每步只替换当前层模块并回归已通过流程。自顶向下主要用桩，驱动用于自底向上；回归测试确认新增真实模块不破坏已有接口和行为。",
    "url": "",
    "knowledgeTitle": "自顶向下广度优先集成",
    "knowledge": "评分点：明确箭头方向是“调用者→被调用者”；root 是 integrationNextDate，叶子是 getDate、isLeap；初始用桩代替未完成子模块；先 root，再第 1 层 getDate、incrementDate，再第 2 层 lastDayOfMonth，再第 3 层 isLeap；每步只替换当前层模块并回归已通过流程。自顶向下主要用桩，驱动用于自底向上；回归测试确认新增真实模块不破坏已有接口和行为。",
    "formula": ""
  },
  {
    "id": "Q-J08",
    "category": "简答",
    "subtype": "10 分",
    "score": 10,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-J08",
    "question": "比较全面质量管理、零缺陷、六西格玛、DMAIC 与 DFSS，说明它们之间的联系与区别。",
    "answer": "TQM 是全覆盖管理思想；零缺陷强调第一次做对；六西格玛用数据减少波动；DMAIC 改现有流程；DFSS 做新产品早期设计。",
    "explanation": "评分点：TQM 以顾客为中心、全员参与、全过程改进和数据/统计方法；零缺陷是文化与工作准则；六西格玛既是质量尺度、工具体系也是经营策略，约 3.4 DPMO；DMAIC 五阶段；DFSS 面向新设计，强调顾客声音、QFD、DOE、稳健设计、FMEA 等。区别：理念 vs 方法、改进现有流程 vs 新设计；联系：都以满足顾客和预防缺陷为目标，可在 PDCA 持续改进体系中结合。",
    "url": "",
    "knowledgeTitle": "质量改进方法体系",
    "knowledge": "评分点：TQM 以顾客为中心、全员参与、全过程改进和数据/统计方法；零缺陷是文化与工作准则；六西格玛既是质量尺度、工具体系也是经营策略，约 3.4 DPMO；DMAIC 五阶段；DFSS 面向新设计，强调顾客声音、QFD、DOE、稳健设计、FMEA 等。区别：理念 vs 方法、改进现有流程 vs 新设计；联系：都以满足顾客和预防缺陷为目标，可在 PDCA 持续改进体系中结合。",
    "formula": "PDCA；DMAIC；DFSS"
  },
  {
    "id": "Q-Z01",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-Z01",
    "question": "某校园账户注册页要求：用户名 6-20 位，只能由字母、数字和下划线组成；密码 8-16 位，且必须同时包含字母和数字；确认密码必须一致；必须勾选同意协议。请完成：1）划出关键等价类；2）列用户名和密码的边界值；3）建立“用户名、密码、确认一致、勾选协议”四个二值条件的主要无效规则；4）给出至少 6 条完整测试用例；5）说明如何用场景法补充连续操作。",
    "answer": "按格式、长度、一致性、协议四组划分；有效类可合并，无效类逐项单独覆盖；边界包含长度上下限及 ±1；决策表覆盖各种失败及全部有效；场景补充提交、返回、重复提交和登录后状态。",
    "explanation": "参考：用户名有效类为长度 6-20 且字符合法；无效类含过短、过长、非法字符、为空、非字符串等。密码有效类为长度 8-16 且同时含字母数字；无效类含过短、过长、只字母、只数字、为空。边界用户名取 5、6、7、19、20、21 位；密码取 7、8、9、15、16、17 位并组合字母数字。决策表条件可为“用户名有效”“密码规则有效”“两次密码一致”“已勾选协议”，动作是提交成功或分别提示。六条用例应至少覆盖：全有效成功；用户名过短而其他有效；用户名含非法字符；密码仅数字；确认不一致；未勾选协议。每条写编号、前置、输入、步骤、预期、实际栏。场景法补充首次进入欢迎提示、有效注册后自动登录、返回后重复提交、快速双击防止重复创建、注册链接跳转后返回。",
    "url": "",
    "knowledgeTitle": "注册表单黑盒综合设计",
    "knowledge": "参考：用户名有效类为长度 6-20 且字符合法；无效类含过短、过长、非法字符、为空、非字符串等。密码有效类为长度 8-16 且同时含字母数字；无效类含过短、过长、只字母、只数字、为空。边界用户名取 5、6、7、19、20、21 位；密码取 7、8、9、15、16、17 位并组合字母数字。决策表条件可为“用户名有效”“密码规则有效”“两次密码一致”“已勾选协议”，动作是提交成功或分别提示。六条用例应至少覆盖：全有效成功；用户名过短而其他有效；用户名含非法字符；密码仅数字；确认不一致；未勾选协议。每条写编号、前置、输入、步骤、预期、实际栏。场景法补充首次进入欢迎提示、有效注册后自动登录、返回后重复提交、快速双击防止重复创建、注册链接跳转后返回。",
    "formula": "无效等价类用例一次只覆盖一个无效类"
  },
  {
    "id": "Q-Z02",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-Z02",
    "question": "某登录系统评分规则为：用户名和密码均正确时进入首页并记录最近登录时间；只要有一项错误就显示统一“用户名或密码错误”；连续失败 3 次锁定账户 15 分钟；已有有效会话时再次登录应跳回首页而不能创建重复会话。请用业务流、状态和状态序列设计端到端测试，并指出只做表单级等价类会漏掉什么。",
    "answer": "建立未登录、输入中、登录成功、失败计数、锁定、已登录、退出等状态；设计基本流、备选流、异常流，并用连续状态序列验证计数、锁定、恢复和重复登录。",
    "explanation": "参考：基本流为打开登录页→已有效会话直接首页或正常输入→校验成功→记录时间→进入首页；备选流含空值、错误密码、不存在用户、超时；异常流含连续 3 次失败锁定、锁定期内正确密码仍拒绝、15 分钟后恢复、退出会清理会话、网络中断后重试、已登录用户重复登录。状态表应把“触发事件+当前状态→输出+下一状态”写清。测试用例至少包括 0-2 次失败状态区分、第 3 次进入锁定、锁定到期恢复、成功登录后返回和重复提交。只做表单级等价类只能看单次输入/输出，容易漏掉失败计数累积、锁定时间、重复会话、返回刷新和历史零钱或其他状态依赖问题；还应用 @MethodSource 等连续调用并逐步断言。",
    "url": "",
    "knowledgeTitle": "状态测试与场景测试综合",
    "knowledge": "参考：基本流为打开登录页→已有效会话直接首页或正常输入→校验成功→记录时间→进入首页；备选流含空值、错误密码、不存在用户、超时；异常流含连续 3 次失败锁定、锁定期内正确密码仍拒绝、15 分钟后恢复、退出会清理会话、网络中断后重试、已登录用户重复登录。状态表应把“触发事件+当前状态→输出+下一状态”写清。测试用例至少包括 0-2 次失败状态区分、第 3 次进入锁定、锁定到期恢复、成功登录后返回和重复提交。只做表单级等价类只能看单次输入/输出，容易漏掉失败计数累积、锁定时间、重复会话、返回刷新和历史零钱或其他状态依赖问题；还应用 @MethodSource 等连续调用并逐步断言。",
    "formula": "当前状态 + 事件 → 输出 + 下一状态"
  },
  {
    "id": "Q-Z03",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-Z03",
    "question": "给出代码：if(A>1 && B==0){X=1;} else {X=2;} if(A==2 || Y>1){Z=3;} else {Z=4;}。请拆出原子条件，计算两个判定，设计能覆盖判定、条件及条件组合的测试表，并分析短路求值、不可行组合和仍需补充的测试。",
    "answer": "拆 C1:A>1、C2:B==0、C3:A==2、C4:Y>1；列判定与条件覆盖表；用 A=2/1 与 B、Y 组合；指出 A 关联限制和短路未求值问题，并补验证后置条件与边界。",
    "explanation": "参考表：T1 A=2,B=0,Y=2 → C1T,C2T,D1T,C3T,C4T,D2T；T2 A=2,B=1,Y=1 → T,F,T,T,F,T；T3 A=1,B=0,Y=2 → F,T,F,F,T,T；T4 A=1,B=1,Y=1 → F,F,F,F,F,F，能覆盖各自四种形式组合并满足条件、判定、判定/条件覆盖。不可行组合包括 C1=F 且 C3=T，因为 A≤1 与 A=2 矛盾。短路下 T2/T4 的 C4、T3/T4 的 C2 可能未求值，若工具按求值次数统计，要改用非短路表达式或调整输入使后置条件实际执行；还应补 A=1、A=2 的边界 A=0/1/2/3，B=-1/0/1，Y=0/1/2，并验证 X、Z 的实际赋值为 1/2、3/4。最后指出条件组合覆盖仍不是全路径覆盖，需结合业务风险选择路径或数据流用例。",
    "url": "",
    "knowledgeTitle": "白盒覆盖综合计算",
    "knowledge": "参考表：T1 A=2,B=0,Y=2 → C1T,C2T,D1T,C3T,C4T,D2T；T2 A=2,B=1,Y=1 → T,F,T,T,F,T；T3 A=1,B=0,Y=2 → F,T,F,F,T,T；T4 A=1,B=1,Y=1 → F,F,F,F,F,F，能覆盖各自四种形式组合并满足条件、判定、判定/条件覆盖。不可行组合包括 C1=F 且 C3=T，因为 A≤1 与 A=2 矛盾。短路下 T2/T4 的 C4、T3/T4 的 C2 可能未求值，若工具按求值次数统计，要改用非短路表达式或调整输入使后置条件实际执行；还应补 A=1、A=2 的边界 A=0/1/2/3，B=-1/0/1，Y=0/1/2，并验证 X、Z 的实际赋值为 1/2、3/4。最后指出条件组合覆盖仍不是全路径覆盖，需结合业务风险选择路径或数据流用例。",
    "formula": "C1:A>1；C2:B==0；C3:A==2；C4:Y>1"
  },
  {
    "id": "Q-Z04",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 8,
    "chapterLabel": "第8章 软件测试设计技术",
    "source": "学习通PPT重点",
    "sourceDetail": "第8章 软件测试设计技术 · Q-Z04",
    "question": "某函数读取整数直到输入 0，统计正整数个数 sumCount，并输出；代码包含初始化、while 循环、if 条件、累加和输出。请说明如何画控制流图、计算圈复杂度、选择基本路径并设计覆盖用例；再指出如何用数据流分析补充。",
    "answer": "按语句编号并合并顺序节点，画 CFG；用 E-N+2 或 P+1 算 V(G)；取独立路径基本集；为每条路径构造输入并断言输出；再用 def-use 与 dc-path 检查累加变量。",
    "explanation": "参考步骤：把输入/初始化、循环条件、if 判断、累加、回边、输出对应为节点；while 和 if 各贡献一个判定，按 P+1 得 V(G)=3（若编译器/工具把短路等额外计入，需说明口径）。基本路径可取：不进入循环直接输出；进入循环但条件为假；进入循环且条件为真并累加；通过增加一条独立路径覆盖结束前最后一次回边/输出，具体基本集须与所画图一致。测试输入至少包括 0、负数、一个正整数、多个混合值，预期分别验证 count=0/0/1/多个。数据流部分标出 count 的初始化定义、循环内重定义和最终使用，检查 0 次、1 次、多次循环的 def-use 与 dc-path；尤其验证 count 在每轮之前保持、循环后使用最新值，避免旧值或未初始化缺陷。",
    "url": "",
    "knowledgeTitle": "基本路径与数据流综合",
    "knowledge": "参考步骤：把输入/初始化、循环条件、if 判断、累加、回边、输出对应为节点；while 和 if 各贡献一个判定，按 P+1 得 V(G)=3（若编译器/工具把短路等额外计入，需说明口径）。基本路径可取：不进入循环直接输出；进入循环但条件为假；进入循环且条件为真并累加；通过增加一条独立路径覆盖结束前最后一次回边/输出，具体基本集须与所画图一致。测试输入至少包括 0、负数、一个正整数、多个混合值，预期分别验证 count=0/0/1/多个。数据流部分标出 count 的初始化定义、循环内重定义和最终使用，检查 0 次、1 次、多次循环的 def-use 与 dc-path；尤其验证 count 在每轮之前保持、循环后使用最新值，避免旧值或未初始化缺陷。",
    "formula": "V(G)=E-N+2=P+1"
  },
  {
    "id": "Q-Z05",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 6,
    "chapterLabel": "第6章 软件生命周期中的测试",
    "source": "学习通PPT重点",
    "sourceDetail": "第6章 软件生命周期中的测试 · Q-Z05",
    "question": "某订单系统由 orderUI、orderService、payService、inventoryService、refundService 组成：orderUI 调 orderService；orderService 调 payService 和 inventoryService；refundService 调 payService。请设计组件、集成、系统、验收四级测试，给出自顶向下广度优先和自底向上集成步骤，并列出系统级变更测试。",
    "answer": "先画调用层级，分别规划四级目标；自顶向下按层替换桩；自底向上 payService、inventoryService 后用驱动集成 orderService/refundService，再顶层；变更测试列确认和回归。",
    "explanation": "参考：组件级验证各模块方法、边界和异常；orderService 上层可用桩模拟 pay/inventory，payService 可用驱动调用。调用层级 root 为 orderUI，第 1 层 orderService、refundService，第 2 层 payService、inventoryService。自顶向下广度优先顺序：orderUI→orderService→refundService→payService→inventoryService，未完成下层用桩。自底向上：先组件测试 payService、inventoryService 两个叶子，用驱动分别测试 orderService 对二者的调用、refundService 对 payService 的调用，再集成到 orderUI；驱动随真实上层加入逐步移除。系统级验证下单、支付、库存扣减、退款、超时、重复提交、并发、性能、安全和兼容；验收覆盖 UAT、合同/法规场景。修复支付接口或升级数据库后，确认测试重跑原失败用例，回归测试覆盖库存扣减、重复支付、退款回滚、报价/订单查询及未改模块，使用自动化和探索性测试互补。",
    "url": "",
    "knowledgeTitle": "测试级别与集成测试综合",
    "knowledge": "参考：组件级验证各模块方法、边界和异常；orderService 上层可用桩模拟 pay/inventory，payService 可用驱动调用。调用层级 root 为 orderUI，第 1 层 orderService、refundService，第 2 层 payService、inventoryService。自顶向下广度优先顺序：orderUI→orderService→refundService→payService→inventoryService，未完成下层用桩。自底向上：先组件测试 payService、inventoryService 两个叶子，用驱动分别测试 orderService 对二者的调用、refundService 对 payService 的调用，再集成到 orderUI；驱动随真实上层加入逐步移除。系统级验证下单、支付、库存扣减、退款、超时、重复提交、并发、性能、安全和兼容；验收覆盖 UAT、合同/法规场景。修复支付接口或升级数据库后，确认测试重跑原失败用例，回归测试覆盖库存扣减、重复支付、退款回滚、报价/订单查询及未改模块，使用自动化和探索性测试互补。",
    "formula": ""
  },
  {
    "id": "Q-Z06",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 3,
    "chapterLabel": "第3章 软件全面质量管理",
    "source": "学习通PPT重点",
    "sourceDetail": "第3章 软件全面质量管理 · Q-Z06",
    "question": "某团队持续出现“上线后计算错误多、返工高”的质量问题。管理者想直接处罚开发人员。请用 TQM、PDCA 和 DMAIC 设计一次系统质量改进，写出目标、指标、根因分析、改进措施、控制办法和防再发机制，并比较是否应改用 DFSS。",
    "answer": "以顾客和事实为中心，建立基线数据；用 PDCA/DMAIC 找根因并改进；针对已有计算系统用 DMAIC，只有新产品或流程重新设计且需要从设计阶段建立固有质量时用 DFSS。",
    "explanation": "参考：TQM 强调全员全过程，不能只处罚个人。D：定义缺陷类型、影响、范围、目标，如线上计算错误率降低等，分值应基于实际数据；M：统计需求变更、计算规则、边界、评审、覆盖率和缺陷逃逸率；A：用流程和数据分析是需求规则不清、日期/金额边界漏测、开发与测试信息割裂还是工具问题；I：统一计算规格、建立边界与组合测试、代码评审、自动化回归、风险门禁、培训和问题闭环；C：建立 SPC/控制图或缺陷趋势、审计、回归、CAPA 跟踪，把有效措施写入模板和标准。PDCA 用于小步试验后推广，DMAIC 用于贯穿问题解决。若问题存在于现有流程，优先 DMAIC；若团队同时开发全新的计算平台，需从需求、架构和过程设计固有质量，则用 DFSS，结合顾客声音、QFD、DOE、FMEA。最终通过数据验证改进效果并把经验标准化。",
    "url": "",
    "knowledgeTitle": "TQM/PDCA/DMAIC 综合应用",
    "knowledge": "参考：TQM 强调全员全过程，不能只处罚个人。D：定义缺陷类型、影响、范围、目标，如线上计算错误率降低等，分值应基于实际数据；M：统计需求变更、计算规则、边界、评审、覆盖率和缺陷逃逸率；A：用流程和数据分析是需求规则不清、日期/金额边界漏测、开发与测试信息割裂还是工具问题；I：统一计算规格、建立边界与组合测试、代码评审、自动化回归、风险门禁、培训和问题闭环；C：建立 SPC/控制图或缺陷趋势、审计、回归、CAPA 跟踪，把有效措施写入模板和标准。PDCA 用于小步试验后推广，DMAIC 用于贯穿问题解决。若问题存在于现有流程，优先 DMAIC；若团队同时开发全新的计算平台，需从需求、架构和过程设计固有质量，则用 DFSS，结合顾客声音、QFD、DOE、FMEA。最终通过数据验证改进效果并把经验标准化。",
    "formula": "PDCA；DMAIC；DFSS"
  },
  {
    "id": "Q-Z07",
    "category": "综合",
    "subtype": "20 分",
    "score": 20,
    "chapter": 11,
    "chapterLabel": "第11章 软件自动化测试及其案例",
    "source": "学习通PPT重点",
    "sourceDetail": "第11章 软件自动化测试及其案例 · Q-Z07",
    "question": "团队为 MetroTicket 购票找零逻辑引入 JUnit 5 和 Allure。需求要求单程票、月票、线路、投币金额、找零和两次连续购票后的零钱状态。部分 AI 生成测试只使用 JUnit 4 导入，且每个用例都新建对象。请设计自动化测试方案、报告检查清单和 AI 测试评价/改进流程，并说明如何接入持续集成。",
    "answer": "先做需求到用例和优先级；JUnit 5 正确导入；CsvSource 管单次参数，MethodSource 管连续交易状态；mvn 和 Allure 生成报告；AI 初稿按完整性、正确性、健壮性和可维护性复核，接入 CI 做自动构建、测试、门禁和反馈。",
    "explanation": "参考：用等价类和边界值整理票种、线路、金额、不足、不可找零；单次组合用 @ParameterizedTest 和 @CsvSource，连续“第一次找零→第二次无法找零”用 @MethodSource 在夹具中连续调用并每步断言；用 @Test 验证未知票种/异常。JUnit 5 必须用 org.junit.jupiter.api.Test 和 Assertions，检查 expected/actual 顺序、错误消息和独立夹具。执行 mvn clean test 生成结果，再由 Allure 生成报告；核对执行数与数据行、通过/失败/跳过、断言差异、日志和状态依赖。评价 AI：检查框架版本、API、预期值；覆盖正常/边界/异常/组合/连续状态；运行并通过覆盖或变异指标找缺口；人工补用例并记录修改。接入 CI：合入或提交触发检出、构建、静态检查、单元、集成、参数化、报告归档，失败阻断合入并通知；性能/UI 冒烟按计划执行，稳定回归优先自动化，探索性和主观体验保留人工。",
    "url": "",
    "knowledgeTitle": "JUnit 参数化、Allure、AI 评测与 CI",
    "knowledge": "参考：用等价类和边界值整理票种、线路、金额、不足、不可找零；单次组合用 @ParameterizedTest 和 @CsvSource，连续“第一次找零→第二次无法找零”用 @MethodSource 在夹具中连续调用并每步断言；用 @Test 验证未知票种/异常。JUnit 5 必须用 org.junit.jupiter.api.Test 和 Assertions，检查 expected/actual 顺序、错误消息和独立夹具。执行 mvn clean test 生成结果，再由 Allure 生成报告；核对执行数与数据行、通过/失败/跳过、断言差异、日志和状态依赖。评价 AI：检查框架版本、API、预期值；覆盖正常/边界/异常/组合/连续状态；运行并通过覆盖或变异指标找缺口；人工补用例并记录修改。接入 CI：合入或提交触发检出、构建、静态检查、单元、集成、参数化、报告归档，失败阻断合入并通知；性能/UI 冒烟按计划执行，稳定回归优先自动化，探索性和主观体验保留人工。",
    "formula": "mvn clean test → allure-results → Allure 静态报告"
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
    "explanation": "一般边界值取 min、min+、nominal、max-、max，即 1、2、50、99、100。加入 0 和 101 后属于健壮边界值。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "一般边界：min,min+,nominal,max-,max；健壮边界另加 min-,max+",
      "一般：4n+1；健壮：6n+1"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "填空"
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
    "count": 3,
    "questionTypes": [
      "选择",
      "填空",
      "简答"
    ]
  },
  {
    "title": "判定覆盖与条件覆盖",
    "explanation": "判定覆盖又称分支覆盖，只要求判定整体 T/F 各至少一次，不要求内部每个原子条件各自 T/F。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 4,
    "questionTypes": [
      "选择",
      "填空",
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
    "count": 2,
    "questionTypes": [
      "选择",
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
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "探索性测试",
    "explanation": "探索性测试有测试章程和时间盒，不是随意测试；执行结果会影响后续设计。",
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
    "title": "McCabe 圈复杂度",
    "explanation": "一个简单判定贡献 1，V(G)=P+1=2。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "V(G)=E-N+2=P+1",
      "V(G)=P+1"
    ],
    "count": 2,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "V/W/H/X 测试模型",
    "explanation": "W 模型由开发 V 与测试 V 组成，强调测试伴随开发生命周期。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 2,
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
    "count": 2,
    "questionTypes": [
      "选择",
      "填空"
    ]
  },
  {
    "title": "压力测试与负载测试",
    "explanation": "压力测试强调不断加大的压力；负载测试在可承受极限附近连续运行，更强调持续时间和处理极限。",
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
    "title": "确认测试与回归测试",
    "explanation": "回归测试检测变更引起的副作用；确认测试更侧重验证原缺陷已修复且原失败用例通过。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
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
    "count": 2,
    "questionTypes": [
      "选择",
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
      "选择",
      "判断"
    ]
  },
  {
    "title": "六西格玛角色",
    "explanation": "黑带通常全职领导改进项目；绿带通常兼职；黑带大师是最高级统计专家，提供技术指导。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "选择"
    ]
  },
  {
    "title": "DFSS 与质量功能展开",
    "explanation": "质量功能展开 QFD 是连接顾客需求与工程特性的常用方法。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [],
    "count": 1,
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
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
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
      "选择"
    ]
  },
  {
    "title": "软件测试原则",
    "explanation": "重复相同用例发现新缺陷的能力会下降，即杀虫剂悖论。测试不能证明无缺陷。",
    "chapters": [
      "第5章 软件测试基础"
    ],
    "formulas": [],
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
      "选择"
    ]
  },
  {
    "title": "自动化测试适用性",
    "explanation": "高频、稳定、规则明确、机器可判定的回归与冒烟测试投资回报较高。",
    "chapters": [
      "第11章 软件自动化测试及其案例"
    ],
    "formulas": [],
    "count": 2,
    "questionTypes": [
      "选择",
      "判断"
    ]
  },
  {
    "title": "等价类划分",
    "explanation": "有效类验证规定功能，无效类验证异常处理。每次只放入一个无效输入，避免错误屏蔽。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "四个测试级别",
    "explanation": "组件验证单元，集成验证接口，系统验证整体，验收确认用户可接受。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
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
    "count": 1,
    "questionTypes": [
      "填空"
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
      "填空"
    ]
  },
  {
    "title": "测试用例要素",
    "explanation": "没有明确预期结果的步骤只能称为操作记录，不能可靠判定通过或失败。",
    "chapters": [
      "第5章 软件测试基础"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "JUnit 5 断言",
    "explanation": "参数顺序颠倒虽然有时比较仍对称，但失败信息和语义会错误。",
    "chapters": [
      "第11章 软件自动化测试及其案例"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "填空"
    ]
  },
  {
    "title": "语句覆盖",
    "explanation": "语句覆盖只保证每条可执行语句运行一次，可能只经过某个判定的一种出口。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "判断"
    ]
  },
  {
    "title": "边界值分析",
    "explanation": "只要存在有序取值或可比较边界，就可针对边缘和越界情况设计测试。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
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
      "判断"
    ]
  },
  {
    "title": "零缺陷与六西格玛",
    "explanation": "零缺陷是质量文化和行动准则，六西格玛是数据驱动的改进方法体系。",
    "chapters": [
      "第3章 软件全面质量管理"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "判断"
    ]
  },
  {
    "title": "SQA 组织与独立性",
    "explanation": "可采用独立部门、项目内 SQA 或独立 SQA 小组。关键是具备足够独立性并可客观报告，不一定是独立行政部门。",
    "chapters": [
      "第4章 软件质量保证"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "判断"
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
      "判断"
    ]
  },
  {
    "title": "等价类与边界值综合设计",
    "explanation": "参考要点：金额有效区间 500000-5000000；边界取 500000、501000、2750000、4999000、5000000，健壮性再取 499000、5001000。数量有效 1-200；边界取 1、2、100、199、200，健壮性再取 0、201。类型分别覆盖别墅、塔楼、单身公寓，以及空值或其他类型无效类。身份覆盖个人有效类，企业、缺失等作为无效类。有效类可合理组合；无效类每次只放一个，其他输入保持有效。最后补金额非数字、小数不符合步长、负数等异常场景，并写明预期拒绝或提示。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "一般边界：min,min+,nominal,max-,max"
    ],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "白盒逻辑覆盖比较",
    "explanation": "评分点：五种覆盖定义准确；指出强度大致关系；指出语句覆盖不保证分支，条件覆盖不保证判定覆盖；条件组合覆盖不等于路径覆盖；说明复合条件和短路求值。可举 D=C1 AND C2：若输入总使 C1=False、C2 不执行，或数据表声称 C2 取真伪却没有实际求值，就不能据此认定覆盖；即使每个原子条件形式上都出现 T/F，某个复合判定整体仍可能只出现一种结果。必须按实际执行检查求值并补能产生相反整体结果的用例。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [],
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "复合判定覆盖设计",
    "explanation": "评分点：正确识别 C1:A>1、C2:B=0、C3:A=2、C4:X>1；前三组数据应逐项写出 D1、D2 结果；说明 A 使 C1=False 与 C3=True 不可同时满足，因此不能机械枚举跨判定 16 种组合；说明 &&、|| 短路下 C2、C4 可能未被求值，若工具按这项计数，应补充能使后置条件被实际求值的用例或注明口径。最后一个“可行形式组合”应强调仅覆盖各自判定内四种布尔组合，并非所有跨判定程序路径。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "D1=C1 AND C2；D2=C3 OR C4"
    ],
    "count": 1,
    "questionTypes": [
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
    "count": 1,
    "questionTypes": [
      "简答"
    ]
  },
  {
    "title": "软件测试模型比较",
    "explanation": "评分点：V=瀑布扩展、编码为分界、级别对应；W=双 V、并行、尽早评审但不适应频繁变化且依赖文档；H=测试独立、就绪点驱动、分层迭代；X=动态迭代、探索性；前置=计划和设计前置、每个交付物都测试、验收与技术测试独立。还应说明没有一种模型绝对优于其他，应根据项目规模、需求稳定性、文档成熟度、风险和团队能力选择。",
    "chapters": [
      "第6章 软件生命周期中的测试"
    ],
    "formulas": [],
    "count": 1,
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
      "简答"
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
      "简答"
    ]
  },
  {
    "title": "注册表单黑盒综合设计",
    "explanation": "参考：用户名有效类为长度 6-20 且字符合法；无效类含过短、过长、非法字符、为空、非字符串等。密码有效类为长度 8-16 且同时含字母数字；无效类含过短、过长、只字母、只数字、为空。边界用户名取 5、6、7、19、20、21 位；密码取 7、8、9、15、16、17 位并组合字母数字。决策表条件可为“用户名有效”“密码规则有效”“两次密码一致”“已勾选协议”，动作是提交成功或分别提示。六条用例应至少覆盖：全有效成功；用户名过短而其他有效；用户名含非法字符；密码仅数字；确认不一致；未勾选协议。每条写编号、前置、输入、步骤、预期、实际栏。场景法补充首次进入欢迎提示、有效注册后自动登录、返回后重复提交、快速双击防止重复创建、注册链接跳转后返回。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "无效等价类用例一次只覆盖一个无效类"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "状态测试与场景测试综合",
    "explanation": "参考：基本流为打开登录页→已有效会话直接首页或正常输入→校验成功→记录时间→进入首页；备选流含空值、错误密码、不存在用户、超时；异常流含连续 3 次失败锁定、锁定期内正确密码仍拒绝、15 分钟后恢复、退出会清理会话、网络中断后重试、已登录用户重复登录。状态表应把“触发事件+当前状态→输出+下一状态”写清。测试用例至少包括 0-2 次失败状态区分、第 3 次进入锁定、锁定到期恢复、成功登录后返回和重复提交。只做表单级等价类只能看单次输入/输出，容易漏掉失败计数累积、锁定时间、重复会话、返回刷新和历史零钱或其他状态依赖问题；还应用 @MethodSource 等连续调用并逐步断言。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "当前状态 + 事件 → 输出 + 下一状态"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "白盒覆盖综合计算",
    "explanation": "参考表：T1 A=2,B=0,Y=2 → C1T,C2T,D1T,C3T,C4T,D2T；T2 A=2,B=1,Y=1 → T,F,T,T,F,T；T3 A=1,B=0,Y=2 → F,T,F,F,T,T；T4 A=1,B=1,Y=1 → F,F,F,F,F,F，能覆盖各自四种形式组合并满足条件、判定、判定/条件覆盖。不可行组合包括 C1=F 且 C3=T，因为 A≤1 与 A=2 矛盾。短路下 T2/T4 的 C4、T3/T4 的 C2 可能未求值，若工具按求值次数统计，要改用非短路表达式或调整输入使后置条件实际执行；还应补 A=1、A=2 的边界 A=0/1/2/3，B=-1/0/1，Y=0/1/2，并验证 X、Z 的实际赋值为 1/2、3/4。最后指出条件组合覆盖仍不是全路径覆盖，需结合业务风险选择路径或数据流用例。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "C1:A>1；C2:B==0；C3:A==2；C4:Y>1"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "基本路径与数据流综合",
    "explanation": "参考步骤：把输入/初始化、循环条件、if 判断、累加、回边、输出对应为节点；while 和 if 各贡献一个判定，按 P+1 得 V(G)=3（若编译器/工具把短路等额外计入，需说明口径）。基本路径可取：不进入循环直接输出；进入循环但条件为假；进入循环且条件为真并累加；通过增加一条独立路径覆盖结束前最后一次回边/输出，具体基本集须与所画图一致。测试输入至少包括 0、负数、一个正整数、多个混合值，预期分别验证 count=0/0/1/多个。数据流部分标出 count 的初始化定义、循环内重定义和最终使用，检查 0 次、1 次、多次循环的 def-use 与 dc-path；尤其验证 count 在每轮之前保持、循环后使用最新值，避免旧值或未初始化缺陷。",
    "chapters": [
      "第8章 软件测试设计技术"
    ],
    "formulas": [
      "V(G)=E-N+2=P+1"
    ],
    "count": 1,
    "questionTypes": [
      "综合"
    ]
  },
  {
    "title": "测试级别与集成测试综合",
    "explanation": "参考：组件级验证各模块方法、边界和异常；orderService 上层可用桩模拟 pay/inventory，payService 可用驱动调用。调用层级 root 为 orderUI，第 1 层 orderService、refundService，第 2 层 payService、inventoryService。自顶向下广度优先顺序：orderUI→orderService→refundService→payService→inventoryService，未完成下层用桩。自底向上：先组件测试 payService、inventoryService 两个叶子，用驱动分别测试 orderService 对二者的调用、refundService 对 payService 的调用，再集成到 orderUI；驱动随真实上层加入逐步移除。系统级验证下单、支付、库存扣减、退款、超时、重复提交、并发、性能、安全和兼容；验收覆盖 UAT、",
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
    "explanation": "参考：用等价类和边界值整理票种、线路、金额、不足、不可找零；单次组合用 @ParameterizedTest 和 @CsvSource，连续“第一次找零→第二次无法找零”用 @MethodSource 在夹具中连续调用并每步断言；用 @Test 验证未知票种/异常。JUnit 5 必须用 org.junit.jupiter.api.Test 和 Assertions，检查 expected/actual 顺序、错误消息和独立夹具。执行 mvn clean test 生成结果，再由 Allure 生成报告；核对执行数与数据行、通过/失败/跳过、断言差异、日志和状态依赖。评价 AI：检查框架版本、API、预期值；覆盖正常/边界/异常/组合/连续状态；运行并通过覆盖或变异指标找缺口；人工补用例并记录修改。接入 CI：合入或提交触发检出、构建、静态检查、单元、集成、参数化、报告归档，失败阻断合入并通知；性能/UI 冒烟按计划执行，稳定回",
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
  }
];

window.QUALITY_ASSURANCE_BANK_META = {
  "heroTitle": "第 8、6、3 章优先：把方法步骤和答题表写出来",
  "heroText": "题库依据学习通学生版 PPT、课程 PDF 和 13 项作业整理。按建议分值，简答与综合占 75.9%；每题都包含答案、评分点、知识点和常用公式。",
  "examPlan": [
    "第一阶段：按选择、填空、判断快速扫清定义和公式。",
    "第二阶段：闭卷完成简答与综合，必须在纸上写表格、路径或步骤。",
    "第三阶段：打开答案核对评分点，把漏掉的依据、用例和结论加入错题本。",
    "第四阶段：随机自测并重做错题，最后回到第 8、6、3 章知识卡速览。"
  ]
};
