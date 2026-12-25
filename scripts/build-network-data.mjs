import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.resolve(siteRoot, "..", "..");
const exercisePath = path.join(workspaceRoot, "计算机网络复习手册（习题原题＋详细答案）.md");
const knowledgePath = path.join(workspaceRoot, "计算机网络复习手册（知识点版）.md");

const exerciseMarkdown = fs.readFileSync(exercisePath, "utf8").replace(/\r/g, "");
const knowledgeMarkdown = fs.readFileSync(knowledgePath, "utf8").replace(/\r/g, "");

const chapterInfo = {
  1: {
    label: "第1章 计算机网络概述",
    title: "计算机网络概述",
    knowledge:
      "掌握网络定义与分类、电路交换和分组交换、时延等性能指标，以及协议、服务与五层体系结构。",
  },
  2: {
    label: "第2章 物理层",
    title: "物理层",
    knowledge:
      "掌握物理层接口、编码与调制、奈氏准则、香农公式、传输媒体、复用技术和常见宽带接入方式。",
  },
  3: {
    label: "第3章 数据链路层",
    title: "数据链路层",
    knowledge:
      "重点掌握 CRC、以太网帧、CSMA/CD、最短帧长、交换机自学习、VLAN，以及无线局域网 CSMA/CA 和 RTS/CTS。",
  },
  4: {
    label: "第4章 网络层",
    title: "网络层",
    knowledge:
      "重点掌握 IPv4 分类与 CIDR、ARP、最长前缀匹配、分片、VLSM、路由器、VPN/NAT 和 IPv6。",
  },
  6: {
    label: "第6章 应用层",
    title: "应用层",
    knowledge:
      "重点掌握 DNS 递归与迭代解析、HTTP 连接和 RTT、SMTP/POP3/IMAP、MIME、FTP 双连接和 DHCP。",
  },
};

const comprehensiveIds = new Set([
  "1-3",
  "3-31",
  "3-41",
  "4-21",
  "4-27",
  "4-28",
  "4-29",
  "4-30",
  "4-33",
  "4-47",
  "6-12",
]);

const calculationIds = new Set([
  "1-10",
  "1-11",
  "1-14",
  "1-21",
  "2-7",
  "2-8",
  "2-14",
  "3-5",
  "3-6",
  "3-27",
  "3-30",
  "3-33",
  "3-34",
  "4-10",
  "4-18",
  "4-22",
  "4-26",
  "4-31",
  "4-32",
  "6-23",
]);

const formulas = {
  "1-10": "T电路=s+x/b+kd；T分组=(n+k−1)p/b+kd，n=⌈x/p⌉",
  "1-11": "p=√[x·h/(k−1)]（k>1）",
  "1-14": "发送时延=L/R；传播时延=D/v",
  "1-21": "首部占比=Nh/(M+Nh)",
  "2-7": "数据率=码元速率×log₂V",
  "2-8": "C=W log₂(1+S/N)；SNR(dB)=10 lg(S/N)",
  "2-14": "CDMA 判定：R·S/m 为 +1→1，−1→0，0→未发送",
  "3-5": "CRC：生成多项式 P(X)=X⁴+X+1 → 除数 10011",
  "3-6": "CRC：生成多项式 P(X)=X³+1 → 除数 1001",
  "3-27": "单程 τ=L/v；最短帧长 Lmin=2τR",
  "3-30": "集线器共享总带宽；交换机每端口可独享",
  "3-31": "a=τ/T0；站点到集线器距离为 d 时，最远两站间 τ=2d/v",
  "3-33": "a=τ/T0；T0=帧长/发送速率",
  "3-34": "两次重传内成功：1/2+(1/2)(3/4)=7/8",
  "4-10": "A、B、C 类主机数：2^24−2、2^16−2、2^8−2",
  "4-18": "每片数据最多 1040 bit，但须取 8 B 的倍数，因此取 1024 bit",
  "4-21": "/20 分成 16 个 /24",
  "4-22": "每片数据最多 MTU−20=1480 B；片偏移=字节偏移/8",
  "4-26": "网络地址=IP AND 掩码；/20 主机号占 12 位",
  "4-31": "地址块大小=2^(32−前缀长度)",
  "4-32": "网络地址=IP AND 255.255.255.224",
  "4-33": "64、32、16、4 个地址分别对应 /26、/27、/28、/30",
  "6-12": "非持续串行 8 RTT；并行 4 RTT；持续非流水线 5 RTT；持续流水线 3 RTT",
  "6-23": "Base64：3 B→4 B；总长=编码长度+每行 CRLF",
};

const examTypeOrder = ["选择", "填空", "简答", "计算", "综合"];

function inferChapter(text) {
  if (/电路交换|分组交换|协议与服务|运输层功能|五层原理体系结构|网络分层与访问流程/.test(text)) return 1;
  if (/曼彻斯特|信道极限容量|奈氏准则|CDMA|时分复用|波分复用|光纤接入|物理层接口/.test(text)) return 2;
  if (/CRC|交换机|CSMA|VLAN|无线局域网|RTS\/CTS|SIFS/.test(text)) return 3;
  if (/IPv6|IPv4|ARP|NAT|NAPT|CIDR|VLSM|子网|掩码|路由|IP地址|IP 地址|IP 服务|网络地址|最长前缀|TTL|网络层/.test(text)) return 4;
  if (/DNS|HTTP|Cookie|SMTP|电子邮件|FTP|DHCP|Web|域名/.test(text)) return 6;
  return 0;
}

function examQuestion(id, category, source, question, answer, explanation, knowledgeTitle, knowledge, formula = "", images = []) {
  const chapter = inferChapter(knowledgeTitle) || inferChapter(question) || 1;
  const chapterLabel = chapterInfo[chapter]?.label || "考试题型专项";
  return {
    id: `NET-EXAM-${id}`,
    category,
    subtype: category,
    chapter,
    chapterLabel,
    source,
    sourceDetail: `${source} · ${id}`,
    question,
    answer,
    explanation,
    url: "",
    images,
    knowledgeTitle,
    knowledge,
    formula,
    priority: true,
    priorityWeight: 3,
    originalNumber: `EXAM-${id}`,
  };
}

