const STORAGE_KEY = "codex-learning-progress-v1";

const weeks = [
  { week: 1, title: "工作环境与基础协作", range: "Day 1-7" },
  { week: 2, title: "代码修改、测试与审查", range: "Day 8-14" },
  { week: 3, title: "浏览器、文件与专项技能", range: "Day 15-21" },
  { week: 4, title: "GitHub、自动化与完整交付", range: "Day 22-28" },
];

const cases = [
  {
    day: 1,
    week: 1,
    category: "workspace",
    title: "认识 Codex 工作窗口",
    focus: "聊天区、终端输出、文件引用、权限请求、最终回复",
    goal: "让 Codex 解释当前工作区，并指出你在界面里应该观察哪些区域。",
    steps: ["打开当前项目目录", "让 Codex 读取文件结构", "观察终端输出和最终总结", "记录一次你看懂的文件引用"],
    prompt: "请阅读当前工作区结构，告诉我：入口文件、样式文件、脚本文件分别是什么；你在终端里运行了哪些命令；我应该在 Codex 窗口里关注哪些信息。",
  },
  {
    day: 2,
    week: 1,
    category: "workspace",
    title: "学会让 Codex 先调查",
    focus: "先理解，再行动",
    goal: "练习在不改代码的前提下，让 Codex 给出项目地图。",
    steps: ["要求只读不改", "让 Codex 总结模块职责", "追问一个文件为什么重要", "比较你自己的理解"],
    prompt: "请先不要修改任何文件。只阅读项目，画出项目结构地图，说明每个主要文件的职责、页面加载顺序和可能的扩展点。",
  },
  {
    day: 3,
    week: 1,
    category: "workspace",
    title: "使用终端能力",
    focus: "命令、输出、失败处理",
    goal: "让 Codex 运行基础命令，并解释命令结果。",
    steps: ["运行列文件命令", "搜索关键字", "查看 Git 状态", "让 Codex 解释输出"],
    prompt: "请用终端检查当前目录的文件、搜索页面标题出现的位置，并查看 Git 状态。完成后用简短中文解释每条命令的意义和输出告诉了我们什么。",
  },
  {
    day: 4,
    week: 1,
    category: "workspace",
    title: "高质量需求表达",
    focus: "目标、限制、验证、交付",
    goal: "把模糊需求改写成 Codex 容易执行的任务。",
    steps: ["写一个模糊需求", "让 Codex 改写", "补充限制条件", "确认验证方式"],
    prompt: "我有一个模糊需求：'帮我优化这个网页'。请把它改写成 3 个适合交给 Codex 的明确任务，每个任务都包含目标、限制、验证方式和完成标准。",
  },
  {
    day: 5,
    week: 1,
    category: "coding",
    title: "完成第一个小改动",
    focus: "最小可用修改",
    goal: "让 Codex 修改一处文案或小样式，并解释改动位置。",
    steps: ["提出明确微改动", "让 Codex 编辑文件", "查看最终总结", "打开页面确认效果"],
    prompt: "请把当前页面的主标题改得更清楚，并微调首屏说明文字。保持现有布局和视觉风格，完成后告诉我改了哪些文件。",
  },
  {
    day: 6,
    week: 1,
    category: "coding",
    title: "给页面增加一个状态",
    focus: "UI 状态与本地交互",
    goal: "增加一个简单交互，例如展开说明或完成状态。",
    steps: ["描述目标状态", "让 Codex 找实现位置", "实现并说明", "刷新页面测试"],
    prompt: "请给页面增加一个简单交互状态：点击一个按钮后显示或隐藏一段说明文字。沿用当前代码风格，并解释 HTML、CSS、JS 各自改了什么。",
  },
  {
    day: 7,
    week: 1,
    category: "review",
    title: "一周复盘与提问",
    focus: "从操作到工作流",
    goal: "让 Codex 帮你复盘一周学习，并生成下一周练习建议。",
    steps: ["列出本周做过的任务", "让 Codex 总结能力点", "找出薄弱环节", "生成下周目标"],
    prompt: "请根据我这一周练习的内容，帮我复盘：我已经掌握了哪些 Codex 工作方式、还容易在哪些地方下指令不清楚、下一周应该重点练什么。",
  },
  {
    day: 8,
    week: 2,
    category: "coding",
    title: "定位一个前端问题",
    focus: "读代码找原因",
    goal: "练习让 Codex 先定位问题，再决定是否修改。",
    steps: ["描述一个页面问题", "要求先解释原因", "确认涉及文件", "再让 Codex 修复"],
    prompt: "请先不要改代码。帮我检查当前页面是否存在移动端布局风险，指出可能出问题的 CSS 选择器和原因。等我确认后再修改。",
  },
  {
    day: 9,
    week: 2,
    category: "coding",
    title: "实现搜索或筛选",
    focus: "数据、状态、渲染",
    goal: "给列表类页面增加搜索或分类筛选。",
    steps: ["说明筛选规则", "让 Codex 找数据源", "实现状态更新", "验证空结果"],
    prompt: "请给当前页面增加一个搜索框，可以按案例标题和目标文字过滤列表。要求支持空结果提示，并保持手机端可用。",
  },
  {
    day: 10,
    week: 2,
    category: "coding",
    title: "本地进度保存",
    focus: "localStorage",
    goal: "学会让 Codex 添加持久化交互。",
    steps: ["定义需要保存的状态", "让 Codex 实现本地存储", "刷新页面验证", "增加重置入口"],
    prompt: "请把页面中的完成勾选状态保存到浏览器本地存储，刷新后仍然保留；同时增加一个重置进度按钮，并在最终说明里告诉我如何验证。",
  },
  {
    day: 11,
    week: 2,
    category: "coding",
    title: "补充错误状态",
    focus: "边界情况",
    goal: "让 Codex 不只实现正常路径，也处理异常路径。",
    steps: ["列出边界情况", "添加空状态或失败提示", "检查长文本", "验证小屏"],
    prompt: "请检查当前页面的边界状态：没有匹配案例、复制失败、屏幕很窄、长中文换行。必要时补充 UI 或样式，并说明验证方法。",
  },
  {
    day: 12,
    week: 2,
    category: "review",
    title: "让 Codex 做代码审查",
    focus: "风险、回归、测试",
    goal: "学会用 review 视角发现问题。",
    steps: ["要求只审查", "优先找 bug", "要求文件行号", "区分风险和建议"],
    prompt: "请以 code review 的方式检查当前改动。优先列出可能的 bug、移动端回归、可访问性问题和缺失测试；请给出具体文件和行号。",
  },
  {
    day: 13,
    week: 2,
    category: "review",
    title: "根据审查结果修复",
    focus: "从发现到修复",
    goal: "把 review findings 转化为代码改动。",
    steps: ["选 1-2 个问题", "让 Codex 最小修复", "验证修复", "保留不相关代码"],
    prompt: "请根据刚才的审查结果，只修复高优先级问题。保持改动范围小，完成后说明每个问题是如何被修复和验证的。",
  },
  {
    day: 14,
    week: 2,
    category: "coding",
    title: "写一份变更说明",
    focus: "交付沟通",
    goal: "练习让 Codex 清楚说明改动、测试和风险。",
    steps: ["汇总修改", "列验证步骤", "指出未覆盖风险", "生成提交说明草稿"],
    prompt: "请为当前改动写一份简短交付说明，包括：改了什么、为什么改、如何验证、还有什么风险没有覆盖。",
  },
  {
    day: 15,
    week: 3,
    category: "browser",
    title: "浏览器打开本地页面",
    focus: "预览与截图验证",
    goal: "让 Codex 使用浏览器检查页面，而不只看代码。",
    steps: ["打开本地 HTML 或启动服务器", "检查桌面布局", "检查手机布局", "记录发现"],
    prompt: "请用浏览器打开当前页面，分别检查桌面和手机视口。告诉我页面是否有文字溢出、控件重叠或首屏信息不清楚的问题。",
  },
  {
    day: 16,
    week: 3,
    category: "browser",
    title: "交互功能验收",
    focus: "点击、输入、状态",
    goal: "让 Codex 像用户一样操作页面。",
    steps: ["点击筛选", "勾选完成", "刷新页面", "复制提示词"],
    prompt: "请在浏览器里实际操作当前页面：切换筛选、勾选一个案例、刷新页面、复制一段提示词。最后告诉我哪些交互通过，哪些需要修。",
  },
  {
    day: 17,
    week: 3,
    category: "skills",
    title: "生成一份学习 PDF",
    focus: "PDF 技能",
    goal: "把网页计划转成适合打印的 PDF 学习清单。",
    steps: ["确定 PDF 内容", "生成页面或文档", "渲染检查", "修正排版"],
    prompt: "请把这个 Codex 学习计划整理成一份适合打印的 PDF 清单：包含四周路径、每日案例和提示词模板。生成后请渲染检查排版。",
  },
  {
    day: 18,
    week: 3,
    category: "skills",
    title: "分析一个表格",
    focus: "Spreadsheets 技能",
    goal: "用表格技能练习数据读取、汇总和图表。",
    steps: ["准备 CSV 或 XLSX", "让 Codex 读取字段", "做汇总表", "生成图表和结论"],
    prompt: "我想练习 Codex 的表格能力。请创建一个小型学习打卡表，包含日期、主题、完成状态、用时和备注，并生成汇总统计与可视化图表。",
  },
  {
    day: 19,
    week: 3,
    category: "skills",
    title: "编辑 Word 文档",
    focus: "Documents 技能",
    goal: "练习把零散内容整理成正式文档。",
    steps: ["定义文档结构", "生成 docx", "渲染检查", "调整标题和间距"],
    prompt: "请把这套 Codex 学习计划整理成一份 Word 文档，结构清楚、适合发给初学者。完成后请渲染检查页面效果。",
  },
  {
    day: 20,
    week: 3,
    category: "skills",
    title: "做一页演示文稿",
    focus: "Presentations 技能",
    goal: "把学习路线压缩成一页可讲解的 slide。",
    steps: ["提炼核心路线", "设计一页结构", "生成 PPTX", "检查版式"],
    prompt: "请把这套 Codex 学习路线做成一页 PowerPoint 总览页，适合 3 分钟介绍。要求有四周路径、核心能力和每日练习方法。",
  },
  {
    day: 21,
    week: 3,
    category: "skills",
    title: "使用图片生成",
    focus: "imagegen 技能",
    goal: "练习为网页或文档生成视觉素材。",
    steps: ["描述图片用途", "生成配图", "放入页面或文档", "检查风格一致性"],
    prompt: "请为 Codex 学习计划生成一张扁平插画风格封面图，主题是人与 AI 一起完成代码、文档和浏览器验证任务。适合放在学习网页顶部。",
  },
  {
    day: 22,
    week: 4,
    category: "github",
    title: "查看 Git 状态与差异",
    focus: "版本控制基础",
    goal: "让 Codex 解释当前改动是否干净、哪些文件被修改。",
    steps: ["查看 git status", "查看 diff 摘要", "区分自己改动和他人改动", "决定是否提交"],
    prompt: "请检查当前 Git 状态和 diff 摘要，告诉我哪些文件被修改、改动属于什么类型、是否适合提交。不要自动提交。",
  },
  {
    day: 23,
    week: 4,
    category: "github",
    title: "写提交信息",
    focus: "commit message",
    goal: "学会让 Codex 生成清楚的提交说明。",
    steps: ["总结 diff", "生成提交标题", "生成正文", "确认范围"],
    prompt: "请根据当前改动生成 3 个可选的 Git commit message，要求标题简洁，正文说明主要改动和验证方式。先不要提交。",
  },
  {
    day: 24,
    week: 4,
    category: "github",
    title: "模拟 PR 描述",
    focus: "Pull Request 交付",
    goal: "练习把一次改动包装成 PR 描述。",
    steps: ["写 summary", "列测试", "列截图需求", "列风险"],
    prompt: "请为当前改动写一份 Pull Request 描述，包括 Summary、Testing、Screenshots、Risk。语气专业但简洁。",
  },
  {
    day: 25,
    week: 4,
    category: "review",
    title: "处理 PR 评论",
    focus: "反馈闭环",
    goal: "学会把别人评论转化为行动。",
    steps: ["粘贴一条评论", "让 Codex 判断是否 actionable", "实现修复", "写回复草稿"],
    prompt: "下面是一条 PR review 评论：'移动端按钮文字太挤，建议优化布局'。请判断它是否需要改代码，如果需要，请修改并写一段回复评论草稿。",
  },
  {
    day: 26,
    week: 4,
    category: "workspace",
    title: "认识权限与沙箱",
    focus: "安全边界",
    goal: "理解为什么 Codex 有时会请求授权。",
    steps: ["运行只读命令", "尝试联网或外部写入场景", "观察权限请求", "学习何时批准"],
    prompt: "请解释 Codex 的文件读写权限、网络限制和命令授权请求分别意味着什么。结合当前工作区举例说明哪些操作安全，哪些操作需要我确认。",
  },
  {
    day: 27,
    week: 4,
    category: "skills",
    title: "设计自己的 Codex 技能",
    focus: "Skill 复用",
    goal: "把重复工作沉淀成可复用流程。",
    steps: ["选择一个重复任务", "定义触发场景", "写步骤和质量标准", "让 Codex 生成 Skill 草案"],
    prompt: "我想创建一个个人 Codex 技能，用来把学习笔记整理成网页和 PDF。请帮我设计这个 Skill 的触发条件、工作流程、输入输出和质量检查清单。",
  },
  {
    day: 28,
    week: 4,
    category: "coding",
    title: "完成一次端到端任务",
    focus: "完整交付",
    goal: "把调查、实现、验证、总结串起来。",
    steps: ["定义一个真实小功能", "让 Codex 实现", "浏览器验证", "写交付总结"],
    prompt: "请完成一个端到端小任务：为当前学习网页增加一个'只看未完成'开关。要求先说明实现位置，然后修改代码，最后验证筛选、进度和移动端布局。",
  },
];

