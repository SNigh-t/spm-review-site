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
  "3-31",
  "3-33",
  "3-34",
  "4-10",
  "4-18",
  "4-21",
  "4-22",
  "4-26",
  "4-31",
  "4-32",
  "4-33",
  "6-12",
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
  return {
    id: `NET-${question.id}`,
    category: isCalculation ? "计算综合" : "概念简答",
    subtype: isCalculation ? "计算综合" : "概念简答",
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
    originalNumber: question.id,
  };
});

const itemById = new Map(baseItems.map((item) => [item.originalNumber, item]));
const orderedItems = [
  ...priority.order.map((id) => itemById.get(id)).filter(Boolean),
  ...baseItems.filter((item) => !priority.result.has(item.originalNumber)),
];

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

  const chapterCounts = countBy(baseItems, "chapterLabel");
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

const knowledgeCards = buildKnowledgeCards(knowledgeMarkdown);
const meta = {
  total: orderedItems.length,
  priorityCount: priority.order.length,
  formulaQuestions: orderedItems.filter((item) => item.formula).length,
  byCategory: countBy(orderedItems, "category"),
  bySource: countBy(orderedItems, "source"),
  byChapter: countBy(orderedItems, "chapterLabel"),
  knowledgeCards: knowledgeCards.length,
  generatedAt: "2026-12-24",
  heroTitle: "把教材原题、详细答案和知识点放在一起",
  heroText: `当前共 ${orderedItems.length} 道教材习题，其中 ${priority.order.length} 道最可能考的重点题带详细解析，另有 ${knowledgeCards.length} 张知识卡和 ${orderedItems.filter((item) => item.formula).length} 条公式速查。`,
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