const selectionItems = [
  examQuestion(
    "选择-01",
    "选择",
    "题型专项",
    "计算机网络中，IP 层向上提供的服务是（ ）。\nA. 面向连接、可靠交付\nB. 无连接、尽最大努力交付\nC. 进程到进程的可靠字节流\nD. 只提供物理线路连接",
    "B",
    "IP 是无连接的数据报服务，不保证可靠、有序或不丢包；可靠传输由 TCP 等高层协议负责。",
    "IP 服务模型",
    "IP 提供无连接、尽最大努力交付的数据报服务。",
  ),
  examQuestion(
    "选择-02",
    "选择",
    "题型专项",
    "按本教材约定，曼彻斯特编码中比特 1 和比特 0 的位中心跳变分别是（ ）。\nA. 1 上跳、0 下跳\nB. 1 不跳、0 上跳\nC. 1 下跳、0 上跳\nD. 1 和 0 都上跳",
    "C",
    "曼彻斯特编码每位中心都跳变；本教材规定 1 为高到低，即下跳，0 为低到高，即上跳。",
    "曼彻斯特编码",
    "1 为高→低，0 为低→高。",
  ),
  examQuestion(
    "选择-03",
    "选择",
    "题型专项",
    "有噪声信道的极限数据率应使用（ ）计算。\nA. 奈氏准则\nB. 香农公式\nC. 最短帧长公式\nD. 时延带宽积",
    "B",
    "香农公式把信噪比考虑在内：C=W log₂(1+S/N)。奈氏准则针对无噪声理想低通信道。",
    "信道极限容量",
    "香农公式 C=W log₂(1+S/N)。",
    "C=W log₂(1+S/N)",
  ),
  examQuestion(
    "选择-04",
    "选择",
    "题型专项",
    "数据链路层采用 CRC 的主要作用是（ ）。\nA. 自动纠正所有比特错误\nB. 检出差错但不自动保证可靠传输\nC. 为帧分配 MAC 地址\nD. 防止网络拥塞",
    "B",
    "CRC 通过模 2 除法检测差错；发现错误通常丢弃，可靠传输还需要确认和重传。",
    "CRC 差错检测",
    "CRC 只能检错，发现错误后可交给高层或可靠机制处理。",
  ),
  examQuestion(
    "选择-05",
    "选择",
    "题型专项",
    "以太网交换机自学习 MAC 地址时，记录的是（ ）。\nA. 目的 MAC 与入接口\nB. 源 MAC 与入接口\nC. IP 地址与出接口\nD. 源端口号与目的端口号",
    "B",
    "交换机收到帧后先学习“源 MAC—入接口”，再用目的 MAC 查表决定转发或泛洪。",
    "交换机自学习",
    "交换机根据源 MAC 建立地址表，根据目的 MAC 转发。",
  ),
  examQuestion(
    "选择-06",
    "选择",
    "题型专项",
    "在 CSMA/CD 中，为保证发送站能在发送期间检测到最远端冲突，帧的发送时间应不小于（ ）。\nA. 单程传播时延 τ\nB. 往返传播时延 2τ\nC. RTT 的一半\nD. 排队时延",
    "B",
    "冲突信号从最远端返回需要往返时延 2τ，因此最短帧发送时间不小于 2τ。",
    "CSMA/CD 最短帧",
    "最短帧长 Lmin=2τR。",
    "Lmin=2τR",
  ),
  examQuestion(
    "选择-07",
    "选择",
    "题型专项",
    "ARP 查询和 ARP 响应通常分别使用（ ）。\nA. 单播、广播\nB. 广播、单播\nC. 广播、广播\nD. 任播、组播",
    "B",
    "请求方不知道目标 MAC，只能广播询问；目标主机已经知道请求方 MAC，使用单播回答。",
    "ARP",
    "ARP 请求广播，ARP 响应单播。",
  ),
  examQuestion(
    "选择-08",
    "选择",
    "题型专项",
    "IPv4 分片时，除最后一片外，每片的数据长度必须是（ ）的整数倍。\nA. 4 B\nB. 8 B\nC. 16 B\nD. 64 B",
    "B",
    "片偏移字段以 8 B 为单位，因此除最后一片外的分片数据长度必须是 8 B 的整数倍。",
    "IPv4 分片",
    "片偏移单位是 8 B，分片数据除最后一片外也要按 8 B 对齐。",
  ),
  examQuestion(
    "选择-09",
    "选择",
    "题型专项",
    "要让多台使用私有地址的主机同时共用一个全球 IP，NAT 路由器应使用（ ）。\nA. 只转换 IP\nB. 同时转换 IP 和端口\nC. 只转换 MAC\nD. 只转换 TTL",
    "B",
    "NAPT 同时转换源 IP 和源端口，用不同端口区分多台内部主机。",
    "NAPT",
    "NAPT 使用“全球 IP+不同端口”区分多台内网主机。",
  ),
  examQuestion(
    "选择-10",
    "选择",
    "题型专项",
    "主机向本地域名服务器查询，本地域名服务器再向根、顶级和权威服务器逐级查询，这两个阶段通常分别是（ ）。\nA. 迭代、递归\nB. 递归、迭代\nC. 都是递归\nD. 都是迭代",
    "B",
    "主机把完整解析任务交给本地域名服务器，属于递归查询；本地服务器逐级获取下一步服务器地址，属于迭代查询。",
    "DNS 查询",
    "主机到本地通常递归，本地向上通常迭代。",
  ),
  examQuestion(
    "选择-11",
    "选择",
    "题型专项",
    "分组交换机收到一个分组后，通常采取的工作方式是（ ）。\nA. 只转发第一个比特\nB. 先存储完整分组，再按首部信息选择输出链路\nC. 建立一条独占的端到端物理通路\nD. 直接把分组发送给网络中所有主机",
    "B",
    "分组交换采用存储转发：交换机先收下完整分组，再根据目的地址等首部信息选择下一跳，并动态使用链路。",
    "分组交换",
    "分组交换的核心是分组化、带首部、存储转发和动态共享链路。",
  ),
  examQuestion(
    "选择-12",
    "选择",
    "题型专项",
    "关于电路交换，下列说法正确的是（ ）。\nA. 通信期间独占建立好的通信资源\nB. 每个分组都必须携带完整目的地址\nC. 无需建立连接即可任意发送分组\nD. 特别适合大量突发性计算机数据",
    "A",
    "电路交换先建立端到端通路，通话期间双方独占相应通信资源；资源利用率较低，但连续传输质量稳定。",
    "电路交换",
    "电路交换经历建立连接、通信和释放连接三个阶段。",
  ),
  examQuestion(
    "选择-13",
    "选择",
    "题型专项",
    "网络体系结构中，“下层通过层间接口向相邻上层提供的能力”称为（ ）。\nA. 协议\nB. 协议数据单元\nC. 服务\nD. 语法",
    "C",
    "服务是下层向上层提供的垂直能力；协议是对等层之间的水平通信规则。",
    "协议与服务",
    "协议是水平规则，服务是垂直能力。",
  ),
  examQuestion(
    "选择-14",
    "选择",
    "题型专项",
    "五层原理体系结构中，负责“进程到进程通信”的是（ ）。\nA. 物理层\nB. 运输层\nC. 网络层\nD. 数据链路层",
    "B",
    "运输层利用端口区分进程，实现端到端、进程到进程通信；网络层负责主机到主机及分组跨网转发。",
    "运输层功能",
    "运输层负责进程到进程通信，网络层负责主机到主机的分组交付。",
  ),
  examQuestion(
    "选择-15",
    "选择",
    "题型专项",
    "其他条件不变，只提高链路的数据发送速率，下列说法正确的是（ ）。\nA. 传播时延也会按相同比例降低\nB. 传播时延一定增大\nC. 发送时延和传播时延都会消失\nD. 发送时延降低，但传播时延基本不变",
    "D",
    "发送时延=L/R，提高速率R会减小发送时延；传播时延=D/v，只由距离和媒体传播速率决定。",
    "发送时延与传播时延",
    "提高带宽可以降低发送时延，不能降低传播时延。",
    "发送时延=L/R；传播时延=D/v",
  ),
  examQuestion(
    "选择-16",
    "选择",
    "题型专项",
    "分组交换把长报文划分为多个短分组的直接好处不包括（ ）。\nA. 出错时只需重传较少数据\nB. 便于各分组流水线转发\nC. 使网络永远不会发生拥塞\nD. 便于多个通信动态共享链路",
    "C",
    "分组化有利于减小重传代价、实现流水线转发和资源共享；但分组仍会排队、丢失，网络仍可能拥塞。",
    "分组交换",
    "短分组有利于差错恢复、流水线转发和动态复用，但不能消除拥塞。",
  ),
  examQuestion(
    "选择-17",
    "选择",
    "题型专项",
    "无噪声理想低通信道带宽为 W，每个码元可取 V 种状态，其最高数据率为（ ）。\nA. W log₂V\nB. 2W log₂V\nC. 2W V\nD. W(1+V)",
    "B",
    "奈氏准则给出最高码元速率2W，再乘以每码元log₂V个比特，得到2W log₂V。",
    "奈氏准则",
    "无噪声理想低通信道：C=2W log₂V。",
    "C=2W log₂V",
  ),
  examQuestion(
    "选择-18",
    "选择",
    "题型专项",
    "在 CDMA 中，接收序列与某用户码片序列的规格化内积为 −1，表示该用户（ ）。\nA. 发送1\nB. 发送0\nC. 没有发送\nD. 发生了冲突",
    "B",
    "规格化内积为+1表示发送1，−1表示发送0，0表示该用户未发送。",
    "CDMA 判定",
    "内积结果：+1→1，−1→0，0→未发送。",
  ),
  examQuestion(
    "选择-19",
    "选择",
    "题型专项",
    "把时间划分为周期帧，并为各用户分配固定时隙的复用技术是（ ）。\nA. TDM\nB. WDM\nC. CDMA\nD. HFC",
    "A",
    "时分复用TDM让不同用户使用不同时间时隙；统计TDM则按需动态分配时隙。",
    "时分复用",
    "TDM按时间时隙划分信道。",
  ),
  examQuestion(
    "选择-20",
    "选择",
    "题型专项",
    "在同一根光纤中同时传输多个不同波长光载波，属于（ ）。\nA. TDM\nB. CDMA\nC. WDM\nD. 统计时分复用",
    "C",
    "波分复用WDM按光波长区分各路信号，本质上可看作光的频分复用。",
    "波分复用",
    "WDM在一根光纤中复用多个波长。",
  ),
  examQuestion(
    "选择-21",
    "选择",
    "题型专项",
    "FTTx 技术的主要特点是（ ）。\nA. 只能利用同轴电缆传输电视信号\nB. 把光纤延伸到家庭、楼宇、路边或小区附近\nC. 必须经过传统电话交换机建立电路\nD. 只能使用卫星传输数据",
    "B",
    "FTTx中的x表示光纤到达的位置，如FTTH、FTTB、FTTC等，可提供较高带宽。",
    "光纤接入 FTTx",
    "FTTx表示光纤延伸到用户或用户附近的接入方式。",
  ),
  examQuestion(
    "选择-22",
    "选择",
    "题型专项",
    "物理层接口规定接口线路的电压范围、阻抗和信号速率等内容，属于（ ）。\nA. 机械特性\nB. 功能特性\nC. 电气特性\nD. 过程特性",
    "C",
    "电气特性描述电压、电流、阻抗和信号速率等电气参数；机械特性描述连接器几何结构。",
    "物理层接口特性",
    "物理层接口有机械、电气、功能、过程四项特性。",
  ),
  examQuestion(
    "选择-23",
    "选择",
    "题型专项",
    "以太网交换机收到一个目的 MAC 不在地址表中的单播帧时，通常（ ）。\nA. 一定丢弃\nB. 只从入接口发回\nC. 向除入接口外的其他接口泛洪\nD. 修改目的 IP 后转发",
    "C",
    "未知目的单播需要泛洪到除入接口外的其他端口；广播帧也会泛洪，已知目的单播则只从对应端口转发。",
    "交换机转发",
    "未知单播和广播泛洪，已知单播按表转发。",
  ),
  examQuestion(
    "选择-24",
    "选择",
    "题型专项",
    "以太网 VLAN 的主要作用是（ ）。\nA. 增加链路传播速度\nB. 把端口逻辑划分为多个广播域\nC. 把 IP 地址自动转换为 MAC 地址\nD. 自动为所有主机配置 DNS",
    "B",
    "VLAN在一个物理交换网络上划分多个逻辑局域网，使不同VLAN的二层广播相互隔离。",
    "VLAN",
    "VLAN可以隔离广播域，但不直接提高物理链路速率。",
  ),
  examQuestion(
    "选择-25",
    "选择",
    "题型专项",
    "无线局域网采用 CSMA/CA 而不是 CSMA/CD，最主要原因是（ ）。\nA. 无线设备没有 MAC 地址\nB. 无线网络不需要确认\nC. 无线只能使用光纤传输\nD. 发送时很难可靠检测冲突且存在隐蔽站",
    "D",
    "无线发送信号远强于接收到的信号，冲突检测困难；隐蔽站还可能同时向同一接入点发送。",
    "无线局域网 CSMA/CA",
    "无线冲突检测困难，因此采用冲突避免和ACK确认。",
  ),
  examQuestion(
    "选择-26",
    "选择",
    "题型专项",
    "802.11 中使用 RTS/CTS 的主要目的是（ ）。\nA. 传输电子邮件正文\nB. 预约信道，缓解隐蔽站冲突\nC. 给主机分配 IP 地址\nD. 进行路由聚合",
    "B",
    "发送站先发RTS，AP返回CTS；监听CTS的站点按持续期设置NAV并推迟发送，从而保护当前传输。",
    "RTS/CTS 与 NAV",
    "RTS/CTS用于信道预约，其他站点根据持续期设置NAV。",
  ),
  examQuestion(
    "选择-27",
    "选择",
    "题型专项",
    "802.11 中，SIFS 的主要用途是（ ）。\nA. 用于拨号建立连接\nB. 用于分配 CIDR 前缀\nC. 作为较短间隔，让 ACK、CTS 等当前事务中的帧优先发送\nD. 作为最长等待时间，禁止帧发送",
    "C",
    "SIFS是最短帧间间隔，用于ACK、CTS或同一事务中的后续帧；普通新竞争要先等待更长的DIFS。",
    "SIFS 与 DIFS",
    "SIFS短、优先级高；DIFS较长，用于普通新传输。",
  ),
  examQuestion(
    "选择-28",
    "选择",
    "题型专项",
    "以太网接收方用 CRC 检查出一帧有差错后，通常采取的措施是（ ）。\nA. 自动纠正每个错误比特\nB. 向源主机发送 TCP ACK\nC. 把该帧广播给所有主机\nD. 丢弃该帧，由高层决定是否重传",
    "D",
    "以太网采用不可靠交付，CRC发现错误后直接丢弃，不负责确认和重传；可靠性由上层协议处理。",
    "CRC 与以太网差错处理",
    "CRC用于检错；以太网丢弃差错帧，不保证可靠交付。",
  ),
  examQuestion(
    "选择-29",
    "选择",
    "题型专项",
    "已知子网掩码后，求某 IP 地址的网络地址应进行（ ）。\nA. 十进制加法\nB. 按位与 AND\nC. 按位或 OR\nD. 二进制补码乘法",
    "B",
    "将32位IP地址与32位子网掩码逐位AND，主机位变成0，即得到网络地址。",
    "网络地址",
    "网络地址=IP地址 AND 子网掩码。",
    "网络地址=IP AND 掩码",
  ),
  examQuestion(
    "选择-30",
    "选择",
    "题型专项",
    "路由表同时匹配目的前缀 142.150.0.0/16 和 142.150.71.128/28 时，路由器应选择（ ）。\nA. /16，因为范围更大\nB. 任意一个均可\nC. /28，因为前缀更长、更具体\nD. 默认路由",
    "C",
    "路由器采用最长前缀匹配；/28比/16更长，表示更具体的网络范围，应优先选择。",
    "最长前缀匹配",
    "匹配项中前缀最长的路由优先。",
  ),
  examQuestion(
    "选择-31",
    "选择",
    "题型专项",
    "下列地址中，属于 IPv4 私有地址的是（ ）。\nA. 8.8.8.8\nB. 172.15.1.1\nC. 192.168.10.20\nD. 202.100.10.1",
    "C",
    "私有地址块为10/8、172.16/12、192.168/16；172.15不在172.16/12中。",
    "IPv4 私有地址",
    "私有地址块：10/8、172.16/12、192.168/16。",
  ),
  examQuestion(
    "选择-32",
    "选择",
    "题型专项",
    "IPv4 首部中 TTL 字段的主要作用是（ ）。\nA. 标识发送方端口\nB. 每经路由器减1，减到0时丢弃，防止分组无限循环\nC. 保存目的 MAC 地址\nD. 表示 TCP 窗口大小",
    "B",
    "TTL限制数据报可经过的路由器数量，减到0时路由器丢弃并通常发送ICMP时间超过报文。",
    "TTL",
    "TTL逐路由器减1，用于防止路由环路中的无限转发。",
  ),
  examQuestion(
    "选择-33",
    "选择",
    "题型专项",
    "关于 IPv6，下列说法正确的是（ ）。\nA. 地址长度32位\nB. 使用广播而不是多播\nC. 首部检验和比 IPv4 更长\nD. 地址128位，没有广播地址，也没有首部检验和",
    "D",
    "IPv6地址为128位，基本目的地址类型是单播、多播和任播，没有广播；固定首部40 B，不设首部检验和。",
    "IPv6 特点",
    "IPv6：128位地址、40 B固定首部、无广播、无首部检验和。",
  ),
  examQuestion(
    "选择-34",
    "选择",
    "题型专项",
    "主机 A 与主机 B 不在同一局域网，A 发送 IP 数据报给 B 时，A 的 ARP 通常解析（ ）。\nA. B 的 MAC 地址\nB. 默认路由器接口的 MAC 地址\nC. DNS 服务器的端口号\nD. TCP 确认号",
    "B",
    "跨网络时，A先把数据报交给默认路由器，因此应先解析下一跳路由器接口的MAC；最终目的IP仍是B的IP。",
    "跨网络 ARP",
    "ARP解析同一链路上的下一跳MAC，不直接解析远端主机的MAC。",
  ),
  examQuestion(
    "选择-35",
    "选择",
    "题型专项",
    "HTTP 本身是无状态协议，网站用来识别同一用户会话的常见机制是（ ）。\nA. ARP\nB. TTL\nC. Cookie\nD. CRC",
    "C",
    "服务器可通过Set-Cookie给浏览器分配标识，浏览器后续请求自动携带Cookie，服务器据此识别会话。",
    "HTTP 与 Cookie",
    "HTTP本身不记状态，Cookie用于维护会话。",
  ),
  examQuestion(
    "选择-36",
    "选择",
    "题型专项",
    "同一服务器上的 HTML 页面引用3个小图片。忽略发送时间和连接释放时间，采用 HTTP 持续连接流水线方式，完整接收约需（ ）。\nA. 1 RTT\nB. 3 RTT\nC. 5 RTT\nD. 8 RTT",
    "B",
    "TCP建链1 RTT；主HTML请求响应1 RTT；随后3个图片请求流水线发送并接收约1 RTT，共3 RTT。",
    "HTTP 流水线",
    "持续连接流水线：建链、主文档、并行请求响应各约1 RTT。",
    "持续流水线约3 RTT",
  ),
  examQuestion(
    "选择-37",
    "选择",
    "题型专项",
    "关于电子邮件协议，下列说法正确的是（ ）。\nA. SMTP用于发送和服务器间投递，POP3/IMAP用于读取邮件\nB. POP3用于发送邮件，SMTP用于下载附件\nC. IMAP只能发送纯文本邮件\nD. SMTP一定使用UDP传送",
    "A",
    "SMTP负责推邮件，POP3或IMAP负责从接收服务器读取；SMTP使用TCP。",
    "电子邮件协议",
    "SMTP发送邮件，POP3/IMAP读取邮件；Webmail服务器间仍用SMTP。",
  ),
  examQuestion(
    "选择-38",
    "选择",
    "题型专项",
    "FTP 下载3个独立文件时，通常至少需要建立（ ）条TCP连接。\nA. 1\nB. 2\nC. 4\nD. 6",
    "C",
    "FTP通常有1条控制连接，每个文件各建立1条数据连接，共1+3=4条。",
    "FTP 双连接",
    "FTP控制连接贯穿会话，每个文件通常另建一条数据连接。",
  ),
  examQuestion(
    "选择-39",
    "选择",
    "题型专项",
    "新接入主机不知道自己的 IP 地址和 DHCP 服务器位置，发送的第一个 DHCP 典型报文是（ ）。\nA. 广播 Discover\nB. 单播 ACK\nC. 组播 DNS 查询\nD. 单播 HTTP 请求",
    "A",
    "DHCP过程为Discover、Offer、Request、ACK；初始Discover必须广播，让同一广播域中的服务器都能收到。",
    "DHCP",
    "DHCP四步：Discover→Offer→Request→ACK。",
  ),
  examQuestion(
    "选择-40",
    "选择",
    "题型专项",
    "关于 DNS 根域名服务器，下列说法正确的是（ ）。\nA. 数据库中直接保存全球所有网站IP\nB. 根服务器向所有用户直接返回网页\nC. 根服务器不使用任何下级域名服务器\nD. 根服务器主要管理根区，并转介到相应的顶级域名服务器",
    "D",
    "根服务器并不保存全球全部主机记录，而是把查询转介到对应顶级域服务器，再由下级服务器继续解析。",
    "DNS 根服务器",
    "根服务器主要提供转介，权威服务器保存本区正式数据。",
  ),
];