const templates = [
  {
    label: "读项目",
    title: "先建立地图",
    text: "请先不要修改文件。阅读当前项目结构，说明入口、主要模块、运行方式、关键文件和你建议我先理解的代码路径。",
  },
  {
    label: "修 Bug",
    title: "先定位再修复",
    text: "请复现并定位这个问题，先解释原因和涉及文件。等你确认最小修复方案后，再修改代码并运行相关验证。",
  },
  {
    label: "加功能",
    title: "约束清楚",
    text: "请实现这个功能：____。要求沿用现有代码风格，保持改动范围小，补充必要状态和边界情况，最后说明如何验证。",
  },
  {
    label: "做审查",
    title: "风险优先",
    text: "请以 code review 的方式检查当前改动。优先列出 bug、回归风险、可访问性问题和缺失测试，按严重程度排序并给出文件行号。",
  },
  {
    label: "浏览器验证",
    title: "像用户一样测",
    text: "请启动或打开页面，用浏览器检查桌面和移动端视口，并实际点击主要交互。最后列出通过项、失败项和截图观察。",
  },
  {
    label: "交付总结",
    title: "说清结果",
    text: "请总结本次改动：改了什么、为什么改、涉及文件、验证命令或浏览器检查结果、仍然存在的风险。",
  },
];

