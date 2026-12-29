(() => {
  "use strict";

  const COURSE_CONFIG = {
    qa: {
      label: "软件质量保证与测试",
      mark: "SQA",
      subtitle: "第 8、6、3 章优先复习题库",
      footer:
        "题库来源：学习通学生版 PPT、10 份课程 PDF、14 项学习通作业、2 项随堂练习、实验报告，以及按章节补充的章节练习与知识点强化题。学习记录只保存在当前浏览器。",
      bank: Array.isArray(window.QUALITY_ASSURANCE_QUESTION_BANK)
        ? window.QUALITY_ASSURANCE_QUESTION_BANK
        : [],
      knowledge: Array.isArray(window.QUALITY_ASSURANCE_KNOWLEDGE_CARDS)
        ? window.QUALITY_ASSURANCE_KNOWLEDGE_CARDS
        : [],
      meta: window.QUALITY_ASSURANCE_BANK_META || {},
    },
    os: {
      label: "操作系统",
      mark: "OS",
      subtitle: "第1—5章复习题库",
      footer:
        "题库来源：《计算机操作系统（第四版）》、课程复习范围、复习截图及《操作系统 试卷》。学习记录只保存在当前浏览器。",
      bank: Array.isArray(window.OPERATING_SYSTEMS_QUESTION_BANK)
        ? window.OPERATING_SYSTEMS_QUESTION_BANK
        : [],
      knowledge: Array.isArray(window.OPERATING_SYSTEMS_KNOWLEDGE_CARDS)
        ? window.OPERATING_SYSTEMS_KNOWLEDGE_CARDS
        : [],
      meta: window.OPERATING_SYSTEMS_BANK_META || {},
    },
    network: {
      label: "计算机网络",
      mark: "NET",
      subtitle: "教材复习题库",
      footer:
        "题库来源：《计算机网络教程（第 6 版 微课版）》与课程考试目录。学习记录只保存在当前浏览器。",
      bank: Array.isArray(window.NETWORK_QUESTION_BANK) ? window.NETWORK_QUESTION_BANK : [],
      knowledge: Array.isArray(window.NETWORK_KNOWLEDGE_CARDS) ? window.NETWORK_KNOWLEDGE_CARDS : [],
      meta: window.NETWORK_BANK_META || {},
    },
    spm: {
      label: "软件项目管理",
      mark: "SPM",
      subtitle: "期末自测题库",
      footer:
        "题库来源：学习通客观题 310 题 + 学习通问答与案例分析 20 题 + lecture16 综合复习 30 题 + 教师网站案例分析 20 题。学习记录只保存在当前浏览器。",
      bank: Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [],
      knowledge: Array.isArray(window.KNOWLEDGE_CARDS) ? window.KNOWLEDGE_CARDS : [],
      meta: window.BANK_META || {},
    },
  };
  const requestedCourse = new URLSearchParams(window.location.search).get("course");
  const initialCourse = COURSE_CONFIG[requestedCourse] ? requestedCourse : "qa";
  const STORAGE_KEY = "spm-review-site-v1";
  const PAGE_SIZE = 30;
  let BANK = [];
  let KNOWLEDGE = [];
  let META = {};
  let CATEGORIES = [];
  let chapters = [];
  let sources = [];

  const app = document.getElementById("app");
  const tabs = [...document.querySelectorAll(".view-tab")];
  const searchInput = document.getElementById("globalSearch");
  const clearSearch = document.getElementById("clearSearch");
  const toast = document.getElementById("toast");

  const defaultStore = {
    course: initialCourse,
    progress: {},
    responses: {},
    lastQuiz: null,
    settings: {
      category: "全部",
      chapter: "全部",
      source: "全部",
      count: "20",
      wrongOnly: false,
      formulaOnly: false,
      shuffle: true,
    },
  };

  function loadStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        course: COURSE_CONFIG[requestedCourse]
          ? requestedCourse
          : COURSE_CONFIG[parsed.course]
            ? parsed.course
            : initialCourse,
        progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
        responses: parsed.responses && typeof parsed.responses === "object" ? parsed.responses : {},
        lastQuiz: parsed.lastQuiz || null,
        settings: { ...defaultStore.settings, ...(parsed.settings || {}) },
      };
    } catch (error) {
      return structuredClone(defaultStore);
    }
  }

  let store = loadStore();
  let toastTimer = null;
  let quizTimer = null;

  const state = {
    course: store.course || "qa",
    view: validView(location.hash.slice(1)) || "browse",
    search: "",
    category: "全部",
    chapter: "全部",
    source: "全部",
    status: "all",
    knowledgeType: "全部",
    showAll: false,
    revealed: new Set(),
    browseLimit: PAGE_SIZE,
    quiz: { phase: "setup" },
  };

  function validView(value) {
    return ["browse", "quiz", "knowledge", "wrong", "favorites"].includes(value) ? value : "";
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  function progressFor(id) {
    if (!store.progress[id]) {
      store.progress[id] = {
        correct: 0,
        wrong: 0,
        mastered: false,
        favorite: false,
        lastResult: "",
        updatedAt: "",
      };
    }
    return store.progress[id];
  }

  function isMastered(item) {
    return Boolean(store.progress[item.id]?.mastered);
  }

  function isFavorite(item) {
    return Boolean(store.progress[item.id]?.favorite);
  }

  function isWrong(item) {
    return Boolean(store.progress[item.id]?.wrong);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalize(value) {
    return String(value ?? "").toLocaleLowerCase("zh-CN").replace(/\s+/g, "");
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function sourceClass(source) {
    if (["学习通作业", "教材课后习题", "教材原题"].includes(source)) return "source-official";
    if (
      [
        "复习网站课堂题",
        "高频重点题",
        "复习范围",
        "复习重点",
        "名词解释专项",
        "试卷原题",
      ].includes(source)
    ) {
      return "source-review";
    }
    return "source-curated";
  }

  function uniqueValues(key) {
    return [...new Set(BANK.map((item) => item[key]).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, "zh-CN", { numeric: true }),
    );
  }

  function parseOptions(text) {
    const lines = String(text ?? "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const firstIndex = lines.findIndex((line) => /^[A-F][.．、]\s*/.test(line));
    if (firstIndex < 0) return { stem: lines.join("\n"), options: [] };
    const options = [];
    let current = null;
    for (const line of lines.slice(firstIndex)) {
      const match = line.match(/^([A-F])[.．、]\s*(.*)$/);
      if (match) {
        if (current) options.push(current);
        current = { key: match[1], text: match[2].trim() };
      } else if (current) {
        current.text = current.text ? `${current.text}\n${line}` : line;
      }
    }
    if (current) options.push(current);
    return { stem: lines.slice(0, firstIndex).join("\n"), options };
  }

  function parseBlanks(answer) {
    const matches = [
      ...String(answer ?? "").matchAll(
        /\((\d+)\)\s*(.*?)(?=\s*[；;]\s*\(\d+\)|$)/gs,
      ),
    ];
    const values = matches
      .map((match) => ({ index: Number(match[1]), value: match[2].trim() }))
      .sort((a, b) => a.index - b.index)
      .map((item) => item.value)
      .filter(Boolean);
    return values.length ? values : [String(answer ?? "").trim()].filter(Boolean);
  }

  function ensureInteraction(item) {
    if (item.interactionKind) return item;
    const subtype = String(item.subtype || "");
    const category = String(item.category || "");
    const parsed = parseOptions(item.question);
    item.stem = parsed.stem || item.question;
    item.options = parsed.options;
    item.blanks = [];
    item.correctKeys = [];

    if (subtype.includes("排序")) {
      item.interactionKind = "sort";
      item.correctKeys = [...String(item.answer || "").replace(/[^A-F]/g, "")];
      return item;
    }
    if (category === "填空" || subtype.includes("填空")) {
      item.interactionKind = "fill";
      item.blanks = parseBlanks(item.answer);
      return item;
    }
    if (category === "选择" || subtype.includes("选择") || subtype.includes("判断")) {
      if (!item.options.length && subtype.includes("判断")) {
        item.options = [
          { key: "A", text: "对" },
          { key: "B", text: "错" },
        ];
      }
      item.interactionKind =
        subtype.includes("多选") || String(item.answer || "").replace(/[^A-F]/g, "").length > 1
          ? "multiple"
          : "single";
      if (subtype.includes("判断")) {
        item.correctKeys = [String(item.answer || "").trim() === "对" ? "A" : "B"];
      } else {
        item.correctKeys = [...String(item.answer || "").replace(/[^A-F]/g, "")];
      }
      return item;
    }
    item.interactionKind = "open";
    return item;
  }

  function answerNormalize(value) {
    return String(value ?? "")
      .toLocaleLowerCase("zh-CN")
      .replace(/[\s\p{P}\p{S}]/gu, "");
  }

  function freshResponse(item) {
    return {
      selected: [],
      blanks: Array.isArray(item.blanks) ? item.blanks.map(() => "") : [],
      openText: "",
      checked: false,
      correct: null,
    };
  }

  function responseFor(id) {
    const response = (store.responses[id] ||= {});
    if (!Array.isArray(response.selected)) response.selected = [];
    if (!Array.isArray(response.blanks)) response.blanks = [];
    if (typeof response.openText !== "string") response.openText = "";
    if (typeof response.checked !== "boolean") response.checked = false;
    if (!("correct" in response)) response.correct = null;
    return response;
  }

  function refreshCourseData() {
    const config = COURSE_CONFIG[state.course] || COURSE_CONFIG.qa;
    BANK = config.bank;
    BANK.forEach(ensureInteraction);
    KNOWLEDGE = config.knowledge;
    META = config.meta;
    CATEGORIES = [...new Set(BANK.map((item) => item.category).filter(Boolean))];
    chapters = uniqueValues("chapterLabel");
    sources = uniqueValues("source");
    document.title = `${config.label}｜期末复习题库`;
    document.body.dataset.course = state.course;
    const brandMark = document.getElementById("brandMark");
    const brandTitle = document.getElementById("brandTitle");
    const brandSubtitle = document.getElementById("brandSubtitle");
    const footerSource = document.getElementById("footerSource");
    const metaDescription = document.getElementById("metaDescription");
    if (brandMark) brandMark.textContent = config.mark;
    if (brandTitle) brandTitle.textContent = config.label;
    if (brandSubtitle) brandSubtitle.textContent = config.subtitle;
    if (footerSource) footerSource.textContent = config.footer;
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        `${config.label}期末复习题库，支持分类浏览、随机自测、错题本、收藏和知识卡速览`,
      );
    }
    document.querySelectorAll("[data-course]").forEach((button) => {
      const active = button.dataset.course === state.course;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  refreshCourseData();

  function matchesSearch(item, query) {
    if (!query) return true;
    const haystack = normalize(
      [
        item.question,
        item.answer,
        item.explanation,
        item.fullAnswer,
        item.detailedExplanation,
        item.knowledgeTitle,
        item.knowledge,
        item.formula,
        item.chapterLabel,
        item.source,
        item.sourceDetail,
        item.subtype,
      ].join(" "),
    );
    return normalize(query)
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => haystack.includes(term));
  }

  function filteredItems() {
    return BANK.filter((item) => {
      if (state.category !== "全部" && item.category !== state.category) return false;
      if (state.chapter !== "全部" && item.chapterLabel !== state.chapter) return false;
      if (state.source !== "全部" && item.source !== state.source) return false;
      if (state.status === "mastered" && !isMastered(item)) return false;
      if (state.status === "unmastered" && isMastered(item)) return false;
      if (state.status === "wrong" && !isWrong(item)) return false;
      if (state.status === "favorite" && !isFavorite(item)) return false;
      if (state.status === "formula" && !item.formula) return false;
      return matchesSearch(item, state.search);
    });
  }

  function updateTopStats() {
    const mastered = BANK.filter(isMastered).length;
    const wrong = BANK.filter(isWrong).length;
    const favorites = BANK.filter(isFavorite).length;
    document.getElementById("statTotal").textContent = BANK.length;
    document.getElementById("statMastered").textContent = mastered;
    document.getElementById("statWrong").textContent = wrong;
    document.getElementById("statFavorite").textContent = favorites;
    document.getElementById("wrongTabCount").textContent = wrong;
    document.getElementById("favoriteTabCount").textContent = favorites;
  }

  function renderAnswerSections(item) {
    const sections = [];
    const extended = ["简答", "综合"].includes(item.category);
    sections.push(`
      <div class="answer-section answer">
        <h4>${extended ? "简洁答案" : "正确答案"}</h4>
        <p>${escapeHtml(item.answer)}</p>
      </div>
    `);
    if (extended && item.detailedExplanation) {
      sections.push(`
        <div class="answer-section explanation detailed">
          <h4>详细解析</h4>
          <p>${escapeHtml(item.detailedExplanation)}</p>
        </div>
      `);
    }
    sections.push(`
      <div class="answer-section knowledge">
        <h4>知识点讲解 · ${escapeHtml(item.knowledgeTitle)}</h4>
        <p>${escapeHtml(item.knowledge)}</p>
      </div>
    `);
    if (item.formula) {
      sections.push(`
        <div class="answer-section formula">
          <h4>计算公式与口径</h4>
          <p>${escapeHtml(item.formula)}</p>
        </div>
      `);
    }
    if (!extended && item.explanation) {
      sections.push(`
        <div class="answer-section explanation">
          <h4>解析与答题思路</h4>
          <p>${escapeHtml(item.explanation)}</p>
        </div>
      `);
    }
    sections.push(`
      <div class="answer-section source">
        <h4>来源</h4>
        <p>${escapeHtml(item.source)} · ${escapeHtml(item.sourceDetail)}
        ${item.url ? ` · <a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">打开原课件</a>` : ""}</p>
      </div>
    `);
    return sections.join("");
  }

  function renderQuestionImages(item) {
    if (!Array.isArray(item.images) || !item.images.length) return "";
    return `
      <div class="question-figures">
        ${item.images
          .map(
            (src, index) => `
              <figure class="question-figure">
                <a class="question-figure-link" href="${escapeHtml(src)}" target="_blank" rel="noreferrer"
                   aria-label="查看第 ${index + 1} 张原图">
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(item.originalNumber || item.id)} 题图 ${index + 1}" loading="lazy">
                </a>
                <figcaption>点击图片可查看原尺寸</figcaption>
              </figure>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function evaluateResponse(item, response) {
    if (item.interactionKind === "open") return null;
    if (item.interactionKind === "fill") {
      return (
        item.blanks.length === response.blanks.length &&
        item.blanks.every(
          (answer, index) =>
            answerNormalize(answer) === answerNormalize(response.blanks[index]),
        )
      );
    }
    const selected = Array.isArray(response.selected) ? response.selected : [];
    const correct = Array.isArray(item.correctKeys) ? item.correctKeys : [];
    if (item.interactionKind === "sort") {
      return selected.join("") === correct.join("");
    }
    return (
      selected.length === correct.length &&
      [...selected].sort().join("") === [...correct].sort().join("")
    );
  }

  function recordItemOutcome(item, result) {
    if (result === null) return;
    const itemProgress = progressFor(item.id);
    if (result) {
      itemProgress.correct += 1;
      itemProgress.lastResult = "correct";
      itemProgress.wrong = false;
    } else {
      itemProgress.wrong = (itemProgress.wrong || 0) + 1;
      itemProgress.lastResult = "wrong";
      itemProgress.wrong = true;
    }
    itemProgress.updatedAt = new Date().toISOString();
    saveStore();
    updateTopStats();
  }

  function renderInteraction(item, response, scope) {
    const checked = Boolean(response.checked);
    const selected = Array.isArray(response.selected) ? response.selected : [];
    const options = Array.isArray(item.options) ? item.options : [];
    if (item.interactionKind === "open") {
      return `
        <div class="answer-workspace" data-interaction-id="${escapeHtml(item.id)}" data-scope="${scope}">
          <label class="response-label">你的回答</label>
          <textarea class="open-answer-input" data-response-text data-id="${escapeHtml(item.id)}"
            data-scope="${scope}" placeholder="请先输入自己的答案，再提交查看参考答案…"
            ${checked ? "disabled" : ""}>${escapeHtml(response.openText || "")}</textarea>
          <div class="answer-action-row">
            ${
              checked
                ? `<span class="result-note neutral">已提交，请对照下方参考答案自评</span>
                   ${
                     scope === "browse"
                       ? `<button class="ghost-btn" type="button" data-action="retry-answer"
                            data-id="${escapeHtml(item.id)}" data-scope="${scope}">重新作答</button>`
                       : ""
                   }`
                : `<button class="primary-btn" type="button" data-action="check-answer"
                     data-id="${escapeHtml(item.id)}" data-scope="${scope}">提交回答</button>`
            }
          </div>
        </div>
      `;
    }
    if (item.interactionKind === "fill") {
      return `
        <div class="answer-workspace" data-interaction-id="${escapeHtml(item.id)}" data-scope="${scope}">
          <div class="blank-grid">
            ${item.blanks
              .map((answer, index) => {
                const value = response.blanks?.[index] || "";
                const stateClass = checked
                  ? answerNormalize(value) === answerNormalize(answer)
                    ? "is-correct"
                    : "is-wrong"
                  : "";
                return `
                  <label class="blank-input-wrap ${stateClass}">
                    <span>第 ${index + 1} 空</span>
                    <input type="text" value="${escapeHtml(value)}" data-fill-index="${index}"
                      data-id="${escapeHtml(item.id)}" data-scope="${scope}"
                      placeholder="请输入答案" ${checked ? "disabled" : ""}>
                  </label>
                `;
              })
              .join("")}
          </div>
          <div class="answer-action-row">
            ${
              checked
                ? `<span class="result-note ${response.correct ? "correct" : "wrong"}">
                     ${response.correct ? "回答正确" : "回答有误"}
                   </span>
                   ${
                     scope === "browse"
                       ? `<button class="ghost-btn" type="button" data-action="retry-answer"
                            data-id="${escapeHtml(item.id)}" data-scope="${scope}">重新作答</button>`
                       : ""
                   }`
                : `<button class="primary-btn" type="button" data-action="check-answer"
                     data-id="${escapeHtml(item.id)}" data-scope="${scope}">检查答案</button>`
            }
          </div>
        </div>
      `;
    }
    const multiple = item.interactionKind === "multiple";
    return `
      <div class="answer-workspace" data-interaction-id="${escapeHtml(item.id)}" data-scope="${scope}">
        <div class="answer-options" role="${multiple ? "group" : "radiogroup"}">
          ${options
            .map((option) => {
              const isSelected = selected.includes(option.key);
              const isCorrectOption = item.correctKeys.includes(option.key);
              const order = item.interactionKind === "sort" ? selected.indexOf(option.key) : -1;
              const stateClass = checked
                ? isCorrectOption
                  ? "is-correct"
                  : isSelected
                    ? "is-wrong"
                    : ""
                : isSelected
                  ? "is-selected"
                  : "";
              return `
                <button class="option-choice ${stateClass}" type="button"
                  data-action="${item.interactionKind === "sort" ? "sort-option" : "choose-option"}"
                  data-id="${escapeHtml(item.id)}" data-scope="${scope}"
                  data-key="${escapeHtml(option.key)}" ${checked ? "disabled" : ""}>
                  <span class="option-key">${escapeHtml(option.key)}</span>
                  <span class="option-copy">${escapeHtml(option.text)}</span>
                  ${
                    order >= 0
                      ? `<span class="sort-order">${order + 1}</span>`
                      : ""
                  }
                </button>
              `;
            })
            .join("")}
        </div>
        ${
          item.interactionKind === "sort"
            ? `<p class="interaction-hint">按正确顺序依次点击选项：${
                selected.length ? escapeHtml(selected.join(" → ")) : "尚未选择"
              }</p>`
            : item.interactionKind === "multiple"
              ? `<p class="interaction-hint">多选题：可选择多个选项</p>`
              : ""
        }
        <div class="answer-action-row">
          ${
            checked
              ? `<span class="result-note ${response.correct ? "correct" : "wrong"}">
                   ${response.correct ? "回答正确" : "回答有误"}
                 </span>
                 ${
                   scope === "browse"
                     ? `<button class="ghost-btn" type="button" data-action="retry-answer"
                          data-id="${escapeHtml(item.id)}" data-scope="${scope}">重新作答</button>`
                     : ""
                 }`
              : `<button class="primary-btn" type="button" data-action="check-answer"
                   data-id="${escapeHtml(item.id)}" data-scope="${scope}">提交答案</button>`
          }
        </div>
      </div>
    `;
  }

  function renderQuestionCard(item, options = {}) {
    ensureInteraction(item);
    const response = responseFor(item.id);
    const answerVisible =
      (options.showAll ?? state.showAll) || state.revealed.has(item.id) || response.checked;
    const itemProgress = store.progress[item.id] || {};
    const classes = [
      "question-card",
      isMastered(item) ? "is-mastered" : "",
      isWrong(item) ? "is-wrong" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const subtype = item.subtype && item.subtype !== item.category ? `·${item.subtype}` : "";
    const clearWrong = options.showClearWrong
      ? `<button class="tiny-btn" type="button" data-action="clear-wrong" data-id="${escapeHtml(item.id)}" title="移出错题本">移出</button>`
      : "";
    return `
      <article class="${classes}" data-card-id="${escapeHtml(item.id)}">
        <div class="card-head">
          <div class="badges">
            <span class="badge type">${escapeHtml(item.category)}${escapeHtml(subtype)}</span>
            <span class="badge">${escapeHtml(item.chapterLabel)}</span>
            <span class="badge ${sourceClass(item.source)}">${escapeHtml(item.source)}</span>
            ${item.formula ? `<span class="badge">含公式</span>` : ""}
            ${itemProgress.lastResult === "correct" ? `<span class="badge">上次答对</span>` : ""}
            ${itemProgress.lastResult === "wrong" ? `<span class="badge">上次答错</span>` : ""}
          </div>
          <div class="card-actions">
            ${clearWrong}
            <button class="tiny-btn ${isFavorite(item) ? "is-active" : ""}" type="button"
              data-action="toggle-favorite" data-id="${escapeHtml(item.id)}"
              title="${isFavorite(item) ? "取消收藏" : "收藏"}">${isFavorite(item) ? "★" : "☆"}</button>
            <button class="tiny-btn ${isMastered(item) ? "is-active" : ""}" type="button"
              data-action="toggle-mastered" data-id="${escapeHtml(item.id)}"
              title="${isMastered(item) ? "取消已掌握" : "标记已掌握"}">✓</button>
          </div>
        </div>
        <div class="question-body">
          <p class="question-text">${escapeHtml(item.stem || item.question)}</p>
          ${renderQuestionImages(item)}
          ${renderInteraction(item, response, "browse")}
          <div class="answer-panel ${answerVisible ? "is-visible" : ""}" data-answer-for="${escapeHtml(item.id)}">
            ${renderAnswerSections(item)}
          </div>
        </div>
      </article>
    `;
  }

  function heroMarkup() {
    const formulaCount = BANK.filter((item) => item.formula).length;
    const heroTitle = META.heroTitle || "把题目、答案、知识点和公式放在一起";
    const heroText =
      META.heroText ||
      `当前共 ${BANK.length} 题，其中 ${formulaCount} 题附带计算公式。`;
    const examPlan =
      Array.isArray(META.examPlan) && META.examPlan.length
        ? `<div class="exam-plan" aria-label="考试题型结构">
            ${META.examPlan
              .map(
                (part) =>
                  `<span><strong>${escapeHtml(part.label)}</strong>${escapeHtml(part.detail)}</span>`,
              )
              .join("")}
          </div>`
        : "";
    return `
      <section class="hero">
        <div>
          <h1>${escapeHtml(heroTitle)}</h1>
          <p>${escapeHtml(heroText)}</p>
          ${examPlan}
        </div>
        <div class="hero-actions">
          <button class="primary-btn" type="button" data-action="go-quiz">随机自测</button>
        </div>
      </section>
    `;
  }

  function renderBrowse() {
    const filtered = filteredItems();
    const shown = filtered.slice(0, state.browseLimit);
    const categoryButtons = ["全部", ...CATEGORIES]
      .map(
        (category) =>
          `<button class="category-pill ${state.category === category ? "is-active" : ""}" type="button"
            data-action="category" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`,
      )
      .join("");
    const chapterOptions = ["全部", ...chapters]
      .map(
        (chapter) =>
          `<option value="${escapeHtml(chapter)}" ${state.chapter === chapter ? "selected" : ""}>${escapeHtml(chapter)}</option>`,
      )
      .join("");
    const sourceOptions = ["全部", ...sources]
      .map(
        (source) =>
          `<option value="${escapeHtml(source)}" ${state.source === source ? "selected" : ""}>${escapeHtml(source)}</option>`,
      )
      .join("");
    const statusOptions = [
      ["all", "全部状态"],
      ["unmastered", "尚未掌握"],
      ["mastered", "已经掌握"],
      ["wrong", "错题"],
      ["favorite", "收藏"],
      ["formula", "含公式"],
    ]
      .map(
        ([value, label]) =>
          `<option value="${value}" ${state.status === value ? "selected" : ""}>${label}</option>`,
      )
      .join("");

    app.innerHTML = `
      ${heroMarkup()}
      <div class="browse-layout">
        <aside class="filter-panel">
          <div class="filter-head">
            <h2>分类筛选</h2>
            <button class="text-btn" type="button" data-action="reset-filters">重置</button>
          </div>
          <div class="filter-group">
            <div class="group-title">题型</div>
            <div class="category-pills">${categoryButtons}</div>
          </div>
          <div class="filter-group">
            <label for="chapterFilter">章节</label>
            <select id="chapterFilter" class="select-box">${chapterOptions}</select>
          </div>
          <div class="filter-group">
            <label for="sourceFilter">来源</label>
            <select id="sourceFilter" class="select-box">${sourceOptions}</select>
          </div>
          <div class="filter-group">
            <label for="statusFilter">学习状态</label>
            <select id="statusFilter" class="select-box">${statusOptions}</select>
          </div>
          <div class="filter-help">
            自测时先记下自己的答案，再展开。答错的题会自动进入错题本；标记“已掌握”的题可随时取消。
          </div>
        </aside>
        <div class="content-column">
          <div class="toolbar">
            <div class="result-summary">找到 <strong>${filtered.length}</strong> 题，当前显示 ${shown.length} 题</div>
            <div class="toolbar-actions">
              <label class="switch"><input id="showAllToggle" type="checkbox" ${state.showAll ? "checked" : ""}> 显示全部答案</label>
              <button class="ghost-btn" type="button" data-action="shuffle-browse">随机抽题自测</button>
            </div>
          </div>
          <div class="question-list">
            ${
              shown.length
                ? shown
                    .map((item) =>
                      renderQuestionCard(item, { showClearWrong: state.status === "wrong" }),
                    )
                    .join("")
                : emptyState("没有符合条件的题目", "请修改搜索词或重置筛选条件。")
            }
          </div>
          ${
            filtered.length > shown.length
              ? `<div class="load-more-wrap"><button class="secondary-btn" type="button" data-action="load-more">
                  继续加载 ${Math.min(PAGE_SIZE, filtered.length - shown.length)} 题</button></div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function emptyState(title, body) {
    return `
      <section class="empty-state">
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(body)}</p>
      </section>
    `;
  }

  function renderQuizSetup() {
    const settings = store.settings;
    const categoryOptions = ["全部", ...CATEGORIES]
      .map((category) => `<option ${settings.category === category ? "selected" : ""}>${category}</option>`)
      .join("");
    const chapterOptions = ["全部", ...chapters]
      .map((chapter) => `<option ${settings.chapter === chapter ? "selected" : ""}>${chapter}</option>`)
      .join("");
    const sourceOptions = ["全部", ...sources]
      .map((source) => `<option ${settings.source === source ? "selected" : ""}>${source}</option>`)
      .join("");
    const counts = ["10", "20", "30", "50", "全部"]
      .map((count) => `<option value="${count}" ${settings.count === count ? "selected" : ""}>${count}${count === "全部" ? "" : " 题"}</option>`)
      .join("");
    const pool = quizPoolFromSettings(settings);
    const last = store.lastQuiz;

    app.innerHTML = `
      <section class="panel quiz-setup">
        <h1>随机自测</h1>
        <p class="view-subtitle">选择题型、章节和来源后开始。选择、判断、填空和排序题提交后自动判定；简答与综合题对照参考答案自评。</p>
        <div class="setup-grid">
          <div class="setup-field">
            <label for="quizCategory">题型</label>
            <select id="quizCategory">${categoryOptions}</select>
          </div>
          <div class="setup-field">
            <label for="quizChapter">章节</label>
            <select id="quizChapter">${chapterOptions}</select>
          </div>
          <div class="setup-field">
            <label for="quizSource">来源</label>
            <select id="quizSource">${sourceOptions}</select>
          </div>
          <div class="setup-field">
            <label for="quizCount">本次题量</label>
            <select id="quizCount">${counts}</select>
          </div>
        </div>
        <div class="setup-options">
          <label class="switch"><input id="quizWrongOnly" type="checkbox" ${settings.wrongOnly ? "checked" : ""}> 只抽错题</label>
          <label class="switch"><input id="quizFormulaOnly" type="checkbox" ${settings.formulaOnly ? "checked" : ""}> 只抽含公式题</label>
          <label class="switch"><input id="quizShuffle" type="checkbox" ${settings.shuffle ? "checked" : ""}> 随机打乱</label>
        </div>
        <div class="toolbar">
          <div class="result-summary">当前筛选可用 <strong>${pool.length}</strong> 题</div>
          <button class="primary-btn" type="button" data-action="start-quiz">开始自测</button>
        </div>
        ${
          last
            ? `<div class="answer-section knowledge">
                <h4>上次自测</h4>
                <p>${escapeHtml(last.dateText)} · 共 ${last.total} 题 · 答对 ${last.correct} 题 · 正确率 ${last.accuracy}%</p>
              </div>`
            : ""
        }
      </section>
    `;
  }

  function quizPoolFromSettings(settings) {
    return BANK.filter((item) => {
      if (settings.category !== "全部" && item.category !== settings.category) return false;
      if (settings.chapter !== "全部" && item.chapterLabel !== settings.chapter) return false;
      if (settings.source !== "全部" && item.source !== settings.source) return false;
      if (settings.wrongOnly && !isWrong(item)) return false;
      if (settings.formulaOnly && !item.formula) return false;
      return matchesSearch(item, state.search);
    });
  }

  function shuffleCopy(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function startQuizWithPool(pool) {
    clearInterval(quizTimer);
    if (!pool.length) {
      showToast("当前条件下没有可抽取的题目");
      return;
    }
    pool.forEach(ensureInteraction);
    state.quiz = {
      phase: "running",
      pool,
      index: 0,
      revealed: false,
      checked: false,
      answerCorrect: null,
      response: freshResponse(pool[0]),
      correct: 0,
      wrong: 0,
      wrongIds: [],
      startedAt: Date.now(),
    };
    state.view = "quiz";
    history.replaceState(null, "", "#quiz");
    render();
  }

  function handleStartQuiz() {
    const settings = {
      category: document.getElementById("quizCategory")?.value || "全部",
      chapter: document.getElementById("quizChapter")?.value || "全部",
      source: document.getElementById("quizSource")?.value || "全部",
      count: document.getElementById("quizCount")?.value || "20",
      wrongOnly: Boolean(document.getElementById("quizWrongOnly")?.checked),
      formulaOnly: Boolean(document.getElementById("quizFormulaOnly")?.checked),
      shuffle: Boolean(document.getElementById("quizShuffle")?.checked),
    };
    store.settings = settings;
    saveStore();
    let pool = quizPoolFromSettings(settings);
    if (settings.shuffle) pool = shuffleCopy(pool);
    if (settings.count !== "全部") pool = pool.slice(0, Number(settings.count));
    startQuizWithPool(pool);
  }

  function elapsedText(startedAt) {
    const seconds = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const remain = String(seconds % 60).padStart(2, "0");
    return `${minutes}:${remain}`;
  }

  function beginTimer() {
    clearInterval(quizTimer);
    quizTimer = setInterval(() => {
      const timer = document.getElementById("quizTimer");
      if (!timer || state.quiz.phase !== "running") return;
      timer.textContent = elapsedText(state.quiz.startedAt);
    }, 1000);
  }

  function renderQuizStage() {
    const quiz = state.quiz;
    const item = quiz.pool[quiz.index];
    ensureInteraction(item);
    if (!quiz.response) quiz.response = freshResponse(item);
    const progress = Math.round(((quiz.index + (quiz.revealed ? 0.5 : 0)) / quiz.pool.length) * 100);
    app.innerHTML = `
      <section class="quiz-stage">
        <div class="quiz-progress">
          <div class="progress-track"><div class="progress-bar" style="width:${Math.max(4, progress)}%"></div></div>
          <div class="quiz-meta">第 ${quiz.index + 1} / ${quiz.pool.length} 题 · <span id="quizTimer">${elapsedText(quiz.startedAt)}</span></div>
        </div>
        <article class="panel quiz-card">
          <div class="badges">
            <span class="badge type">${escapeHtml(item.category)}${item.subtype && item.subtype !== item.category ? `·${escapeHtml(item.subtype)}` : ""}</span>
            <span class="badge">${escapeHtml(item.chapterLabel)}</span>
            <span class="badge ${sourceClass(item.source)}">${escapeHtml(item.source)}</span>
            ${item.formula ? `<span class="badge">含公式</span>` : ""}
          </div>
          <p class="question-text">${escapeHtml(item.stem || item.question)}</p>
          ${renderQuestionImages(item)}
          ${renderInteraction(item, quiz.response, "quiz")}
          <div class="answer-panel ${quiz.revealed ? "is-visible" : ""}">
            ${quiz.revealed ? renderAnswerSections(item) : ""}
          </div>
          ${
            quiz.checked && quiz.answerCorrect !== null
              ? `<div class="quiz-next-row">
                  <span class="result-note ${quiz.answerCorrect ? "correct" : "wrong"}">
                    ${quiz.answerCorrect ? "系统判定：回答正确" : "系统判定：回答有误，已加入错题本"}
                  </span>
                  <button class="primary-btn" type="button" data-action="next-question">
                    ${quiz.index + 1 >= quiz.pool.length ? "查看自测结果" : "下一题"}
                  </button>
                </div>`
              : quiz.checked && quiz.answerCorrect === null
                ? `<div class="grade-row">
                    <button class="grade-btn correct" type="button" data-action="grade-correct">对照答案，我答对了</button>
                    <button class="grade-btn wrong" type="button" data-action="grade-wrong">需要复习，加入错题本</button>
                  </div>`
                : `<div class="quiz-aux-row">
                    <button class="ghost-btn" type="button" data-action="quiz-exit">退出自测</button>
                  </div>`
          }
        </article>
      </section>
    `;
    beginTimer();
  }

  function finishQuiz() {
    const quiz = state.quiz;
    clearInterval(quizTimer);
    quiz.phase = "result";
    const accuracy = quiz.pool.length ? Math.round((quiz.correct / quiz.pool.length) * 100) : 0;
    store.lastQuiz = {
      total: quiz.pool.length,
      correct: quiz.correct,
      wrong: quiz.wrong,
      accuracy,
      dateText: new Date().toLocaleString("zh-CN", { hour12: false }),
    };
    saveStore();
    render();
  }

  function recordCurrentQuizResult(result) {
    const quiz = state.quiz;
    const item = quiz.pool[quiz.index];
    if (result === "correct") {
      quiz.correct += 1;
      recordItemOutcome(item, true);
    } else {
      quiz.wrong += 1;
      quiz.wrongIds.push(item.id);
      recordItemOutcome(item, false);
    }
  }

  function advanceQuiz() {
    const quiz = state.quiz;
    if (quiz.index + 1 >= quiz.pool.length) {
      finishQuiz();
      return;
    }
    quiz.index += 1;
    quiz.revealed = false;
    quiz.checked = false;
    quiz.answerCorrect = null;
    ensureInteraction(quiz.pool[quiz.index]);
    quiz.response = freshResponse(quiz.pool[quiz.index]);
    render();
  }

  function gradeCurrent(result) {
    recordCurrentQuizResult(result);
    advanceQuiz();
  }

  function interactionResponse(id, scope) {
    if (scope === "quiz") {
      const item = state.quiz.pool?.[state.quiz.index];
      if (!state.quiz.response) state.quiz.response = freshResponse(item);
      return state.quiz.response;
    }
    return responseFor(id);
  }

  function submitInteraction(id, scope) {
    const item =
      scope === "quiz"
        ? state.quiz.pool?.[state.quiz.index]
        : BANK.find((candidate) => candidate.id === id);
    if (!item) return;
    ensureInteraction(item);
    const response = interactionResponse(id, scope);
    if (item.interactionKind === "fill" && response.blanks.some((value) => !String(value).trim())) {
      showToast("请先填写全部空格");
      return;
    }
    if (
      ["single", "multiple", "sort"].includes(item.interactionKind) &&
      (!Array.isArray(response.selected) || !response.selected.length)
    ) {
      showToast(item.interactionKind === "sort" ? "请按顺序选择选项" : "请先选择答案");
      return;
    }
    if (item.interactionKind === "open" && !String(response.openText || "").trim()) {
      showToast("请先输入自己的回答");
      return;
    }

    const correct = evaluateResponse(item, response);
    response.checked = true;
    response.correct = correct;
    if (scope === "quiz") {
      state.quiz.checked = true;
      state.quiz.revealed = true;
      state.quiz.answerCorrect = correct;
      if (correct !== null) {
        recordCurrentQuizResult(correct ? "correct" : "wrong");
        state.quiz.checked = true;
        state.quiz.revealed = true;
        state.quiz.answerCorrect = correct;
      }
    } else {
      const keepInWrongBook =
        isWrong(item) &&
        (state.view === "wrong" ||
          (state.view === "browse" && state.status === "wrong"));
      recordItemOutcome(item, correct);
      if (keepInWrongBook) {
        const itemProgress = progressFor(item.id);
        itemProgress.wrong = true;
        itemProgress.lastResult = correct ? "correct" : "wrong";
        itemProgress.updatedAt = new Date().toISOString();
      }
      store.responses[id] = response;
      saveStore();
    }
    render();
  }

  function renderQuizResult() {
    const quiz = state.quiz;
    const accuracy = quiz.pool.length ? Math.round((quiz.correct / quiz.pool.length) * 100) : 0;
    app.innerHTML = `
      <section class="panel quiz-result">
        <div class="result-ring">${accuracy}%</div>
        <h1>本次自测完成</h1>
        <p class="view-subtitle">错题已自动加入错题本；答对的原错题已从错题本移出。</p>
        <div class="result-grid">
          <div class="result-stat"><strong>${quiz.pool.length}</strong>总题数</div>
          <div class="result-stat"><strong>${quiz.correct}</strong>答对</div>
          <div class="result-stat"><strong>${quiz.wrong}</strong>答错</div>
        </div>
        <div class="toolbar-actions" style="justify-content:center">
          ${quiz.wrongIds.length ? `<button class="primary-btn" type="button" data-action="retry-quiz-wrong">只重做本次错题</button>` : ""}
          <button class="secondary-btn" type="button" data-action="restart-quiz">重新设置自测</button>
          <button class="ghost-btn" type="button" data-action="view-wrong">打开错题本</button>
        </div>
      </section>
    `;
  }

  function renderWrongBook() {
    const wrongItems = BANK.filter(isWrong);
    app.innerHTML = `
      <h1 class="view-heading">错题本</h1>
      <p class="view-subtitle">共 ${wrongItems.length} 题。作答后答案与解析会持续显示，只有点击“移出”才会从错题本删除。</p>
      <div class="toolbar">
        <div class="result-summary">答错记录保存在当前浏览器</div>
        <div class="toolbar-actions">
          <label class="switch"><input id="showAllToggle" type="checkbox" ${state.showAll ? "checked" : ""}> 显示全部答案</label>
          ${wrongItems.length ? `<button class="danger-btn" type="button" data-action="clear-all-wrong">清空错题本</button>` : ""}
          ${wrongItems.length ? `<button class="primary-btn" type="button" data-action="quiz-wrong-now">开始错题自测</button>` : ""}
        </div>
      </div>
      <div class="question-list">
        ${wrongItems.length ? wrongItems.map((item) => renderQuestionCard(item, { showClearWrong: true })).join("") : emptyState("暂时没有错题", "进入随机自测并选择“答错”，即可把题目加入这里。")}
      </div>
    `;
  }

  function renderFavorites() {
    const favoriteItems = BANK.filter(isFavorite);
    app.innerHTML = `
      <h1 class="view-heading">收藏题</h1>
      <p class="view-subtitle">共 ${favoriteItems.length} 题。适合集中复习高频概念、易错题和需要反复计算的题。</p>
      <div class="toolbar">
        <div class="result-summary">收藏只保存在当前浏览器</div>
        <div class="toolbar-actions">
          <label class="switch"><input id="showAllToggle" type="checkbox" ${state.showAll ? "checked" : ""}> 显示全部答案</label>
          ${favoriteItems.length ? `<button class="primary-btn" type="button" data-action="quiz-favorites">自测收藏题</button>` : ""}
        </div>
      </div>
      <div class="question-list">
        ${favoriteItems.length ? favoriteItems.map((item) => renderQuestionCard(item)).join("") : emptyState("暂时没有收藏", "点击题目右上角星号，把重要题加入这里。")}
      </div>
    `;
  }

  function renderKnowledge() {
    const availableTypes = ["选择", "判断", "填空", "简答", "计算", "综合"].filter((type) =>
      KNOWLEDGE.some((card) => Array.isArray(card.questionTypes) && card.questionTypes.includes(type)),
    );
    const cards = KNOWLEDGE.filter((card) => {
      if (
        state.knowledgeType !== "全部" &&
        (!Array.isArray(card.questionTypes) || !card.questionTypes.includes(state.knowledgeType))
      ) {
        return false;
      }
      const haystack = normalize([card.title, card.explanation, ...card.formulas, ...card.chapters].join(" "));
      return !state.search || normalize(state.search).split(/\s+/).filter(Boolean).every((term) => haystack.includes(term));
    });
    const formulaTotal = cards.reduce((total, card) => total + card.formulas.length, 0);
    const typePills = availableTypes.length
      ? `<div class="knowledge-type-filter">
          <span>按题型看知识点</span>
          <div class="category-pills">
            ${["全部", ...availableTypes]
              .map(
                (type) =>
                  `<button class="category-pill ${state.knowledgeType === type ? "is-active" : ""}" type="button"
                    data-action="knowledge-type" data-type="${escapeHtml(type)}">${escapeHtml(type)}</button>`,
              )
              .join("")}
          </div>
        </div>`
      : "";
    app.innerHTML = `
      <h1 class="view-heading">知识卡速览</h1>
      <p class="view-subtitle">当前显示 ${cards.length} 个知识点、${formulaTotal} 条公式。搜索框可检索知识点和公式。</p>
      ${typePills}
      <div class="knowledge-grid">
        ${
          cards.length
            ? cards
                .map(
                  (card) => `
                    <article class="knowledge-card">
                      <h3>${escapeHtml(card.title)}</h3>
                      <p>${escapeHtml(card.explanation)}</p>
                      ${
                        card.formulas.length
                          ? `<div class="formula-list">${card.formulas.map((formula) => `<code>${escapeHtml(formula)}</code>`).join("")}</div>`
                          : ""
                      }
                      <div class="knowledge-meta">
                        <span class="badge">关联 ${card.count} 题</span>
                        ${(card.questionTypes || []).map((type) => `<span class="badge type">${escapeHtml(type)}</span>`).join("")}
                        ${card.chapters.slice(0, 3).map((chapter) => `<span class="badge">${escapeHtml(chapter)}</span>`).join("")}
                      </div>
                    </article>
                  `,
                )
                .join("")
            : emptyState("没有匹配的知识点", "请修改顶部搜索词。")
        }
      </div>
    `;
  }

  function renderQuiz() {
    if (state.quiz.phase === "running") {
      renderQuizStage();
    } else if (state.quiz.phase === "result") {
      renderQuizResult();
    } else {
      renderQuizSetup();
    }
  }

  function render() {
    clearInterval(quizTimer);
    tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === state.view));
    updateTopStats();
    if (state.view === "browse") renderBrowse();
    else if (state.view === "quiz") renderQuiz();
    else if (state.view === "knowledge") renderKnowledge();
    else if (state.view === "wrong") renderWrongBook();
    else if (state.view === "favorites") renderFavorites();
  }

  function switchView(view) {
    if (!validView(view)) return;
    clearInterval(quizTimer);
    state.view = view;
    if (view !== "quiz" && state.quiz.phase === "running") {
      state.quiz = { phase: "setup" };
    }
    history.replaceState(null, "", `#${view}`);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchCourse(course) {
    if (!COURSE_CONFIG[course] || course === state.course) return;
    clearInterval(quizTimer);
    state.course = course;
    store.course = course;
    store.settings = { ...defaultStore.settings };
    store.lastQuiz = null;
    state.category = "全部";
    state.chapter = "全部";
    state.source = "全部";
    state.status = "all";
    state.knowledgeType = "全部";
    state.search = "";
    state.showAll = false;
    state.revealed = new Set();
    state.browseLimit = PAGE_SIZE;
    state.quiz = { phase: "setup" };
    searchInput.value = "";
    refreshCourseData();
    saveStore();
    render();
    showToast(`已切换到${COURSE_CONFIG[course].label}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleItemFlag(id, flag) {
    const itemProgress = progressFor(id);
    itemProgress[flag] = !itemProgress[flag];
    itemProgress.updatedAt = new Date().toISOString();
    if (flag === "mastered" && itemProgress.mastered) {
      itemProgress.wrong = false;
    }
    saveStore();
    updateTopStats();
  }

  function handleAction(target) {
    const action = target.dataset.action;
    const id = target.dataset.id;
    if (!action) return;

    if (action === "category") {
      state.category = target.dataset.category;
      state.browseLimit = PAGE_SIZE;
      render();
      return;
    }
    if (action === "knowledge-type") {
      state.knowledgeType = target.dataset.type || "全部";
      render();
      return;
    }
    if (action === "reset-filters") {
      state.category = "全部";
      state.chapter = "全部";
      state.source = "全部";
      state.status = "all";
      state.search = "";
      searchInput.value = "";
      state.browseLimit = PAGE_SIZE;
      render();
      return;
    }
    if (action === "go-quiz") {
      switchView("quiz");
      return;
    }
    if (action === "choose-option" || action === "sort-option") {
      const scope = target.dataset.scope || "browse";
      const item =
        scope === "quiz"
          ? state.quiz.pool?.[state.quiz.index]
          : BANK.find((candidate) => candidate.id === id);
      if (!item) return;
      ensureInteraction(item);
      const response = interactionResponse(id, scope);
      if (response.checked) return;
      const key = target.dataset.key;
      if (action === "sort-option") {
        const index = response.selected.indexOf(key);
        if (index >= 0) response.selected.splice(index, 1);
        else response.selected.push(key);
      } else if (item.interactionKind === "multiple") {
        const index = response.selected.indexOf(key);
        if (index >= 0) response.selected.splice(index, 1);
        else response.selected.push(key);
      } else {
        response.selected = [key];
      }
      if (scope === "browse") store.responses[id] = response;
      saveStore();
      render();
      return;
    }
    if (action === "check-answer") {
      submitInteraction(id, target.dataset.scope || "browse");
      return;
    }
    if (action === "retry-answer") {
      const scope = target.dataset.scope || "browse";
      const item =
        scope === "quiz"
          ? state.quiz.pool?.[state.quiz.index]
          : BANK.find((candidate) => candidate.id === id);
      if (!item) return;
      ensureInteraction(item);
      const response = freshResponse(item);
      if (scope === "quiz") {
        state.quiz.response = response;
        state.quiz.checked = false;
        state.quiz.revealed = false;
        state.quiz.answerCorrect = null;
      } else {
        store.responses[id] = response;
        saveStore();
      }
      render();
      return;
    }
    if (action === "next-question") {
      if (state.quiz.checked && state.quiz.answerCorrect !== null) advanceQuiz();
      return;
    }
    if (action === "reveal") {
      state.revealed.add(id);
      const panel = document.querySelector(`[data-answer-for="${CSS.escape(id)}"]`);
      if (panel) panel.classList.add("is-visible");
      const card = target.closest(".question-card");
      const revealRow = card?.querySelector(".reveal-row");
      if (revealRow) revealRow.remove();
      return;
    }
    if (action === "toggle-favorite") {
      toggleItemFlag(id, "favorite");
      showToast(isFavorite({ id }) ? "已收藏" : "已取消收藏");
      render();
      return;
    }
    if (action === "toggle-mastered") {
      toggleItemFlag(id, "mastered");
      showToast(isMastered({ id }) ? "已标记掌握" : "已取消掌握");
      render();
      return;
    }
    if (action === "clear-wrong") {
      const itemProgress = progressFor(id);
      itemProgress.wrong = false;
      itemProgress.lastResult = itemProgress.lastResult === "wrong" ? "" : itemProgress.lastResult;
      saveStore();
      updateTopStats();
      render();
      showToast("已移出错题本");
      return;
    }
    if (action === "clear-all-wrong") {
      if (!window.confirm("确定清空全部错题记录吗？收藏和已掌握状态不会受影响。")) return;
      BANK.forEach((item) => {
        if (store.progress[item.id]) {
          store.progress[item.id].wrong = false;
          if (store.progress[item.id].lastResult === "wrong") store.progress[item.id].lastResult = "";
        }
      });
      saveStore();
      render();
      showToast("错题本已清空");
      return;
    }
    if (action === "load-more") {
      state.browseLimit += PAGE_SIZE;
      render();
      return;
    }
    if (action === "shuffle-browse") {
      const filtered = filteredItems();
      if (!filtered.length) return showToast("当前条件下没有题目");
      const sample = shuffleCopy(filtered).slice(0, Math.min(20, filtered.length));
      state.category = "全部";
      state.chapter = "全部";
      state.source = "全部";
      state.status = "all";
      state.search = "";
      searchInput.value = "";
      state.browseLimit = sample.length;
      showToast(`已随机抽取 ${sample.length} 题，请使用顶部搜索或继续筛选`);
      startQuizWithPool(sample);
      return;
    }
    if (action === "start-quiz") {
      handleStartQuiz();
      return;
    }
    if (action === "reveal-quiz") {
      state.quiz.revealed = true;
      render();
      return;
    }
    if (action === "grade-correct") {
      gradeCurrent("correct");
      return;
    }
    if (action === "grade-wrong") {
      gradeCurrent("wrong");
      return;
    }
    if (action === "quiz-exit") {
      state.quiz = { phase: "setup" };
      render();
      return;
    }
    if (action === "retry-quiz-wrong") {
      const wrongIds = new Set(state.quiz.wrongIds || []);
      const wrongPool = BANK.filter((item) => wrongIds.has(item.id));
      startQuizWithPool(shuffleCopy(wrongPool));
      return;
    }
    if (action === "restart-quiz") {
      state.quiz = { phase: "setup" };
      render();
      return;
    }
    if (action === "view-wrong") {
      switchView("wrong");
      return;
    }
    if (action === "quiz-wrong-now") {
      const wrongPool = BANK.filter(isWrong);
      startQuizWithPool(shuffleCopy(wrongPool));
      return;
    }
    if (action === "quiz-favorites") {
      const favoritePool = BANK.filter(isFavorite);
      startQuizWithPool(shuffleCopy(favoritePool));
    }
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));

  document.querySelectorAll("[data-course]").forEach((button) => {
    button.addEventListener("click", () => switchCourse(button.dataset.course));
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value.trim();
    state.browseLimit = PAGE_SIZE;
    render();
  });

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    state.browseLimit = PAGE_SIZE;
    render();
    searchInput.focus();
  });

  app.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (target) handleAction(target);
  });

  app.addEventListener("input", (event) => {
    const target = event.target;
    const scope = target.dataset.scope || "browse";
    const id = target.dataset.id;
    if (!id) return;
    const response = interactionResponse(id, scope);
    if (target.matches("[data-fill-index]")) {
      const index = Number(target.dataset.fillIndex);
      if (!Array.isArray(response.blanks)) response.blanks = [];
      response.blanks[index] = target.value;
    } else if (target.matches("[data-response-text]")) {
      response.openText = target.value;
    } else {
      return;
    }
    if (scope === "browse") store.responses[id] = response;
    saveStore();
  });

  app.addEventListener("change", (event) => {
    if (event.target.id === "chapterFilter") {
      state.chapter = event.target.value;
      state.browseLimit = PAGE_SIZE;
      render();
    } else if (event.target.id === "sourceFilter") {
      state.source = event.target.value;
      state.browseLimit = PAGE_SIZE;
      render();
    } else if (event.target.id === "statusFilter") {
      state.status = event.target.value;
      state.browseLimit = PAGE_SIZE;
      render();
    } else if (event.target.id === "showAllToggle") {
      state.showAll = event.target.checked;
      render();
    } else if (
      ["quizCategory", "quizChapter", "quizSource", "quizCount", "quizWrongOnly", "quizFormulaOnly", "quizShuffle"].includes(
        event.target.id,
      ) &&
      state.quiz.phase === "setup"
    ) {
      store.settings = {
        category: document.getElementById("quizCategory")?.value || "全部",
        chapter: document.getElementById("quizChapter")?.value || "全部",
        source: document.getElementById("quizSource")?.value || "全部",
        count: document.getElementById("quizCount")?.value || "20",
        wrongOnly: Boolean(document.getElementById("quizWrongOnly")?.checked),
        formulaOnly: Boolean(document.getElementById("quizFormulaOnly")?.checked),
        shuffle: Boolean(document.getElementById("quizShuffle")?.checked),
      };
      saveStore();
      render();
    }
  });

  window.addEventListener("hashchange", () => {
    const view = validView(location.hash.slice(1));
    if (view && view !== state.view) {
      state.view = view;
      render();
    }
  });

  window.addEventListener("beforeunload", () => clearInterval(quizTimer));
  render();
})();