const fillItems = [
  ["填空-01", "发送时延的计算公式是____。", "数据长度/发送速率（L/R）", "发送时延由数据量和发送速率决定。", "发送时延", "发送时延=L/R", "L/R"],
  ["填空-02", "传播时延的计算公式是____。", "信道长度/传播速率（D/v）", "传播时延由距离和媒体传播速率决定，与带宽无关。", "传播时延", "传播时延=D/v", "D/v"],
  ["填空-03", "无噪声理想低通信道的奈氏准则为____。", "C=2W log₂V", "W 是带宽，V 是每个码元可取的状态数。", "奈氏准则", "C=2W log₂V", "C=2W log₂V"],
  ["填空-04", "有噪声信道的香农公式为____。", "C=W log₂(1+S/N)", "香农公式同时考虑带宽和信噪比。", "香农公式", "C=W log₂(1+S/N)", "C=W log₂(1+S/N)"],
  ["填空-05", "曼彻斯特编码中，比特 1 在码元中心发生____跳变。", "高电平到低电平（下跳变）", "本教材规定 1 下跳、0 上跳。", "曼彻斯特编码", "1 下跳、0 上跳"],
  ["填空-06", "按固定时隙划分信道并分配给不同用户的技术是____。", "时分复用 TDM", "TDM 将时间划成周期时隙。", "信道复用", "TDM 按时隙复用"],
  ["填空-07", "在同一根光纤中复用多个不同波长光载波的技术是____。", "波分复用 WDM", "WDM 本质上是光的频分复用。", "信道复用", "WDM 按波长复用"],
  ["填空-08", "CRC 采用____运算求余数。", "模 2 运算（异或）", "模 2 除法不进位、不借位。", "CRC", "模 2 运算即异或"],
  ["填空-09", "普通以太网帧的最小长度是____字节。", "64 B", "最短帧长由争用期决定；普通以太网帧长为64～1518 B。", "以太网帧", "普通以太网帧长64～1518 B"],
  ["填空-10", "交换机建立 MAC 地址表时学习的是帧的____地址。", "源 MAC", "交换机先学习源 MAC—入接口，再查目的 MAC。", "交换机自学习", "按源 MAC 学习"],
  ["填空-11", "802.11 中用于预约信道的两个控制帧是____。", "RTS 和 CTS", "发送站发 RTS，AP 回 CTS，其他站按持续期设置 NAV。", "无线局域网", "RTS/CTS 预约信道"],
  ["填空-12", "CIDR 中，网络地址等于 IP 地址与子网掩码进行____运算。", "按位与 AND", "逐位 AND 后主机位为0。", "CIDR", "IP AND 掩码"],
  ["填空-13", "路由器转发分组时采用____作为选路原则。", "最长前缀匹配", "匹配项中前缀越长越具体。", "路由转发", "最长前缀匹配"],
  ["填空-14", "私有地址块包括 10/8、172.16/12 和____。", "192.168/16", "这三段地址不在公网路由。", "私有地址", "10/8、172.16/12、192.168/16"],
  ["填空-15", "ARP 请求使用____帧发送。", "广播", "请求方不知道目标 MAC；响应则使用单播。", "ARP", "ARP 请求广播、响应单播"],
  ["填空-16", "IPv4 片偏移字段的单位是____字节。", "8 B", "片偏移数值等于字节偏移量除以8。", "IPv4 分片", "片偏移单位8 B"],
  ["填空-17", "IPv6 地址长度为____位。", "128 位", "IPv6 固定首部长40 B，地址128位。", "IPv6", "IPv6 地址128位"],
  ["填空-18", "DNS 中，主机向本地域名服务器通常使用____查询。", "递归", "本地服务器再向上通常使用迭代查询。", "DNS", "主机到本地递归，本地向上迭代"],
  ["填空-19", "发送邮件使用____协议，读取邮件可使用 POP3 或 IMAP。", "SMTP", "SMTP 推邮件；POP3/IMAP 读取邮件。", "电子邮件", "SMTP 发送，POP3/IMAP 读取"],
  ["填空-20", "DHCP 四步过程的英文首字母顺序是____。", "DORA（Discover、Offer、Request、ACK）", "客户先广播发现，再接受方案、请求和确认。", "DHCP", "Discover→Offer→Request→ACK"],
].map(([id, question, answer, explanation, title, knowledge, formula]) =>
  examQuestion(id, "填空", "题型专项", question, answer, explanation, title, knowledge, formula),
);