const els = {
  cases: document.querySelector("#cases"),
  weekNav: document.querySelector("#week-nav"),
  templates: document.querySelector("#templates"),
  progressCount: document.querySelector("#progress-count"),
  progressPercent: document.querySelector("#progress-percent"),
  progressFill: document.querySelector("#progress-fill"),
  todayTitle: document.querySelector("#today-title"),
  todayFocus: document.querySelector("#today-focus"),
  reset: document.querySelector("#reset-progress"),
  toast: document.querySelector("#toast"),
};

let state = {
  filter: "all",
  activeWeek: 1,
  completed: loadProgress(),
};

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 1600);
}

function categoryName(category) {
  const names = {
    workspace: "工作环境",
    coding: "代码",
    review: "审查",
    browser: "浏览器",
    skills: "技能",
    github: "GitHub",
  };
  return names[category] ?? category;
}

function visibleCases() {
  return cases.filter((item) => {
    const byWeek = item.week === state.activeWeek;
    const byFilter = state.filter === "all" || item.category === state.filter;
    return byWeek && byFilter;
  });
}

function renderWeeks() {
  els.weekNav.innerHTML = weeks
    .map(
      (week) => `
        <button class="week-link ${state.activeWeek === week.week ? "active" : ""}" type="button" data-week="${week.week}">
          <span>第 ${week.week} 周</span>
          <small>${week.range} · ${week.title}</small>
        </button>
      `
    )
    .join("");
}

