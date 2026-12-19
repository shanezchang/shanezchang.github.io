export interface LedgerEntry {
  id: string;
  tab: string;
  badge: string;
  figure: string;
  claim: string;
  rows: [string, string][];
  sourceLabel: string;
  sourceHref: string;
  updated: string;
}

export const SITE_EMAIL = 'shane.z.chang@gmail.com';
export const SITE_ORIGIN = 'https://shanezchang.github.io';

export const copy = {
  en: {
    siteName: 'Shane Chang',
    metaDesc:
      'Shane Chang — AI Agent engineer in Shenzhen. External verification, minimal foundations, open-source tools (Osko, Duologue, PeopleSearchBench), and compiled LLM workflows.',
    nav: {
      projects: 'Projects',
      writing: 'Writing',
      now: 'Now',
      about: 'About',
      resume: 'Resume',
      otherLang: '中文',
    },
    hero: {
      status: 'Shenzhen · AI Agent Engineer · shanezchang.github.io',
      name: 'Shane Chang',
      tagline:
        'I build AI agent systems, evaluation harnesses, and quiet local tools — moving from internet-scale data and warehouse backends to production multi-agent engineering.',
      thesis:
        'Durable AI comes from external verification, minimal foundations, and living knowledge repos — not model self-judging or heavier frameworks.',
      ctaPrimary: 'Explore projects',
      ctaSecondary: 'Read the full resume',
    },
    ledgerTitle: 'Verification ledger · L1 public',
    ledgerHint: 'Switch entries',
    ledger: [
      {
        id: 'psb',
        tab: 'Bench',
        badge: 'EMNLP 2026',
        figure: 'κ = 0.84',
        claim:
          'PeopleSearchBench replaces holistic LLM-as-a-judge with atomic criteria verified against live web sources.',
        rows: [
          ['Sample', '119 queries · 200 blind pairs'],
          ['Agreement', '86.5% 3-level · 93.0% binary'],
          ['Ceiling', 'Human-human κ = 0.87 / 0.88'],
          ['Repo', '163 stars · 40 forks (MIT)'],
        ],
        sourceLabel: 'Inspect arXiv:2603.27476',
        sourceHref: 'https://arxiv.org/abs/2603.27476',
        updated: 'Verified 2026-12-19',
      },
      {
        id: 'tool',
        tab: 'Agents',
        badge: 'Production',
        figure: '26% → 63%',
        claim:
          'Tool-call pass rate on the Lessie AI KOL people-search eval after restructuring tools, progressive skill disclosure, and runtime middleware context.',
        rows: [
          ['Surfaces', '@lessie/cli · mcp-server · skill'],
          ['CLI', 'v0.11.0 · 14 npm releases'],
          ['Downloads', '7,767 combined (incl. CI)'],
          ['Role', 'Core agent engineer'],
        ],
        sourceLabel: 'See developer surfaces',
        sourceHref: '/projects/lessie-developer-surfaces/',
        updated: 'Public résumé record',
      },
      {
        id: 'osko',
        tab: 'Osko',
        badge: 'Rust · MIT',
        figure: '47,735 → 223',
        claim:
          'Collapsed noisy version rows caused by sibling Windows helper binaries in Osko, a persistent flight recorder with 3 read-only MCP tools.',
        rows: [
          ['Release', 'v1.8.1 · 2026-12-18'],
          ['Store', 'SQLite WAL · 33.38 MiB'],
          ['Throttling', 'Unfocused poll 2 s → 15 s'],
          ['Field find', '50 W idle GPU → 12–20 W'],
        ],
        sourceLabel: 'Open Osko case',
        sourceHref: '/projects/osko/',
        updated: 'Verified 2026-12-18',
      },
      {
        id: 'wiki',
        tab: 'Wiki',
        badge: 'Compiled',
        figure: '75 files / 9 d',
        claim:
          'One Markdown + Git codebase shared by Antigravity, Claude Code, and Codex — replacing throwaway chat memory and ad-hoc RAG.',
        rows: [
          ['History', '163 Git commits since Dec 11'],
          ['Layers', '04-Raw immutable · 01–03 compiled'],
          ['Lint', 'Automated Mon 09:30 + TG brief'],
          ['Sync', 'Single prompt master × 3 agents'],
        ],
        sourceLabel: 'Read how it works',
        sourceHref: '/projects/walle-wiki/',
        updated: 'Verified 2026-12-19',
      },
    ] as LedgerEntry[],
    proofStrip: [
      { val: '163', label: 'GitHub stars on PeopleSearchBench (40 forks, EMNLP 2026)' },
      { val: '7,767', label: 'npm downloads on @lessie/cli + mcp-server (incl. CI)' },
      { val: '10', label: 'Public original GitHub repos across Rust, Python, TS & Astro' },
      { val: '−37%', label: 'Average warehouse picking path via Floyd-Warshall (5,000+ slots)' },
    ],
    sections: {
      workTitle: 'Selected work',
      workSub: 'Research, system tools, and quiet utilities — all backed by real builds and measurable claims.',
      workMore: 'All 9 projects',
      moreTools: 'Also built',
      writingTitle: 'Writing',
      writingSub: 'First-hand notes on agent evaluation, local tools, and keeping software small. No recycled news.',
      writingMore: 'All essays',
      principlesTitle: 'Working beliefs',
      nowTitle: 'Now · Dec 2026',
      nowMore: 'Full /now page',
      connectTitle: 'Elsewhere & contact',
      connectSub: 'Every long essay lives here first, with RSS and /llms.txt for machines. Say hello anytime.',
    },
    principles: [
      {
        title: 'A receipt is not the truth.',
        body: 'HTTP 200, a completed subtitle line, and a green preview link do not prove the outcome shipped. Verify at least two independent signals — usually the actual artifact and the live state.',
      },
      {
        title: 'Verify against the world, not another model.',
        body: 'Asking an LLM to grade an LLM rewards style over accuracy. Split queries into checkable binary facts and verify them externally; mark missing evidence as unknown instead of guessing.',
      },
      {
        title: 'Compile memory instead of hoarding chunks.',
        body: 'Throwaway RAG re-stitches fragments on every turn. Keeping immutable raw notes separate from a small, linted Markdown + Git wiki lets both humans and agents compound what they learned.',
      },
      {
        title: 'Build the floor before the room.',
        body: 'Strong contracts, minimal dependencies, and explicit tests outlast clever abstractions. On small projects, skip bloated backup scripts and roll forward with a fast, verified fix.',
      },
    ],
    nowSummary: [
      'Shipping unified MCP & evaluation work for production AI agents at Superlinear.',
      'Polishing Osko (v1.8.1) and verifying Duologue’s local 1.2.0 dual-engine rewrite.',
      'Turning a 75-file personal LLM Wiki into a steady writing rhythm across English and Chinese.',
      'Drafting a hobby sci-fi series set in 2030–2049 about AI auditing, memory, and “history of yesterday.”',
    ],
    channels: [
      {
        name: 'GitHub',
        handle: '@shanezchang',
        note: 'Source code, releases, and 10 public original repositories.',
        href: 'https://github.com/shanezchang',
        icon: '/assets/github.svg',
      },
      {
        name: 'X (Twitter)',
        handle: '@ShaneZChang',
        note: 'Release notes, evaluation takeaways, and short engineering posts.',
        href: 'https://x.com/shanezchang',
        icon: '/assets/x.svg',
      },
      {
        name: 'LinkedIn',
        handle: 'in/shanezchang',
        note: 'Career timeline, papers, and direct engineering messages.',
        href: 'https://www.linkedin.com/in/shanezchang/',
        icon: '/assets/linkedin.svg',
      },
      {
        name: 'Email',
        handle: SITE_EMAIL,
        note: 'Best way to reach me for engineering discussions or collaborations.',
        href: `mailto:${SITE_EMAIL}`,
      },
      {
        name: 'RSS feed',
        handle: '/rss.xml',
        note: 'Subscribe to every new essay without an algorithm in the middle.',
        href: '/rss.xml',
      },
      {
        name: 'llms.txt',
        handle: '/llms.txt',
        note: 'Plain-text index of my bio, projects, and essays for AI agents.',
        href: '/llms.txt',
      },
    ],
    footer: {
      note: 'Built with Astro · zero trackers · self-hosted Maple Mono',
      chineseHome: '中文',
      englishResume: 'Resume',
      rss: 'RSS',
      llms: 'llms.txt',
    },
    pages: {
      projectsTitle: 'Projects',
      projectsLead: 'Production systems, open benchmarks, and personal tools. Only L1 publicly verifiable builds are listed here.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'ai', label: 'AI & Eval' },
        { key: 'tools', label: 'Tools' },
        { key: 'systems', label: 'Systems' },
      ],
      writingTitle: 'Writing',
      writingLead: 'Long-form essays and engineering logs grounded in real runs, real diffs, and explicit caveats.',
      nowPageTitle: 'What I’m doing now',
      nowPageLead: 'Updated monthly from Shenzhen. A short snapshot of current work, side builds, and reading — inspired by Derek Sivers’ /now pages.',
      aboutTitle: 'About',
      aboutLead: 'Mathematics graduate turned backend, data, and AI Agent engineer. Four years in, still happiest when reducing a vague problem to a checkable artifact.',
      backHome: 'Home',
      backProjects: 'Projects',
      backWriting: 'Writing',
      minRead: 'min read',
      readInOther: 'Read Chinese version',
      whyHeading: 'Why it exists',
      highlightsHeading: 'Engineering details & facts',
      caveatHeading: 'Scope & caveats',
      galleryHeading: 'More screenshots',
      allTags: 'All',
    },
    nowSections: [
      {
        heading: 'Day job',
        items: [
          'Working on AI agent systems, evaluation harnesses, and developer surfaces (CLI, MCP, Skill) at Superlinear in Shenzhen.',
          'Focusing on making agent quality measurable and regressable instead of relying on ad-hoc spot checks.',
        ],
      },
      {
        heading: 'Side tools',
        items: [
          'Maintaining Osko (v1.8.1), my Rust flight recorder for Windows and macOS, with read-only MCP access for local agents.',
          'Verifying Duologue’s local 1.2.0 dual-engine rewrite before tagging a public release, after v1.1.0 shipped on both platforms.',
          'Keeping Sideword, Plotip, and Sayly small, offline-friendly, and free of bloat.',
        ],
      },
      {
        heading: 'Writing & practice',
        items: [
          'Running a single Markdown + Git LLM Wiki shared across three AI coding tools, with automated weekly lint checks.',
          'Sharpening everyday spoken English and cross-cultural writing — which is also why Sideword, Sayly, and Duologue exist.',
          'Expanding a hobby sci-fi series set in 2030–2049 exploring how a society audits AI drift and verifies “yesterday’s history.”',
        ],
      },
    ],
    aboutBio: [
      'I’m Shane Chang (Zhang Shuai), a 25-year-old software engineer living in Shenzhen. I graduated in Mathematics and Applied Mathematics from Shenzhen University in 2022 and have spent the last four years moving steadily toward the messy edge where systems meet the real world.',
      'Along the way I’ve written production Python, Java, Go, and Rust: internet-scale ad-compliance pipelines at Tencent, an in-house warehouse management system at Yangteng that replaced Odoo and passed a Deloitte IPO audit, and now multi-agent systems and open evaluation benchmarks at Superlinear.',
      'Outside work I like building quiet, self-contained tools for my own annoyances — a flight recorder for an occasionally loud desktop, a terminal vocabulary deck, an offline IP map, and a personal meeting interpreter. I also write a bit of sci-fi, walk around Shenzhen, and play strategy auto-battlers.',
    ],
    timeline: [
      {
        date: '2025.05 – Present',
        title: 'AI Agent Engineer · Superlinear Technology',
        body: 'Own core multi-agent architecture, tool-calling optimization (26% → 63% on KOL people-search eval), evaluation infrastructure, and CLI / MCP / Skill surfaces. Corresponding author of PeopleSearchBench (EMNLP 2026 Industry Track).',
      },
      {
        date: '2023.08 – 2025.05',
        title: 'Backend Engineer · Yangteng Digital Technology',
        body: '3-person team shipped an in-house WMS replacing Odoo in 3 months (30K+ daily ops). Built a Floyd-Warshall picking-path engine across 5,000+ slots (−37% average path), cut slow SQL by 80% (3.2 s → 0.8 s), integrated warehouse robotics in Germany, and passed Deloitte IPO audit + GDPR.',
      },
      {
        date: '2022.07 – 2023.08',
        title: 'Backend / Data Engineer · Tencent (CSIG)',
        body: 'Built Kafka + K8s ad-monitoring ingestion (100M+ daily records), sharded Redis Bloom filters (<0.1% FPR), a Trie entity matcher over 100M+ companies (fraud leads 50 → 2,000/day; valid-advertiser rate 30% → 95%), and the Go backend for Brand Protection.',
      },
      {
        date: '2018 – 2022',
        title: 'B.Sc. in Mathematics · Shenzhen University',
        body: 'Mathematics and Applied Mathematics, School of Mathematical Sciences.',
      },
    ],
    uses: [
      ['Languages', 'Python (uv), TypeScript, Rust, Go, Java, SQL'],
      ['AI & Agents', 'LangGraph, LangChain, MCP, CLI / Skill packaging, eval harnesses'],
      ['Data & Infra', 'PostgreSQL + pgvector, SQLite WAL, Redis, Kafka, Docker, Kubernetes'],
      ['Frontend', 'Astro, React, Next.js, Tauri v2, SwiftUI, Tailwind CSS, Maple Mono'],
      ['Knowledge', 'Obsidian + Git LLM Wiki shared across Antigravity, Claude Code & Codex'],
    ],
  },
  zh: {
    siteName: '张帅 · Shane',
    metaDesc:
      '张帅（Shane Chang），深圳 AI Agent 研发工程师。关注外部证据核验、极简工程底座、开源桌面与终端工具（Osko、Duologue、PeopleSearchBench）以及编译型 LLM Wiki。',
    nav: {
      projects: '作品',
      writing: '文章',
      now: '近况',
      about: '关于',
      resume: '简历',
      otherLang: 'EN',
    },
    hero: {
      status: '深圳 · AI Agent 工程师 · shanezchang.github.io',
      name: '张帅',
      tagline:
        '我做 AI Agent 系统、评测基准和安静克制的本地小工具——从亿级数据采集与仓储后端出发，现在在一线做生产级多 Agent 工程。',
      thesis:
        '我相信真正能长期复利的 AI 系统，靠的不是更重的框架或模型自评，而是把模糊输出拆成可独立核验的外部证据、极简底座，以及一个由 AI 持续编译的知识代码库。',
      ctaPrimary: '浏览作品',
      ctaSecondary: '查看完整简历',
    },
    ledgerTitle: '证据台账 · L1 公开可核',
    ledgerHint: '点击切换条目',
    ledger: [
      {
        id: 'psb',
        tab: '评测论文',
        badge: 'EMNLP 2026',
        figure: 'κ = 0.84',
        claim:
          'PeopleSearchBench 用“条件拆解 + 实时网页核验”替代整体式 LLM-as-a-Judge，让找人 Agent 评测真正可复现。',
        rows: [
          ['规模', '119 条查询 · 200 对盲审'],
          ['一致率', '三档 86.5% · 二值 93.0%'],
          ['天花板', '双人盲审 κ = 0.87 / 0.88'],
          ['开源', '163 Stars · 40 Forks（MIT）'],
        ],
        sourceLabel: '查看 arXiv:2603.27476',
        sourceHref: 'https://arxiv.org/abs/2603.27476',
        updated: '核验于 2026-12-19',
      },
      {
        id: 'tool',
        tab: 'Agent',
        badge: '生产指标',
        figure: '26% → 63%',
        claim:
          '在 Lessie AI 通过重构工具组织、技能渐进式披露与中间件上下文注入，将 KOL 找人评测集工具调用通过率从 26% 提至 63%。',
        rows: [
          ['入口', '@lessie/cli · mcp-server · skill'],
          ['CLI', 'v0.11.0 · 14 个 npm 版本'],
          ['下载量', '两包合计 7,767（含 CI/镜像）'],
          ['角色', '核心 Agent 研发'],
        ],
        sourceLabel: '查看开发者入口',
        sourceHref: '/cn/projects/lessie-developer-surfaces/',
        updated: '公开简历记录',
      },
      {
        id: 'osko',
        tab: 'Osko',
        badge: 'Rust · MIT',
        figure: '47,735 → 223',
        claim:
          '用 Rust 写了个带 3 个只读 MCP 工具的个人电脑飞行记录仪，根治 Windows 同目录子进程版本翻转，清理掉四万多条冗余行。',
        rows: [
          ['版本', 'v1.8.1 · 2026-12-18'],
          ['存储', 'SQLite WAL · 33.38 MiB'],
          ['降频', '失焦轮询 2s → 15s'],
          ['实测发现', '远程串流 50 W → 息屏 12–20 W'],
        ],
        sourceLabel: '查看 Osko 详情',
        sourceHref: '/cn/projects/osko/',
        updated: '核验于 2026-12-18',
      },
      {
        id: 'wiki',
        tab: 'Wiki',
        badge: '编译型记忆',
        figure: '9 天 / 75 篇',
        claim:
          '让 Antigravity、Claude Code 和 Codex 共用一个纯 Markdown 的 Git 仓库，替代一次性聊天记忆和临时 RAG。',
        rows: [
          ['提交', '12-11 起累计 163 次 Git 提交'],
          ['分层', '04-Raw 只读 · 01–03 编译'],
          ['巡检', '每周一 09:30 自动 Lint + TG 汇报'],
          ['同步', '单一规则母版分发至 3 端'],
        ],
        sourceLabel: '了解架构细节',
        sourceHref: '/cn/projects/walle-wiki/',
        updated: '核验于 2026-12-19',
      },
    ] as LedgerEntry[],
    proofStrip: [
      { val: '163', label: 'PeopleSearchBench GitHub Stars（40 Forks，EMNLP 2026）' },
      { val: '7,767', label: '@lessie/cli 与 mcp-server npm 累计下载（含 CI/镜像）' },
      { val: '10', label: '公开原创 GitHub 仓库（覆盖 Rust / Python / TS / Astro）' },
      { val: '−37%', label: 'Floyd-Warshall 优化 5,000+ 库位平均拣货路径' },
    ],
    sections: {
      workTitle: '代表作品',
      workSub: '论文、系统工具与安静的个人小软件——全部对应真实可运行的代码与可核验数字。',
      workMore: '全部 9 个项目',
      moreTools: '顺手造的工具与底座',
      writingTitle: '最新文章',
      writingSub: '只写亲手在跑、在改、在踩坑的一手笔记，不做二手 AI 新闻搬运。',
      writingMore: '全部文章',
      principlesTitle: '工程信条',
      nowTitle: '近况 · 2026 年 12 月',
      nowMore: '完整近况页',
      connectTitle: '在这里找到我',
      connectSub: '所有长文都会同步沉淀在这里，支持 RSS 与 /llms.txt。公众号深度长文与小红书卡片也陆续同步。',
    },
    principles: [
      {
        title: '回执不等于真相。',
        body: 'HTTP 200、字幕出完、预览就绪，都不代表事情真的完成了。至少核验两项独立证据——通常是最终落盘产物和线上真实状态。',
      },
      {
        title: '用外部世界核验，而不是让另一个模型打分。',
        body: '让大模型整体给大模型打分，往往奖励的是文风而不是事实。把问题拆成可独立证伪的原子条件，逐条查外部来源；查不到就直接标未知。',
      },
      {
        title: '持续编译记忆，而不是囤积碎片。',
        body: '临时 RAG 每次对话都在重新拼碎片，矛盾永远藏在角落里。把只读原始素材和经过 Lint 体检的 Markdown + Git 仓库分开，人和 AI 的认知才能复利。',
      },
      {
        title: '先铺地板，再搭上面的房间。',
        body: '清晰的契约、克制的依赖和硬核的测试，比花哨的抽象活得久得多。小项目不必背负臃肿的备份与回滚脚本，修好验证完直接正向往前推。',
      },
    ],
    nowSummary: [
      '在超线性科技继续推进生产级 AI Agent、统一 MCP 与评测体系建设。',
      '打磨 Osko（v1.8.1），并验收 Duologue（译声）的本地 1.2.0 双引擎重构。',
      '把 75 篇规模的个人 LLM Wiki 转化为稳定的中英文写作节奏（个人站 / 公众号 / 小红书）。',
      '业余写一个背景在 2030–2049 年的科幻系列，聊 AI 审计、漂移度与“昨日史学”。',
    ],
    channels: [
      {
        name: 'GitHub',
        handle: '@shanezchang',
        note: '源码、发行版与 10 个公开原创仓库。',
        href: 'https://github.com/shanezchang',
        icon: '/assets/github.svg',
      },
      {
        name: '小红书',
        handle: 'Shane做外贸AI',
        note: '文字卡片切片、录屏拆解与日常工程实验（站内搜昵称）。',
      },
      {
        name: '微信公众号',
        handle: '建设中 · 同步本站长文',
        note: '深度工程复盘首发后同步；现可先通过 RSS 订阅本站。',
      },
      {
        name: 'X (Twitter)',
        handle: '@ShaneZChang',
        note: '英文版本发布、评测观察与短工程帖。',
        href: 'https://x.com/shanezchang',
        icon: '/assets/x.svg',
      },
      {
        name: 'LinkedIn',
        handle: 'in/shanezchang',
        note: '职业履历、论文与同行联系。',
        href: 'https://www.linkedin.com/in/shanezchang/',
        icon: '/assets/linkedin.svg',
      },
      {
        name: 'Email / RSS / llms.txt',
        handle: SITE_EMAIL,
        note: '技术交流与合作直接发邮件；机器与阅读器走页脚 RSS 与 llms.txt。',
        href: `mailto:${SITE_EMAIL}`,
      },
    ],
    footer: {
      note: '基于 Astro 构建 · 零统计脚本 · 自托管 Maple Mono',
      chineseHome: 'EN',
      englishResume: '简历',
      rss: 'RSS',
      llms: 'llms.txt',
    },
    pages: {
      projectsTitle: '作品与实验',
      projectsLead: '生产系统、开源评测基准与个人小工具。此处仅收录 L1 可实名公开核验的项目。',
      filters: [
        { key: 'all', label: '全部' },
        { key: 'ai', label: 'AI 与评测' },
        { key: 'tools', label: '效率工具' },
        { key: 'systems', label: '系统底层' },
      ],
      writingTitle: '文章',
      writingLead: '基于真实运行、真实提交与明确边界的长文与工程笔记。',
      nowPageTitle: '近况',
      nowPageLead: '坐标深圳，按月更新。记录这段时间在忙什么、在造什么、在读和写什么。',
      aboutTitle: '关于',
      aboutLead: '数学本科出身，做过后端、大数据，现在在一线写 AI Agent。工作四年，依然最享受把一团模糊的问题拆成可核验的实体。',
      backHome: '首页',
      backProjects: '作品',
      backWriting: '文章',
      minRead: '分钟阅读',
      readInOther: '阅读英文版',
      whyHeading: '为什么要做',
      highlightsHeading: '工程细节与事实',
      caveatHeading: '口径与边界',
      galleryHeading: '更多截图',
      allTags: '全部',
    },
    nowSections: [
      {
        heading: '主业',
        items: [
          '在深圳超线性科技负责 AI Agent 系统、评测基础设施与开发者入口（CLI / MCP / Skill）。',
          '持续把 Agent 的质量做成可回归、可对比的工程指标，而不是靠零散抽查拍脑袋。',
        ],
      },
      {
        heading: '个人工具',
        items: [
          '维护 Rust 跨平台电脑飞行记录仪 Osko（v1.8.1），并接入了只读 MCP 让本地助手直接排查卡顿与能耗。',
          '推进 Duologue（译声）本地 1.2.0 双引擎重构的真人会议验收（公开正式版为 v1.1.0）。',
          '保持 Sideword、Plotip、Sayly 小巧、离线友好、没有多余膨胀。',
        ],
      },
      {
        heading: '写作与日常',
        items: [
          '持续维护一个由三款 AI 编程助手共享的 Markdown + Git 知识库，每周一自动 Lint 体检。',
          '长期打磨日常英语口语与跨文化表达——这也是 Sideword、Sayly 和 Duologue 诞生的直接原因。',
          '业余续写背景在 2030–2049 年的科幻系列《众愿纪元》，围绕 AI 漂移度审计与“昨日史学”展开。',
        ],
      },
    ],
    aboutBio: [
      '我是张帅（Shane Chang），25 岁，定居深圳。2022 年毕业于深圳大学数学与应用数学专业，工作四年，一路从后端与大数据走到了 AI Agent 工程一线。',
      '这些年在生产环境里写过 Python、Java、Go 和 Rust：在腾讯 CSIG 做过日均亿级的广告合规监测与风控，在扬腾带三人小队用三个月自建 WMS 替换 Odoo 并通过德勤上市审计，现在在超线性科技负责多 Agent 架构与开源评测基准。',
      '工作之外，我喜欢顺手为自己的烦心事造安静、自洽的小工具——一台偶尔发烫的电脑催生了飞行记录仪 Osko，想在终端背词写了 Sideword，不想看满屏广告查 IP 写了落点，不想拉机器人进会写了译声。平时也写点科幻、在深圳散步喂猫，偶尔打几把策略自走棋。',
    ],
    timeline: [
      {
        date: '2025.05 – 至今',
        title: 'AI Agent 研发工程师 · 超线性科技',
        body: '负责核心多 Agent 架构、工具调用优化（KOL 找人评测通过率 26% → 63%）、评测体系与 CLI / MCP / Skill 开发者入口。PeopleSearchBench 通讯作者（EMNLP 2026 Industry Track）。',
      },
      {
        date: '2023.08 – 2025.05',
        title: '后端工程师 · 扬腾数智科技',
        body: '3 人团队 3 个月自建 WMS 替换 Odoo（日操作 30,000+ 次）。主导 Floyd-Warshall 拣货路径优化（5,000+ 库位，平均路径缩短 37%），慢 SQL 降 80%（3.2s → 0.8s），接入德国仓机器人，通过德勤 IPO 审计与 GDPR。',
      },
      {
        date: '2022.07 – 2023.08',
        title: '后端 / 数据工程师 · 腾讯（CSIG）',
        body: '搭建 Kafka + K8s 亿级广告采集底座，调优分片 Redis Bloom Filter（误判率 < 0.1%），基于 Trie 树匹配 1 亿+ 企业名（涉诈线索 50 → 2,000 条/天，有效广告主识别率 30% → 95%），并负责腾讯云品牌保护 Go 后端。',
      },
      {
        date: '2018 – 2022',
        title: '理学学士 · 深圳大学',
        body: '数学科学学院 · 数学与应用数学专业。',
      },
    ],
    uses: [
      ['语言', 'Python (uv)、TypeScript、Rust、Go、Java、SQL'],
      ['AI 与 Agent', 'LangGraph、LangChain、MCP、CLI / Skill 封装、评测框架'],
      ['数据与基础设施', 'PostgreSQL + pgvector、SQLite WAL、Redis、Kafka、Docker、Kubernetes'],
      ['前端与客户端', 'Astro、React、Next.js、Tauri v2、SwiftUI、Tailwind CSS、Maple Mono'],
      ['知识与协作', 'Obsidian + Git 编译型 LLM Wiki（Antigravity / Claude Code / Codex 共享）'],
    ],
  },
} as const;