const extraComprehensiveItems = [
  examQuestion(
    "综合-IP-01",
    "综合",
    "课本例题·IP规划与设计",
    `【课本例4-3】假定某 ISP 已拥有地址块 206.0.64.0/18。某大学从该 ISP 获得地址块 206.0.68.0/22，并需要分配给各系。若一系有 500 台主机，二系有 250 台主机，三系和四系各有 100 台主机，试给每个系分配 CIDR 地址块。若一系和二系还需要将所得地址块各自平均分配给 4 个实验室，三系和四系需要将所得地址块各自平均分配给 2 个实验室，请给出最后各 CIDR 地址块的网络前缀。`,
    `（1）一系需要 500+2=502 个地址，取 /23：206.0.68.0/23；二系取 /24：206.0.70.0/24；三系、 四系各取 /25：206.0.71.0/25、206.0.71.128/25。
（2）一系 /23 平均分成 4 个 /25：206.0.68.0/25、206.0.68.128/25、206.0.69.0/25、206.0.69.128/25。二系 /24 平均分成 4 个 /26：206.0.70.0/26、206.0.70.64/26、206.0.70.128/26、206.0.70.192/26。三系 /25 分成 2 个 /26：206.0.71.0/26、206.0.71.64/26。四系 /25 分成 2 个 /26：206.0.71.128/26、206.0.71.192/26。`,
    "先根据主机数加2确定最小地址块，再把大块分成等大的小块；每个子块必须按自身大小对齐。",
    "IP 地址规划与设计",
    "地址块需覆盖主机、网络地址和广播地址；VLSM 先分配大需求，再划分小需求。",
    "2^h ≥ 主机数+2",
  ),
  examQuestion(
    "综合-IP-02",
    "综合",
    "综合题专项·IP地址规划",
    `某公司获得地址块 192.168.10.0/24，需要给三个部门分配地址，各需要约 100、50、20 台主机，并为两条路由器点对点链路各预留一个 /30。请给出一种合理的 VLSM 方案；说明每个地址块的掩码、可用主机范围，并指出剩余地址。`,
    `100 台需要 /25（126 个可用地址）：192.168.10.0/25，主机范围 .1～.126；50 台需要 /26（62 个可用）：192.168.10.128/26，主机范围 .129～.190；20 台需要 /27（30 个可用）：192.168.10.192/27，主机范围 .193～.222。两条点对点链路可用 192.168.10.224/30、192.168.10.228/30。剩余 192.168.10.232/29 尚未分配。`,
    "先满足较大地址块并使起点对齐；每个普通子网减去网络地址和广播地址。",
    "VLSM 地址规划",
    "先确定每个需求所需前缀，再按地址块大小对齐分配。",
    "/25 有126个可用主机；/26 有62个；/27 有30个；/30 有2个",
  ),
  examQuestion(
    "综合-原理-01",
    "综合",
    "综合题专项·网络原理分析",
    `主机 A 的地址为 192.168.1.10/24，主机 B 的地址为 10.0.0.20/24，中间通过路由器 R 连接。R 的两个接口分别为 192.168.1.1/24 和 10.0.0.1/24。请分析 A 向 B 发送 IP 数据报时：源、目的 IP 地址怎样变化；A、R 和最后一段链路分别需要解析谁的 MAC；数据链路层的源、目的 MAC 怎样变化；TTL 发生了什么变化。`,
    `IP 数据报的源 IP 始终为192.168.1.10，目的 IP 始终为10.0.0.20。A 先发现目的网络不在本地，于是用 ARP 解析默认路由器接口192.168.1.1的 MAC；帧地址为“源=A的MAC，目的=R接口192.168.1.1的MAC”。路由器 R 收帧后拆去链路层首部，将 TTL 至少减1、重新计算首部检验和，再按10.0.0.0/24从另一接口转发；R 解析 B 的 MAC，新的帧为“源=R接口10.0.0.1的MAC，目的=B的MAC”。IP 地址负责端到端，MAC 地址只负责每一段链路。`,
    "跨网络时 IP 地址端到端保持不变，MAC 地址逐跳更换；ARP 在每一段链路上解析下一跳设备的硬件地址。",
    "端到端寻址与逐跳寻址",
    "IP 地址标识端到端接口，MAC 地址决定当前链路的下一跳交付。",
    "同一数据报跨网时：源/目的IP不变；MAC逐跳改变；TTL逐路由器减1",
  ),
  examQuestion(
    "综合-原理-02",
    "综合",
    "综合题专项·网络原理分析",
    `用户用浏览器访问 www.example.com。请按通信过程说明：DNS、TCP、IP、ARP、HTTP、以太网分别在做什么，并解释为什么 IP 是不可靠交付而 HTTP 仍能获得可靠页面。`,
    `浏览器先通过 DNS 把域名解析为 IP；随后 HTTP 客户与 Web 服务器建立 TCP 连接并发送 HTTP 请求。TCP 提供进程到进程的可靠字节流，通过序号、确认、重传和流量控制保证数据完整；TCP 报文交给 IP 后封装成 IP 数据报，IP 负责跨网转发但不保证可靠；在每一段局域网中，ARP 把下一跳 IP 解析为 MAC，以太网帧负责当前链路的帧传递。服务器的 HTTP 响应沿原连接返回，浏览器解析 HTML 并继续请求图片等对象。可靠性由 TCP 端到端提供，而不是由 IP 或以太网提供。`,
    "分层体系把可靠传输、端到端寻址、逐跳转发和链路交付分开，各层只负责自己的功能。",
    "网络分层与访问流程",
    "DNS 定位服务器；HTTP 规定应用交互；TCP 保证可靠字节流；IP 负责跨网交付；ARP 和以太网负责每一段链路。",
    "HTTP over TCP，TCP over IP；IP/以太网不保证端到端可靠",
  ),
];