function renderCases() {
  const items = visibleCases();
  els.cases.innerHTML = items.length
    ? items.map(renderCase).join("")
    : `<article class="day-card"><div class="day-index">空</div><div><h3>没有匹配的案例</h3><p>换一个分类或周次继续学习。</p></div></article>`;
}

function renderCase(item) {
  const done = state.completed.includes(item.day);
  return `
    <article class="day-card ${done ? "completed" : ""}" data-category="${item.category}">
      <div class="day-index"><span>Day</span>${item.day}</div>
      <div>
        <div class="day-top">
          <div>
            <h3>${item.title}</h3>
            <div class="day-meta">
              <span class="tag ${item.category}">${categoryName(item.category)}</span>
              <span>${item.focus}</span>
            </div>
          </div>
          <label class="check-row">
            <input type="checkbox" data-day="${item.day}" ${done ? "checked" : ""}>
            完成
          </label>
        </div>
        <p>${item.goal}</p>
        <div class="case-grid">
          <div class="case-panel">
            <b>练习步骤</b>
            <ul>${item.steps.map((step) => `<li>${step}</li>`).join("")}</ul>
          </div>
          <div class="case-panel">
            <div class="copy-line">
              <b>可直接复制的提示词</b>
              <button class="copy-btn" type="button" data-copy="${encodeURIComponent(item.prompt)}">复制</button>
            </div>
            <p class="prompt-text">${item.prompt}</p>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderTemplates() {
  els.templates.innerHTML = templates
    .map(
      (item) => `
        <article class="template-card">
          <span>${item.label}</span>
          <b>${item.title}</b>
          <p>${item.text}</p>
          <button class="copy-btn" type="button" data-copy="${encodeURIComponent(item.text)}">复制模板</button>
        </article>
      `
    )
    .join("");
}

function renderProgress() {
  const completed = state.completed.length;
  const pct = Math.round((completed / cases.length) * 100);
  els.progressCount.textContent = `${completed} / ${cases.length}`;
  els.progressPercent.textContent = `${pct}%`;
  els.progressFill.style.width = `${pct}%`;

  const next = cases.find((item) => !state.completed.includes(item.day)) ?? cases.at(-1);
  els.todayTitle.textContent = `Day ${next.day} · ${next.title}`;
  els.todayFocus.textContent = next.goal;
}

function renderAll() {
  renderWeeks();
  renderCases();
  renderTemplates();
  renderProgress();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制");
  } catch {
    showToast("复制失败，请手动选择文本");
  }
}

document.addEventListener("click", (event) => {
  const weekButton = event.target.closest("[data-week]");
  if (weekButton) {
    state.activeWeek = Number(weekButton.dataset.week);
    renderAll();
    return;
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    state.filter = filterButton.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.filter === state.filter);
    });
    renderCases();
    return;
  }

  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) {
    copyText(decodeURIComponent(copyButton.dataset.copy));
  }
});

document.addEventListener("change", (event) => {
  if (!event.target.matches("[data-day]")) return;
  const day = Number(event.target.dataset.day);
  if (event.target.checked) {
    state.completed = [...new Set([...state.completed, day])].sort((a, b) => a - b);
  } else {
    state.completed = state.completed.filter((item) => item !== day);
  }
  saveProgress();
  renderCases();
  renderProgress();
});

els.reset.addEventListener("click", () => {
  state.completed = [];
  saveProgress();
  renderAll();
  showToast("进度已重置");
});

renderAll();
