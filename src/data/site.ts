import type { BrandMarkSpec, LinkKind } from './brand';

export interface ActionIconLink {
  kind: LinkKind;
  label: string;
  href: string;
  external?: boolean;
}

export interface ShowcaseSlide {
  id: string;
  tab: string;
  tabLogo: BrandMarkSpec;
  variant: 'image' | 'paper';
  title: string;
  logo: BrandMarkSpec;
  badge: string;
  teaser: string;
  image?: {
    light: string;
    dark?: string;
    width: number;
    height: number;
    alt: string;
    portrait?: boolean;
  };
  paperMeta?: {
    venueLine: string;
    fullTitle: string;
    anthologyId: string;
  };
  detailLabel: string;
  detailHref: string;
  actions: ActionIconLink[];
}

export interface CredentialItem {
  id: string;
  title?: string;
  wideLogo?: { src: string; alt: string; width: number; height: number };
  logo?: BrandMarkSpec;
  subtitle: string;
  href: string;
  external?: boolean;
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
        'I build production AI agent systems, open evaluation benchmarks, and quiet local software — tools that earn trust by showing real evidence instead of asking for it.',
      thesis:
        'Previously at Tencent (CSIG) and Yangteng. Now building Lessie AI at Superlinear, publishing at EMNLP, and crafting open-source tools in Rust and Python after hours.',
      ctaPrimary: 'Explore projects',
      ctaSecondary: 'Read the full resume',
    },
    heroSocials: [
      { kind: 'github', label: 'GitHub (@shanezchang)', href: 'https://github.com/shanezchang', external: true },
      { kind: 'x', label: 'X (@ShaneZChang)', href: 'https://x.com/shanezchang', external: true },
      { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shanezchang/', external: true },
    ] as ActionIconLink[],
    showcaseLabel: 'Selected highlights',
    showcaseHint: 'Click to preview',
    showcase: [
      {
        id: 'osko',
        tab: 'Osko',
        tabLogo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        variant: 'image',
        title: 'Osko',
        logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        badge: 'Rust · macOS & Windows',
        teaser: 'A quiet flight recorder for your computer. When a stutter fades before you open Monitor, Osko already kept the tape.',
        image: {
          light: '/assets/work/osko-overview-light.webp',
          dark: '/assets/work/osko-overview-dark.webp',
          width: 1760,
          height: 1149,
          alt: 'Osko overview window matching light and dark theme',
        },
        detailLabel: 'Explore Osko',
        detailHref: '/projects/osko/',
        actions: [
          { kind: 'web', label: 'Osko website', href: 'https://osko-mac.vercel.app/', external: true },
          { kind: 'github', label: 'Osko on GitHub', href: 'https://github.com/shanezchang/osko', external: true },
        ],
      },
      {
        id: 'duologue',
        tab: 'Duologue',
        tabLogo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
        variant: 'image',
        title: 'Duologue',
        logo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
        badge: 'v1.1.0 Public',
        teaser: 'Real-time Mandarin–English meeting interpretation on your own laptop — without inviting a bot into the call.',
        image: {
          light: '/assets/work/duologue-live.png',
          width: 560,
          height: 612,
          alt: 'Duologue live bilingual meeting interpreter window',
          portrait: true,
        },
        detailLabel: 'Explore Duologue',
        detailHref: '/projects/duologue/',
        actions: [
          { kind: 'web', label: 'Duologue website', href: 'https://duologue-meeting.vercel.app/zh/', external: true },
          { kind: 'github', label: 'Duologue on GitHub', href: 'https://github.com/shanezchang/meeting-bridge', external: true },
        ],
      },
      {
        id: 'plotip',
        tab: 'Plotip',
        tabLogo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
        variant: 'image',
        title: 'Plotip',
        logo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
        badge: 'Offline Map · OSS',
        teaser: 'Offline IP geolocation and regional CIDR browsing on a self-hosted world map. Zero ads, zero paid API keys.',
        image: {
          light: '/assets/work/plotip-preview.png',
          width: 1440,
          height: 960,
          alt: 'Plotip interactive world map IP lookup',
        },
        detailLabel: 'Explore Plotip',
        detailHref: '/projects/plotip/',
        actions: [
          { kind: 'web', label: 'Plotip website', href: 'https://plotip.vercel.app/', external: true },
          { kind: 'github', label: 'Plotip on GitHub', href: 'https://github.com/shanezchang/plotip', external: true },
        ],
      },
      {
        id: 'emnlp',
        tab: 'EMNLP',
        tabLogo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 15, height: 10 },
        variant: 'paper',
        title: 'PeopleSearchBench',
        logo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 20, height: 14 },
        badge: 'EMNLP 2026',
        teaser: 'The first open benchmark for AI people-search agents — peer-reviewed and published in the EMNLP 2026 Industry Track.',
        paperMeta: {
          venueLine: 'ACL SIGDAT · Industry Track · Budapest',
          fullTitle: 'PeopleSearchBench: Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
          anthologyId: 'ACL Anthology · 2026.emnlp-industry.66',
        },
        detailLabel: 'Read the story',
        detailHref: '/projects/people-search-bench/',
        actions: [
          { kind: 'acl', label: 'ACL Anthology', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
          { kind: 'arxiv', label: 'arXiv paper', href: 'https://arxiv.org/abs/2603.27476', external: true },
          { kind: 'github', label: 'PeopleSearchBench on GitHub', href: 'https://github.com/LessieAI/people-search-bench', external: true },
        ],
      },
    ] as ShowcaseSlide[],
    credentialsLabel: 'Background & recognition',
    credentials: [
      {
        id: 'emnlp',
        wideLogo: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        subtitle: 'Premier ACL NLP conference · Industry Track author',
        href: '#research',
      },
      {
        id: 'superlinear',
        title: 'Superlinear · Lessie',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' },
        subtitle: 'Core AI Agent engineer · evals & developer tools',
        href: '/projects/lessie-developer-surfaces/',
      },
      {
        id: 'tencent',
        title: 'Tencent',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' },
        subtitle: 'Former CSIG backend & data engineer',
        href: '/about/',
      },
      {
        id: 'github',
        title: 'Open Source',
        logo: { src: '/assets/github.svg', mode: 'mono' },
        subtitle: '@shanezchang · Rust, Python, TypeScript',
        href: 'https://github.com/shanezchang',
        external: true,
      },
    ] as CredentialItem[],
    research: {
      heading: 'Published research',
      sub: 'Peer-reviewed work bridging academic evaluation standards and deployed AI agents.',
      badge: 'EMNLP 2026 · Industry Track',
      role: 'Corresponding author',
      venueTag: 'ACL Anthology · SIGDAT',
      venuePlace: 'Budapest, Hungary · Oct 2026',
      emnlpBg:
        'EMNLP (Empirical Methods in Natural Language Processing) is organized by ACL’s SIGDAT and ranks among the world’s premier international conferences in AI and language technologies. Its Industry Track is reserved for peer-reviewed systems and benchmarks built for real-world deployment rather than lab-only demos.',
      title: 'PeopleSearchBench',
      fullTitle: 'Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
      pitch:
        'We created and open-sourced the first public benchmark built specifically for AI people-search agents — across recruiting, B2B prospecting, expert discovery, and creator search. Instead of trusting a model’s subjective score, it replaces guesswork with verifiable, real-world evidence. Formally published in the ACL Anthology (2026.emnlp-industry.66).',
      detailLabel: 'Open full case study',
      detailHref: '/projects/people-search-bench/',
      links: [
        { kind: 'acl', label: 'ACL Anthology', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
        { kind: 'arxiv', label: 'arXiv', href: 'https://arxiv.org/abs/2603.27476', external: true },
        { kind: 'github', label: 'GitHub', href: 'https://github.com/LessieAI/people-search-bench', external: true },
      ] as ActionIconLink[],
    },
    sections: {
      workTitle: 'Things I built',
      workSub: 'System utilities, desktop apps, and agent tooling — click any card for the story, or jump straight to GitHub.',
      workMore: 'All 9 projects',
      moreTools: 'More tools & experiments',
      detailsLabel: 'Details',
      writingTitle: 'Writing',
      writingSub: 'First-hand essays on agent evaluation, local tools, and keeping software small. No recycled news.',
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
        note: 'Source code, releases, and open-source tools.',
        href: 'https://github.com/shanezchang',
        kind: 'github' as LinkKind,
      },
      {
        name: 'X (Twitter)',
        handle: '@ShaneZChang',
        note: 'Release notes, evaluation takeaways, and short engineering posts.',
        href: 'https://x.com/shanezchang',
        kind: 'x' as LinkKind,
      },
      {
        name: 'LinkedIn',
        handle: 'in/shanezchang',
        note: 'Career timeline, papers, and direct engineering messages.',
        href: 'https://www.linkedin.com/in/shanezchang/',
        kind: 'linkedin' as LinkKind,
      },
      {
        name: 'Email',
        handle: SITE_EMAIL,
        note: 'Best way to reach me for engineering discussions or collaborations.',
        href: `mailto:${SITE_EMAIL}`,
        kind: 'mail' as LinkKind,
      },
      {
        name: 'RSS feed',
        handle: '/rss.xml',
        note: 'Subscribe to every new essay without an algorithm in the middle.',
        href: '/rss.xml',
        kind: 'rss' as LinkKind,
      },
      {
        name: 'llms.txt',
        handle: '/llms.txt',
        note: 'Plain-text index of my bio, projects, and essays for AI agents.',
        href: '/llms.txt',
        kind: 'llms' as LinkKind,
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
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' } as BrandMarkSpec,
        body: 'Own core multi-agent architecture, tool-calling optimization (26% → 63% on KOL people-search eval), evaluation infrastructure, and CLI / MCP / Skill surfaces. Corresponding author of PeopleSearchBench (EMNLP 2026 Industry Track).',
      },
      {
        date: '2023.08 – 2025.05',
        title: 'Backend Engineer · Yangteng Digital Technology',
        logo: { src: '/assets/yangteng-logo.svg', mode: 'paper' } as BrandMarkSpec,
        body: '3-person team shipped an in-house WMS replacing Odoo in 3 months (30K+ daily ops). Built a Floyd-Warshall picking-path engine across 5,000+ slots (−37% average path), cut slow SQL by 80% (3.2 s → 0.8 s), integrated warehouse robotics in Germany, and passed Deloitte IPO audit + GDPR.',
      },
      {
        date: '2022.07 – 2023.08',
        title: 'Backend / Data Engineer · Tencent (CSIG)',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' } as BrandMarkSpec,
        body: 'Built Kafka + K8s ad-monitoring ingestion (100M+ daily records), sharded Redis Bloom filters (<0.1% FPR), a Trie entity matcher over 100M+ companies (fraud leads 50 → 2,000/day; valid-advertiser rate 30% → 95%), and the Go backend for Brand Protection.',
      },
      {
        date: '2018 – 2022',
        title: 'B.Sc. in Mathematics · Shenzhen University',
        logo: { src: '/assets/szu-logo.png', mode: 'paper' } as BrandMarkSpec,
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
        '我做生产级 AI Agent 系统、开源评测基准和安静克制的本地软件——让每一件作品都能用真实证据自证，而不是靠一句“已完成”让人相信。',
      thesis:
        '曾先后在腾讯（CSIG）与扬腾数智科技做数据与后端系统；现在在超线性科技构建 Lessie AI，在 EMNLP 发表研究，业余用 Rust 与 Python 打磨开源小工具。',
      ctaPrimary: '浏览作品',
      ctaSecondary: '查看完整简历',
    },
    heroSocials: [
      { kind: 'github', label: 'GitHub (@shanezchang)', href: 'https://github.com/shanezchang', external: true },
      { kind: 'x', label: 'X (@ShaneZChang)', href: 'https://x.com/shanezchang', external: true },
      { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shanezchang/', external: true },
    ] as ActionIconLink[],
    showcaseLabel: '精选亮点',
    showcaseHint: '点击切换预览',
    showcase: [
      {
        id: 'osko',
        tab: 'Osko',
        tabLogo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        variant: 'image',
        title: 'Osko',
        logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        badge: 'Rust · 双端开源',
        teaser: '给个人电脑装上的飞行记录仪——等你发现卡顿再切出监控时，它早就把现场录下来了。',
        image: {
          light: '/assets/work/osko-overview-light.webp',
          dark: '/assets/work/osko-overview-dark.webp',
          width: 1760,
          height: 1149,
          alt: 'Osko 总览界面实拍（随明暗主题切换）',
        },
        detailLabel: '了解 Osko',
        detailHref: '/cn/projects/osko/',
        actions: [
          { kind: 'web', label: 'Osko 官网', href: 'https://osko-mac.vercel.app/', external: true },
          { kind: 'github', label: 'Osko GitHub 仓库', href: 'https://github.com/shanezchang/osko', external: true },
        ],
      },
      {
        id: 'duologue',
        tab: '译声',
        tabLogo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
        variant: 'image',
        title: 'Duologue（译声）',
        logo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
        badge: 'v1.1.0 公开版',
        teaser: '跑在自己电脑上的实时中英会议同传——不必把陌生机器人拉进会议室。',
        image: {
          light: '/assets/work/duologue-live.png',
          width: 560,
          height: 612,
          alt: 'Duologue 译声实时双语同传窗口',
          portrait: true,
        },
        detailLabel: '了解译声',
        detailHref: '/cn/projects/duologue/',
        actions: [
          { kind: 'web', label: '译声官网', href: 'https://duologue-meeting.vercel.app/zh/', external: true },
          { kind: 'github', label: '译声 GitHub 仓库', href: 'https://github.com/shanezchang/meeting-bridge', external: true },
        ],
      },
      {
        id: 'plotip',
        tab: '落点',
        tabLogo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
        variant: 'image',
        title: 'Plotip（落点）',
        logo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
        badge: '离线地图 · 开源',
        teaser: '自托管世界地图上的离线 IP 定位与网段浏览——零广告、零账号、零付费密钥。',
        image: {
          light: '/assets/work/plotip-preview.png',
          width: 1440,
          height: 960,
          alt: 'Plotip 落点世界地图 IP 查询界面',
        },
        detailLabel: '了解落点',
        detailHref: '/cn/projects/plotip/',
        actions: [
          { kind: 'web', label: '落点在线访问', href: 'https://plotip.vercel.app/', external: true },
          { kind: 'github', label: '落点 GitHub 仓库', href: 'https://github.com/shanezchang/plotip', external: true },
        ],
      },
      {
        id: 'emnlp',
        tab: 'EMNLP',
        tabLogo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 15, height: 10 },
        variant: 'paper',
        title: 'PeopleSearchBench',
        logo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 20, height: 14 },
        badge: 'EMNLP 2026',
        teaser: '首个面向 AI 找人智能体的公开评测基准，经同行评审正式收录于国际 NLP 顶会 EMNLP 2026 Industry Track。',
        paperMeta: {
          venueLine: 'ACL SIGDAT · Industry Track · 布达佩斯',
          fullTitle: 'PeopleSearchBench: Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
          anthologyId: 'ACL Anthology · 2026.emnlp-industry.66',
        },
        detailLabel: '了解这篇论文',
        detailHref: '/cn/projects/people-search-bench/',
        actions: [
          { kind: 'acl', label: 'ACL Anthology 论文', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
          { kind: 'arxiv', label: 'arXiv 预印本', href: 'https://arxiv.org/abs/2603.27476', external: true },
          { kind: 'github', label: 'GitHub 仓库', href: 'https://github.com/LessieAI/people-search-bench', external: true },
        ],
      },
    ] as ShowcaseSlide[],
    credentialsLabel: '经历与认可',
    credentials: [
      {
        id: 'emnlp',
        wideLogo: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        subtitle: 'ACL 国际顶会 · Industry Track',
        href: '#research',
      },
      {
        id: 'superlinear',
        title: '超线性 · Lessie',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' },
        subtitle: '核心 AI Agent 与开发者工具',
        href: '/cn/projects/lessie-developer-surfaces/',
      },
      {
        id: 'tencent',
        title: '腾讯',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' },
        subtitle: '前 CSIG 后端与数据工程师',
        href: '/cn/about/',
      },
      {
        id: 'github',
        title: '开源社区',
        logo: { src: '/assets/github.svg', mode: 'mono' },
        subtitle: '@shanezchang · Rust / Python',
        href: 'https://github.com/shanezchang',
        external: true,
      },
    ] as CredentialItem[],
    research: {
      heading: '学术论文',
      sub: '把工业界真实的 Agent 评测难题，做成经得起同行评审的公开基准。',
      badge: 'EMNLP 2026 · Industry Track',
      role: '通讯作者',
      venueTag: 'ACL Anthology · SIGDAT',
      venuePlace: '匈牙利 · 布达佩斯 · 2026 年 10 月',
      emnlpBg:
        'EMNLP（自然语言处理实证方法大会）由国际计算语言学学会 ACL 旗下 SIGDAT 主办，是 NLP 与 AI 领域公认的国际顶级学术会议之一。其 Industry Track 专为真正走出实验室、面向真实工业界落地的系统与行业基准设立，经严格同行评审录用。',
      title: 'PeopleSearchBench',
      fullTitle: 'Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
      pitch:
        '我们主导构建并开源了首个专门面向 AI 找人智能体的公开评测基准，覆盖招聘、B2B 拓客、专家检索与达人发现。它跳出容易失真的大模型主观打分，改用可独立溯源的真实世界核验重新定义“找得准”。论文已正式收录于 ACL Anthology（2026.emnlp-industry.66）。',
      detailLabel: '查看完整介绍与细节',
      detailHref: '/cn/projects/people-search-bench/',
      links: [
        { kind: 'acl', label: 'ACL Anthology', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
        { kind: 'arxiv', label: 'arXiv', href: 'https://arxiv.org/abs/2603.27476', external: true },
        { kind: 'github', label: 'GitHub', href: 'https://github.com/LessieAI/people-search-bench', external: true },
      ] as ActionIconLink[],
    },
    sections: {
      workTitle: '亲手做的作品',
      workSub: '系统工具、桌面客户端与 Agent 生态——点卡片看背后的故事，点图标直达 GitHub 与官网。',
      workMore: '全部 9 个项目',
      moreTools: '更多小工具与实验',
      detailsLabel: '查看详情',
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
        note: '源码、发行版与开源小工具。',
        href: 'https://github.com/shanezchang',
        kind: 'github' as LinkKind,
      },
      {
        name: '小红书',
        handle: 'Shane做外贸AI',
        note: '文字卡片切片、录屏拆解与日常工程实验（站内搜昵称）。',
        kind: 'note' as LinkKind,
      },
      {
        name: '微信公众号',
        handle: '建设中 · 同步本站长文',
        note: '深度工程复盘首发后同步；现可先通过 RSS 订阅本站。',
        kind: 'chat' as LinkKind,
      },
      {
        name: 'X (Twitter)',
        handle: '@ShaneZChang',
        note: '英文版本发布、评测观察与短工程帖。',
        href: 'https://x.com/shanezchang',
        kind: 'x' as LinkKind,
      },
      {
        name: 'LinkedIn',
        handle: 'in/shanezchang',
        note: '职业履历、论文与同行联系。',
        href: 'https://www.linkedin.com/in/shanezchang/',
        kind: 'linkedin' as LinkKind,
      },
      {
        name: 'Email / RSS / llms.txt',
        handle: SITE_EMAIL,
        note: '技术交流与合作直接发邮件；机器与阅读器走页脚 RSS 与 llms.txt。',
        href: `mailto:${SITE_EMAIL}`,
        kind: 'mail' as LinkKind,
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
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' } as BrandMarkSpec,
        body: '负责核心多 Agent 架构、工具调用优化（KOL 找人评测通过率 26% → 63%）、评测体系与 CLI / MCP / Skill 开发者入口。PeopleSearchBench 通讯作者（EMNLP 2026 Industry Track）。',
      },
      {
        date: '2023.08 – 2025.05',
        title: '后端工程师 · 扬腾数智科技',
        logo: { src: '/assets/yangteng-logo.svg', mode: 'paper' } as BrandMarkSpec,
        body: '3 人团队 3 个月自建 WMS 替换 Odoo（日操作 30,000+ 次）。主导 Floyd-Warshall 拣货路径优化（5,000+ 库位，平均路径缩短 37%），慢 SQL 降 80%（3.2s → 0.8s），接入德国仓机器人，通过德勤 IPO 审计与 GDPR。',
      },
      {
        date: '2022.07 – 2023.08',
        title: '后端 / 数据工程师 · 腾讯（CSIG）',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' } as BrandMarkSpec,
        body: '搭建 Kafka + K8s 亿级广告采集底座，调优分片 Redis Bloom Filter（误判率 < 0.1%），基于 Trie 树匹配 1 亿+ 企业名（涉诈线索 50 → 2,000 条/天，有效广告主识别率 30% → 95%），并负责腾讯云品牌保护 Go 后端。',
      },
      {
        date: '2018 – 2022',
        title: '理学学士 · 深圳大学',
        logo: { src: '/assets/szu-logo.png', mode: 'paper' } as BrandMarkSpec,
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