function stripInlineMarkdown(text) {
  return String(text)
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/^\s*>\s?/gm, "")
    .trim();
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => stripInlineMarkdown(cell));
}

function markdownToText(markdown) {
  const lines = String(markdown).replace(/\r/g, "").split("\n");
  const output = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (/^\s*!\[.*\]\(.*\)\s*$/.test(line)) {
      index += 1;
      continue;
    }
    if (/^```/.test(line.trim())) {
      index += 1;
      const block = [];
      while (index < lines.length && !/^```/.test(lines[index].trim())) {
        block.push(lines[index].trimEnd());
        index += 1;
      }
      if (index < lines.length) index += 1;
      output.push(block.join("\n").trim());
      continue;
    }
    if (
      /^\s*\|/.test(line) &&
      index + 1 < lines.length &&
      /^\s*\|?\s*:?-{2,}/.test(lines[index + 1])
    ) {
      const headers = parseTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && /^\s*\|/.test(lines[index])) {
        const values = parseTableRow(lines[index]);
        if (values.some(Boolean)) {
          rows.push(
            values
              .map((value, cellIndex) => `${headers[cellIndex] || `第${cellIndex + 1}列`}：${value}`)
              .join("；"),
          );
        }
        index += 1;
      }
      output.push(rows.join("\n"));
      continue;
    }
    let cleaned = stripInlineMarkdown(line);
    if (/^#{1,6}\s+/.test(cleaned)) cleaned = cleaned.replace(/^#{1,6}\s+/, "");
    if (/^\s*[-*]\s+/.test(cleaned)) cleaned = cleaned.replace(/^\s*[-*]\s+/, "• ");
    output.push(cleaned);
    index += 1;
  }
  return output
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

function deployedImagePath(source) {
  if (source.includes("q3-41")) return "assets/network/q3-41.png";
  if (source.includes("q4-29-30")) return "assets/network/q4-29-30.png";
  if (source.includes("q4-47")) return "assets/network/q4-47.png";
  return "";
}

function extractImages(markdown) {
  return [...String(markdown).matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)]
    .map((match) => deployedImagePath(match[1]))
    .filter(Boolean);
}

function parsePriorityDetails(markdown) {
  const lines = markdown.split("\n");
  const start = lines.findIndex((line) => line.startsWith("## 一、最可能考的重点题"));
  const end = lines.findIndex((line, index) => index > start && line.startsWith("## 二、完整原题库"));
  const block = lines.slice(start + 1, end);
  const result = new Map();
  const order = [];
  let currentId = "";
  let collecting = false;
  let buffer = [];
  const flush = () => {
    if (!currentId) return;
    result.set(currentId, markdownToText(buffer.join("\n")));
    order.push(currentId);
  };
  for (const line of block) {
    const heading = line.match(/^#### ([1-6]-\d+)$/);
    if (heading) {
      flush();
      currentId = heading[1];
      collecting = false;
      buffer = [];
      continue;
    }
    if (currentId && line.startsWith("**详细答案：**")) {
      collecting = true;
      buffer = [line.replace("**详细答案：**", "")];
      continue;
    }
    if (collecting) buffer.push(line);
  }
  flush();
  return { result, order };
}

function parseFullQuestions(markdown) {
  const lines = markdown.split("\n");
  const start = lines.findIndex((line) => line.startsWith("## 二、完整原题库"));
  const block = lines.slice(start + 1);
  const questions = [];
  let current = null;
  let mode = "";
  const flush = () => {
    if (!current) return;
    const questionRaw = current.question.join("\n").trim();
    const answerRaw = current.answer.join("\n").trim();
    questions.push({
      id: current.id,
      question: markdownToText(questionRaw),
      answer: markdownToText(answerRaw),
      images: [...new Set([...extractImages(questionRaw), ...extractImages(answerRaw)])],
    });
  };
  for (const line of block) {
    if (/^#{2,3} /.test(line)) {
      flush();
      current = null;
      mode = "";
      continue;
    }
    const heading = line.match(/^#### ([1-6]-\d+)$/);
    if (heading) {
      flush();
      current = { id: heading[1], question: [], answer: [] };
      mode = "";
      continue;
    }
    if (!current) continue;
    if (line.startsWith("**题目（教材原题）：**")) {
      mode = "question";
      current.question.push(line.replace("**题目（教材原题）：**", ""));
      continue;
    }
    if (line.startsWith("**简答：**")) {
      mode = "answer";
      current.answer.push(line.replace("**简答：**", ""));
      continue;
    }
    if (line.startsWith("**答案要点：**")) {
      mode = "answer";
      current.answer.push(line.replace("**答案要点：**", ""));
      continue;
    }
    if (mode === "question") current.question.push(line);
    if (mode === "answer") current.answer.push(line);
  }
  flush();
  return questions;
}

function topicFor(id, question) {
  const text = question;
  const rules = [
    [/分组交换|电路交换|报文/, "电路交换与分组交换", "分组交换把报文分成小组，由交换机按首部存储转发并动态共享链路；电路交换先建连接、通信时独占资源。"],
    [/性能指标|发送时延|传播时延|时延|吞吐量|利用率/, "性能指标与时延", "发送时延=L/R，传播时延=D/v；提高速率只降低发送时延，不降低传播时延。"],
    [/协议|服务|体系结构|分层|协议栈|实体|对等层|协议数据单元/, "体系结构与协议服务", "协议是对等层间的水平通信规则，服务是下层向上层提供的垂直能力；五层结构由下到上为物理层、数据链路层、网络层、运输层、应用层。"],
    [/编码|曼彻斯特|不归零|码元|调制|基带/, "编码与调制", "曼彻斯特编码每位中心都跳变；本教材约定 1 为高到低，0 为低到高。"],
    [/奈氏|码元速率|信噪比|香农|极限容量/, "信道极限容量", "奈氏准则 C=2W log₂V；香农公式 C=W log₂(1+S/N)。"],
    [/CDMA|码分/, "CDMA 码分复用", "接收序列与用户码片做规格化内积：+1 为 1，−1 为 0，0 为未发送。"],
    [/复用|FDM|TDM|WDM|SONET|SDH|STM|OC-48/, "信道复用与数字传输", "复用让多路信号共享线路；FDM 按频率、TDM 按时隙、CDMA 按正交码区分用户。"],
    [/ADSL|HFC|FTTx|双绞线|传输媒体|导引|电话网拨号/, "传输媒体与宽带接入", "双绞线、同轴电缆、光纤属于导引型媒体；ADSL 利用电话铜线，HFC 利用有线电视网，FTTx 将光纤延伸到用户附近。"],
    [/CRC|生成多项式|余数/, "CRC 差错检测", "CRC 使用模 2 除法求余数；余数非 0 表示检出错误，但 CRC 只检错，不等于可靠传输。"],
    [/CSMA|以太网|集线器|交换机|VLAN|最短帧长|冲突/, "以太网与 CSMA/CD", "CSMA/CD 先听后发、边发边听、冲突停发并随机退避；最短帧长 Lmin=2τR，交换机按源 MAC 自学习。"],
    [/802\.11|无线局域网|Wi-Fi|WLAN|RTS|CTS|SIFS|DIFS|BSS|ESS|AP|NAV/, "无线局域网 CSMA/CA", "无线难以检测冲突，所以使用 CSMA/CA，并配合帧间间隔、RTS/CTS、NAV 和 ACK。"],
    [/IP地址|CIDR|子网|前缀|聚合|VLSM|地址块|分类编址/, "IPv4 编址与 CIDR", "网络地址=IP AND 掩码；路由器使用最长前缀匹配；VLSM 先按需求确定前缀长度，再按地址块对齐。"],
    [/ARP/, "ARP 地址解析", "ARP 请求广播、响应单播；跨网络通信时解析的是下一跳路由器接口的 MAC。"],
    [/IP 数据报|MTU|分片|片偏移|MF|TTL|检验和/, "IP 数据报与分片", "IPv4 固定首部 20 B；分片数据除最后一片外必须是 8 B 的倍数，片偏移也以 8 B 为单位。"],
    [/ICMP/, "ICMP", "ICMP 用于差错报告和查询；ping 使用回送请求和回答，tracert 利用 TTL 超时报文。"],
    [/路由器|交换机和路由器|排队/, "路由器转发与排队", "路由器执行最长前缀匹配、TTL 减 1、分片与重新封装；多输入争用同一输出时会产生输出排队。"],
    [/VPN|NAT|NAPT|专用地址/, "VPN、NAT 与 NAPT", "VPN 用公用互联网建立加密逻辑专用网；NAT 转换 IP，NAPT 同时转换 IP 和端口。"],
    [/IPv6|ICMPv6|请求结点地址|本地链路/, "IPv6", "IPv6 使用 128 位地址、固定首部 40 B，没有广播和首部检验和；过渡主要使用双协议栈和隧道。"],
    [/DNS|域名/, "DNS 域名系统", "DNS 是层次化分布式系统；主机到本地通常递归查询，本地向上通常迭代查询，并广泛使用高速缓存。"],
    [/HTTP|Cookie|Web|万维网|URL|HTML|超链接/, "万维网与 HTTP", "HTTP 基于 TCP、无状态；Cookie 维护会话，持续连接可减少建链，流水线可连续发请求。"],
    [/SMTP|电子邮件|邮件|POP|IMAP|MIME|base64/, "电子邮件协议", "SMTP 发送邮件，POP3/IMAP 读取邮件；MIME 支持附件和不同字符集。"],
    [/FTP/, "FTP 文件传送", "FTP 使用一条控制连接和按文件建立的数据连接；下载 3 个文件通常需要 4 条 TCP 连接。"],
    [/DHCP|协议参数/, "DHCP 动态配置", "DHCP 典型过程为 Discover、Offer、Request、ACK，可自动提供 IP、掩码、网关和 DNS。"],
  ];
  for (const [pattern, title, knowledge] of rules) {
    if (pattern.test(text) || pattern.test(id)) return { title, knowledge };
  }
  return { title: "计算机网络综合知识", knowledge: chapterInfo[Number(id.split("-")[0])].knowledge };
}

const priority = parsePriorityDetails(exerciseMarkdown);
const fullQuestions = parseFullQuestions(exerciseMarkdown);

const baseItems = fullQuestions.map((question) => {
  const [chapterText] = question.id.split("-");
  const chapter = Number(chapterText);
  const info = chapterInfo[chapter];
  const topic = topicFor(question.id, question.question);
  const isPriority = priority.result.has(question.id);
  const isCalculation = calculationIds.has(question.id);
  const isComprehensive = comprehensiveIds.has(question.id);
  const category = isComprehensive ? "综合" : isCalculation ? "计算" : "简答";
  return {
    id: `NET-${question.id}`,
    category,
    subtype: category,
    chapter,
    chapterLabel: info.label,
    source: isPriority ? "高频重点题" : "教材课后习题",
    sourceDetail: `《计算机网络教程》习题 ${question.id}${isPriority ? " · 重点详细解析" : " · 教材原题"}`,
    question: question.question,
    answer: question.answer,
    explanation: isPriority ? priority.result.get(question.id) : "",
    url: "",
    images: question.images,
    knowledgeTitle: topic.title,
    knowledge: topic.knowledge,
    formula: formulas[question.id] || "",
    priority: isPriority,
    priorityWeight: isPriority ? 2 : 1,
    originalNumber: question.id,
  };
});

const allItems = [
  ...selectionItems,
  ...fillItems,
  ...baseItems,
  ...extraComprehensiveItems,
];
const orderedItems = allItems.sort((left, right) => {
  const typeDiff = examTypeOrder.indexOf(left.category) - examTypeOrder.indexOf(right.category);
  if (typeDiff !== 0) return typeDiff;
  const priorityDiff = (right.priorityWeight || 0) - (left.priorityWeight || 0);
  if (priorityDiff !== 0) return priorityDiff;
  return 0;
});

function countBy(items, field) {
  return items.reduce((result, item) => {
    const key = item[field];
    result[key] = (result[key] || 0) + 1;
    return result;
  }, {});
}

function cleanChapterTitle(value) {
  return String(value)
    .replace(/^[一二三四五六七八九十]+、/, "")
    .replace(/[　 ]+/g, " ")
    .trim();
}

function extractFormulas(markdown) {
  const formulasInBlock = [];
  for (const match of String(markdown).matchAll(/```[^\n]*\n([\s\S]*?)```/g)) {
    const value = match[1].trim();
    if (value) formulasInBlock.push(value);
  }
  return formulasInBlock;
}

function buildKnowledgeCards(markdown) {
  const lines = markdown.split("\n");
  const cards = [];
  let chapterTitle = "";
  let subTitle = "";
  let rawBuffer = [];
  let inChapter = false;
  let chapterQuestionCount = 0;

  const chapterCounts = countBy(orderedItems, "chapterLabel");
  const pushSub = () => {
    if (!subTitle || !rawBuffer.join("\n").trim()) return;
    const explanation = markdownToText(rawBuffer.join("\n"));
    if (!explanation) return;
    const formulas = extractFormulas(rawBuffer.join("\n"));
    cards.push({
      title: subTitle.replace(/^\d+\.\s*/, ""),
      explanation,
      chapters: [chapterTitle || "复习总览"],
      formulas,
      count: chapterQuestionCount,
    });
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const h2 = line.match(/^## (.+)$/);
    if (h2) {
      pushSub();
      rawBuffer = [];
      subTitle = "";
      const title = h2[1].trim();
      const chapterMatch = title.match(/第[1-6]章/);
      if (chapterMatch) {
        chapterTitle = cleanChapterTitle(title);
        chapterQuestionCount = chapterCounts[chapterInfo[Number(title.match(/第([1-6])章/)[1])].label] || 0;
        inChapter = true;
      } else {
        chapterTitle = "复习总览";
        chapterQuestionCount = 24;
        inChapter = false;
        if (/公式|易错|清单|顺序/.test(title)) {
          let end = index + 1;
          while (end < lines.length && !/^## /.test(lines[end])) end += 1;
          const sectionRaw = lines.slice(index + 1, end).join("\n");
          const explanation = markdownToText(sectionRaw);
          if (explanation) {
            const formulaRows = lines
              .slice(index + 1, end)
              .filter((row) => /^\|/.test(row) && !/^\|\s*---/.test(row) && !/主题\s*\|/.test(row));
            cards.push({
              title: title.replace(/^[一二三四五六七八九十]+、/, ""),
              explanation,
              chapters: ["复习总览"],
              formulas: formulaRows.map((row) => {
                const cells = parseTableRow(row);
                return `${cells[0]}：${cells[1]}`;
              }),
              count: 24,
            });
          }
          index = end - 1;
        }
      }
      continue;
    }
    const h3 = line.match(/^### (.+)$/);
    if (h3) {
      pushSub();
      rawBuffer = [];
      subTitle = h3[1].trim();
      if (!inChapter && /最可能考/.test(subTitle)) {
        chapterTitle = "高频重点";
        chapterQuestionCount = 24;
      } else if (!inChapter) {
        chapterTitle = "复习总览";
        chapterQuestionCount = 24;
      }
      continue;
    }
    if (inChapter || subTitle) rawBuffer.push(line);
  }
  pushSub();
  return cards;
}

function questionTypesForCard(card) {
  const title = card.title;
  if (/公式|高频|主线|易错|清单|顺序/.test(title)) return examTypeOrder;
  const types = new Set(["选择", "填空", "简答"]);
  if (
    /性能指标|信道极限容量|CSMA\/CD|IPv4|IP 数据报|HTTP|Base64|地址规划|公式/.test(title)
  ) {
    types.add("计算");
  }
  if (
    /体系结构|电路交换|信道极限|CSMA\/CD|交换机|无线局域网|ARP|IPv4|IP 数据报|ICMP|路由|路由器|VPN|NAT|IPv6|DNS|HTTP|电子邮件|FTP|DHCP/.test(
      title,
    )
  ) {
    types.add("综合");
  }
  return examTypeOrder.filter((type) => types.has(type));
}

const knowledgeCards = buildKnowledgeCards(knowledgeMarkdown).map((card) => ({
  ...card,
  questionTypes: questionTypesForCard(card),
}));
const selectionCount = orderedItems.filter((item) => item.category === "选择").length;
const meta = {
  total: orderedItems.length,
  priorityCount: priority.order.length,
  formulaQuestions: orderedItems.filter((item) => item.formula).length,
  byCategory: countBy(orderedItems, "category"),
  bySource: countBy(orderedItems, "source"),
  byChapter: countBy(orderedItems, "chapterLabel"),
  knowledgeCards: knowledgeCards.length,
  generatedAt: "2026-12-24",
  heroTitle: "按考试题型复习：知识点、题目、答案集中训练",
  heroText: `共 ${orderedItems.length} 题：选择题专项 ${selectionCount} 道（考试为 10 道）、填空专项 20 道，并按简答、计算、综合组织教材习题。综合题重点覆盖 IP 地址规划与设计、网络原理理解与分析。`,
  examPlan: [
    { label: "选择题", detail: "10 道" },
    { label: "填空题", detail: "20 分" },
    { label: "简答题", detail: "25 分" },
    { label: "计算题", detail: "15 分" },
    { label: "综合题", detail: "30 分 · IP规划与设计 / 网络原理分析" },
  ],
};

const output = `window.NETWORK_QUESTION_BANK = ${JSON.stringify(orderedItems, null, 2)};\n\nwindow.NETWORK_KNOWLEDGE_CARDS = ${JSON.stringify(knowledgeCards, null, 2)};\n\nwindow.NETWORK_BANK_META = ${JSON.stringify(meta, null, 2)};\n`;
fs.writeFileSync(path.join(siteRoot, "network-questions.js"), output, "utf8");

console.log(
  JSON.stringify(
    {
      questions: orderedItems.length,
      priority: priority.order.length,
      knowledgeCards: knowledgeCards.length,
      formulas: orderedItems.filter((item) => item.formula).length,
      images: orderedItems.reduce((total, item) => total + item.images.length, 0),
    },
    null,
    2,
  ),
);
