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
  title: string;
  logo: BrandMarkSpec;
  badge: string;
  teaser: string;
  image: {
    light: string;
    dark?: string;
    width: number;
    height: number;
    alt: string;
    portrait?: boolean;
  };
  detailLabel: string;
  detailHref: string;
  liveEmbed?: { url: string; host: string };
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

export interface PublicationItem {
  id: string;
  title: string;
  fullTitle: string;
  venue: string;
  role: string;
  summary: string;
  emblem?: { src: string; alt: string; width: number; height: number };
  logo?: BrandMarkSpec;
  detailHref: string;
  detailLabel: string;
  links: ActionIconLink[];
}

export const SITE_EMAIL = 'shane.z.chang@gmail.com';
export const SITE_ORIGIN = 'https://shanezchang.github.io';

export const copy = {
  en: {
    siteName: 'Shane Chang',
    metaDesc:
      'Shane Chang — AI Agent engineer at Superlinear (Lessie AI & hiCreator) in Shenzhen. Open-source local tools (Unshill, Osko, Duologue) and EMNLP 2026 research.',
    nav: {
      projects: 'Projects',
      now: 'Now',
      about: 'About',
      resume: 'Resume',
      otherLang: '中文',
    },
    hero: {
      status: 'Shenzhen · shanezchang.github.io',
      name: 'Shane Chang',
      tagline:
        'AI agent engineer at Superlinear, working on Lessie AI and hiCreator. Outside work I build local tools in Rust and Python and publish open evaluation work.',
      thesis:
        'Previously backend & data at Tencent (CSIG) and Yangteng. Co-author of PeopleSearchBench (EMNLP 2026).',
      ctaPrimary: 'Projects',
      ctaSecondary: 'Resume',
    },
    heroSocials: [
      { kind: 'github', label: 'GitHub (@shanezchang)', href: 'https://github.com/shanezchang', external: true },
      { kind: 'x', label: 'X (@ShaneZChang)', href: 'https://x.com/shanezchang', external: true },
      { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shanezchang/', external: true },
      { kind: 'mail', label: `Email (${SITE_EMAIL})`, href: `mailto:${SITE_EMAIL}`, external: false },
    ] as ActionIconLink[],
    showcaseLabel: 'Preview',
    showcaseHint: '4 builds',
    showcase: [
      {
        id: 'osko',
        tab: 'Osko',
        tabLogo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        title: 'Osko',
        logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        badge: 'v1.8.1 · Rust',
        teaser: 'Local flight recorder and power ledger for macOS & Windows, with read-only MCP.',
        image: {
          light: '/assets/work/osko-win-overview-light.webp',
          dark: '/assets/work/osko-win-overview-dark.webp',
          width: 1760,
          height: 1149,
          alt: 'Osko v1.8.1 Windows 11 Tauri overview window matching light and dark theme',
        },
        detailLabel: 'Details',
        detailHref: '/projects/osko/',
        actions: [
          { kind: 'web', label: 'Osko website', href: 'https://osko-app.vercel.app/', external: true },
          { kind: 'github', label: 'Osko on GitHub', href: 'https://github.com/shanezchang/osko', external: true },
        ],
      },
      {
        id: 'unshill',
        tab: 'Unshill',
        tabLogo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        title: 'Unshill',
        logo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        badge: 'v5.7 · Live Demo',
        teaser: 'Zero-LLM upstream provenance defense against link-less RAG astroturfing (−82.2% wild hijacking, 0.95 ms).',
        image: {
          light: '/assets/work/unshill-dashboard.png',
          dark: '/assets/work/unshill-dashboard-dark.png',
          width: 1264,
          height: 715,
          alt: 'Unshill v5.7 interactive provenance sieve and live auditing workbench',
        },
        detailLabel: 'Details',
        detailHref: '/projects/unshill/',
        liveEmbed: { url: 'https://unshill-web.pages.dev/', host: 'unshill-web.pages.dev' },
        actions: [
          { kind: 'web', label: 'Unshill live demo', href: 'https://unshill-web.pages.dev', external: true },
          { kind: 'github', label: 'Unshill on GitHub', href: 'https://github.com/shanezchang/unshill', external: true },
        ],
      },
      {
        id: 'lessie',
        tab: 'Lessie AI',
        tabLogo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
        title: 'Lessie AI',
        logo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
        badge: 'People Search · Agent',
        teaser: 'Production AI people-search engine at Superlinear, with CLI, MCP server, and Skill.',
        image: {
          light: '/assets/work/lessie-cover.png',
          width: 1424,
          height: 860,
          alt: 'Lessie AI people search engine interface',
        },
        detailLabel: 'Details',
        detailHref: '/projects/lessie/',
        liveEmbed: { url: 'https://lessie.ai/', host: 'lessie.ai' },
        actions: [
          { kind: 'web', label: 'Lessie AI website', href: 'https://lessie.ai/', external: true },
          { kind: 'github', label: 'lessie-skill on GitHub', href: 'https://github.com/LessieAI/lessie-skill', external: true },
        ],
      },
      {
        id: 'hicreator',
        tab: 'hiCreator',
        tabLogo: { src: '/assets/brands/hicreator.svg', mode: 'bleed' },
        title: 'hiCreator',
        logo: { src: '/assets/brands/hicreator.svg', mode: 'bleed' },
        badge: 'MCP · OAuth 2.1',
        teaser: 'Global creator marketing AI platform with remote MCP and Agent Skill.',
        image: {
          light: '/assets/work/hicreator-cover.png',
          width: 1424,
          height: 824,
          alt: 'hiCreator global creator marketing interface showing cross-platform discovery and metrics',
        },
        detailLabel: 'Details',
        detailHref: '/projects/hicreator/',
        liveEmbed: { url: 'https://hicreator.ai/', host: 'hicreator.ai' },
        actions: [
          { kind: 'web', label: 'hiCreator website', href: 'https://hicreator.ai/', external: true },
          { kind: 'github', label: 'hicreator-agent on GitHub', href: 'https://github.com/Archivev/hicreator-agent', external: true },
        ],
      },
    ] as ShowcaseSlide[],
    credentialsLabel: 'Affiliations',
    credentials: [
      {
        id: 'superlinear',
        title: 'Superlinear',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' },
        subtitle: 'Lessie AI & hiCreator · 2025 – Present',
        href: '#work',
      },
      {
        id: 'emnlp',
        wideLogo: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        subtitle: 'Industry Track · PeopleSearchBench',
        href: '#research',
      },
      {
        id: 'tencent',
        title: 'Tencent',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' },
        subtitle: 'Former CSIG Backend & Data',
        href: '#experience',
      },
      {
        id: 'github',
        title: 'GitHub',
        logo: { src: '/assets/github.svg', mode: 'mono' },
        subtitle: '@shanezchang · Rust, Python, TS',
        href: 'https://github.com/shanezchang',
        external: true,
      },
    ] as CredentialItem[],
    publications: [
      {
        id: 'people-search-bench',
        title: 'PeopleSearchBench',
        fullTitle: 'Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
        venue: 'EMNLP 2026 · Industry Track',
        role: 'Co-author',
        summary:
          'Open benchmark of 119 multilingual queries across recruiting, B2B prospecting, expert discovery, and creator search, verified per criterion against live web pages.',
        emblem: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        detailHref: '/projects/people-search-bench/',
        detailLabel: 'Case study',
        links: [
          { kind: 'acl', label: 'ACL Anthology', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
          { kind: 'arxiv', label: 'arXiv', href: 'https://arxiv.org/abs/2603.27476', external: true },
          { kind: 'github', label: 'GitHub', href: 'https://github.com/LessieAI/people-search-bench', external: true },
        ],
      },
      {
        id: 'unshill',
        title: 'Unshill',
        fullTitle: 'Defending Search-Augmented LLMs Against Link-less Astroturfing via Cross-Thread Behavioral Provenance',
        venue: 'Preprint v5.7 · 2026',
        role: 'Sole Author',
        summary:
          'Audits Reddit and Hacker News (3,504 primary RAG trials, 146k HN items, 3-human audit κ = 0.875), showing naive URL filters backfire on link-less pitches (+10.4 pts, p = 0.0114) while zero-LLM provenance cuts wild hijacking 82.2% (86.7% clean Top-1) at 0.95 ms.',
        logo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        detailHref: '/projects/unshill/',
        detailLabel: 'Case study',
        links: [
          { kind: 'web', label: 'Live demo', href: 'https://unshill-web.pages.dev', external: true },
          { kind: 'paper', label: 'Preprint v5.7 PDF', href: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf', external: true },
          { kind: 'github', label: 'GitHub', href: 'https://github.com/shanezchang/unshill', external: true },
        ],
      },
    ] as PublicationItem[],
    sections: {
      workTitle: 'Projects',
      workMore: 'All 11 projects',
      workGroupCompany: 'At Superlinear',
      workGroupOss: 'Open source',
      moreToolsLabel: 'More small tools & experiments',
      researchTitle: 'Research',
      experienceTitle: 'Experience',
      resumeOnePage: 'One-page PDF',
      resumeFull: 'Full resume',
      detailsLabel: 'Details',
    },
    experienceHighlights: [
      [
        'Lessie AI: Evolved workflows to LangChain / LangGraph multi-agent architecture, lifting KOL tool-calling pass rate 26% → 63%.',
        'hiCreator & Lessie Surfaces: Shipped hiCreator remote Streamable HTTP MCP (OAuth 2.1 + API key) via hicreator-agent, alongside @lessie/cli, @lessie/mcp-server, and lessie-skill.',
        'PeopleSearchBench (EMNLP 2026 Industry Track): Built the open external-verification benchmark from zero and wired it into daily regression gating.',
      ],
      [
        'Replaced open-source Odoo with an in-house distributed-transaction WMS (30K+ daily ops); Floyd-Warshall picking engine over 5,000+ slots cut paths 37%.',
        'Integrated German warehouse robotics, passed Deloitte IPO audit (RBAC + ABAC & audit logs), and cut slow-SQL response 3.2s → 0.8s.',
      ],
      [
        'Built Kafka + K8s ad-collection pipeline (100M+ records/day across web, app & Mini Program; 50+ Airtest devices) producing watermarked legal evidence for regulators.',
        'Trie matching over 100M+ companies lifted valid fraud-advertiser identification 30% → 95%; shipped Go backend for Tencent Cloud Brand Protection.',
      ],
    ],
    footer: {
      note: 'Astro · self-hosted Maple Mono · zero trackers',
      chineseHome: '中文',
      englishResume: 'Resume',
      llms: 'llms.txt',
    },
    pages: {
      projectsTitle: 'Projects',
      projectsLead: 'Featured open-source tools, platforms, and benchmarks. Smaller experiments are folded below.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'ai', label: 'AI & Eval' },
        { key: 'tools', label: 'Tools' },
        { key: 'systems', label: 'Systems' },
      ],
      nowPageTitle: 'Now',
      nowPageLead: 'Shenzhen. A short monthly note on what I am working on.',
      aboutTitle: 'About',
      aboutLead: 'Mathematics graduate turned backend, data, and AI Agent engineer in Shenzhen.',
      backHome: 'Home',
      backProjects: 'Projects',
      whyHeading: 'Background',
      highlightsHeading: 'Engineering notes',
      caveatHeading: 'Note',
      galleryHeading: 'More figures & screenshots',
      allTags: 'All',
    },
    nowSections: [
      {
        heading: 'Work',
        items: [
          'Building multi-agent workflows, evaluation harnesses, and remote MCP / Skill surfaces for Lessie AI and hiCreator (hicreator.ai) at Superlinear.',
        ],
      },
      {
        heading: 'Research & tools',
        items: [
          'Finalized Unshill v5.7 preprint (3,504 primary live RAG trials across four LLM families, 146k public Hacker News items, 3-human blinded audit κ = 0.875, 0.95 ms streaming hot KV gate cutting wild hijacking 82.2% with 86.7% clean Top-1) and updated the live Cloudflare workbench & Remote MCP (unshill-web.pages.dev).',
          'Shipped Duologue v1.2.0 for macOS and Windows with dual fast/precision pipelines and pure-text subtitle mode.',
          'Maintaining Osko (v1.8.1) and smaller tools.',
        ],
      },
      {
        heading: 'Outside work',
        items: [
          'Keeping one shared Markdown + Git knowledge base across local coding agents, with a weekly automated lint job.',
          'Practicing everyday spoken English and drafting a hobby sci-fi series on the side.',
        ],
      },
    ],
    aboutBio: [
      'I am Shane Chang (Zhang Shuai), a 25-year-old software engineer in Shenzhen. I graduated from Shenzhen University in Mathematics and Applied Mathematics in 2022.',
      'Over the past four years I have shipped production systems in Python, Java, Go, and Rust: internet-scale ad-compliance pipelines at Tencent (CSIG), an in-house warehouse management system at Yangteng that replaced Odoo and passed a Deloitte IPO audit, and now AI agent systems, MCP tooling, and open benchmarks for Lessie AI and hiCreator at Superlinear.',
      'Outside work I build local tools for things that annoy me — a Rust flight recorder for desktop stutters (Osko), a bot-free bilingual meeting interpreter (Duologue), and a zero-LLM RAG provenance defense against link-less astroturfing (Unshill).',
    ],
    timeline: [
      {
        date: '2025.05 – Present',
        title: 'AI Agent Engineer · Superlinear Technology',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' } as BrandMarkSpec,
        body: 'Core multi-agent architecture, tool-calling optimization (26% → 63% on KOL search eval), evaluation infrastructure, and CLI / MCP / Skill surfaces across Lessie AI and hiCreator. Co-author of PeopleSearchBench (EMNLP 2026 Industry Track).',
      },
      {
        date: '2023.08 – 2025.05',
        title: 'Backend Engineer · Yangteng Digital Technology',
        logo: { src: '/assets/yangteng-logo.svg', mode: 'paper' } as BrandMarkSpec,
        body: '3-person team built an in-house WMS replacing Odoo in 3 months (30K+ daily ops). Floyd-Warshall picking-path engine across 5,000+ slots (−37% path), slow SQL −80% (3.2 s → 0.8 s), German warehouse robotics integration, Deloitte IPO audit & GDPR.',
      },
      {
        date: '2022.07 – 2023.07',
        title: 'Backend / Data Engineer · Tencent (CSIG)',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' } as BrandMarkSpec,
        body: 'Kafka + K8s ad-monitoring ingestion (100M+ daily records), sharded Redis Bloom filters (<0.1% FPR), Trie entity matcher over 100M+ companies (fraud leads 50 → 2,000/day; valid-advertiser rate 30% → 95%), and Go backend for Brand Protection.',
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
    ],
  },
  zh: {
    siteName: '张帅 · Shane',
    metaDesc:
      '张帅（Shane Chang），深圳超线性科技 AI Agent 研发工程师，参与 Lessie AI 与 hiCreator。开源本地工具（Unshill、Osko、Duologue）与 EMNLP 2026 论文作者。',
    nav: {
      projects: '作品',
      now: '近况',
      about: '关于',
      resume: '简历',
      otherLang: 'EN',
    },
    hero: {
      status: '深圳 · shanezchang.github.io',
      name: '张帅',
      tagline:
        '在深圳超线性科技做 AI Agent 研发，参与 Lessie AI 与 hiCreator。业余用 Rust 和 Python 写本地工具，也做开源评测与反水军研究。',
      thesis:
        '此前在腾讯（CSIG）和扬腾做数据与后端。EMNLP 2026 论文 PeopleSearchBench 合著者。',
      ctaPrimary: '作品',
      ctaSecondary: '简历',
    },
    heroSocials: [
      { kind: 'github', label: 'GitHub (@shanezchang)', href: 'https://github.com/shanezchang', external: true },
      { kind: 'x', label: 'X (@ShaneZChang)', href: 'https://x.com/shanezchang', external: true },
      { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shanezchang/', external: true },
      { kind: 'mail', label: `Email (${SITE_EMAIL})`, href: `mailto:${SITE_EMAIL}`, external: false },
    ] as ActionIconLink[],
    showcaseLabel: '预览',
    showcaseHint: '4 个项目',
    showcase: [
      {
        id: 'osko',
        tab: 'Osko',
        tabLogo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        title: 'Osko',
        logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
        badge: 'v1.8.1 · Rust',
        teaser: 'macOS / Windows 本地硬件飞行记录仪与能耗账单，带只读 MCP 接口。',
        image: {
          light: '/assets/work/osko-win-overview-light.webp',
          dark: '/assets/work/osko-win-overview-dark.webp',
          width: 1760,
          height: 1149,
          alt: 'Osko v1.8.1 Windows 11 总览界面实拍（随明暗主题切换）',
        },
        detailLabel: '详情',
        detailHref: '/cn/projects/osko/',
        actions: [
          { kind: 'web', label: 'Osko 官网', href: 'https://osko-app.vercel.app/', external: true },
          { kind: 'github', label: 'Osko GitHub 仓库', href: 'https://github.com/shanezchang/osko', external: true },
        ],
      },
      {
        id: 'unshill',
        tab: 'Unshill',
        tabLogo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        title: 'Unshill',
        logo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        badge: 'v5.7 · 在线演示',
        teaser: '零 LLM 跨帖溯源防线，0.95 ms 逆转无外链 RAG 过滤反噬（野生劫持 −82.2%，纯净 Top-1 86.7%）。',
        image: {
          light: '/assets/work/unshill-dashboard.png',
          dark: '/assets/work/unshill-dashboard-dark.png',
          width: 1264,
          height: 715,
          alt: 'Unshill v5.7 交互式溯源工作台截图（随明暗主题切换）',
        },
        detailLabel: '详情',
        detailHref: '/cn/projects/unshill/',
        liveEmbed: { url: 'https://unshill-web.pages.dev/', host: 'unshill-web.pages.dev' },
        actions: [
          { kind: 'web', label: 'Unshill 在线演示', href: 'https://unshill-web.pages.dev', external: true },
          { kind: 'github', label: 'Unshill GitHub 仓库', href: 'https://github.com/shanezchang/unshill', external: true },
        ],
      },
      {
        id: 'lessie',
        tab: 'Lessie AI',
        tabLogo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
        title: 'Lessie AI',
        logo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
        badge: '找人引擎 · Agent',
        teaser: '超线性科技 AI 找人搜索引擎，提供多 Agent 核心与 CLI / MCP / Skill 入口。',
        image: {
          light: '/assets/work/lessie-cover.png',
          width: 1424,
          height: 860,
          alt: 'Lessie AI 找人搜索引擎界面截图',
        },
        detailLabel: '详情',
        detailHref: '/cn/projects/lessie/',
        liveEmbed: { url: 'https://lessie.ai/', host: 'lessie.ai' },
        actions: [
          { kind: 'web', label: 'Lessie AI 官网', href: 'https://lessie.ai/', external: true },
          { kind: 'github', label: 'lessie-skill GitHub', href: 'https://github.com/LessieAI/lessie-skill', external: true },
        ],
      },
      {
        id: 'hicreator',
        tab: 'hiCreator',
        tabLogo: { src: '/assets/brands/hicreator.svg', mode: 'bleed' },
        title: 'hiCreator',
        logo: { src: '/assets/brands/hicreator.svg', mode: 'bleed' },
        badge: 'MCP · OAuth 2.1',
        teaser: '全球达人营销 AI 平台，配套远端 MCP 与 Agent Skill。',
        image: {
          light: '/assets/work/hicreator-cover-zh.png',
          width: 1424,
          height: 824,
          alt: 'hiCreator 全球达人营销平台界面实拍，展示多平台达人发现与数据洞察',
        },
        detailLabel: '详情',
        detailHref: '/cn/projects/hicreator/',
        liveEmbed: { url: 'https://hicreator.ai/zh', host: 'hicreator.ai' },
        actions: [
          { kind: 'web', label: 'hiCreator 官网', href: 'https://hicreator.ai/', external: true },
          { kind: 'github', label: 'hicreator-agent GitHub', href: 'https://github.com/Archivev/hicreator-agent', external: true },
        ],
      },
    ] as ShowcaseSlide[],
    credentialsLabel: '经历与背景',
    credentials: [
      {
        id: 'superlinear',
        title: '超线性科技',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' },
        subtitle: 'Lessie AI & hiCreator · 2025 – 至今',
        href: '#work',
      },
      {
        id: 'emnlp',
        wideLogo: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        subtitle: 'Industry Track · PeopleSearchBench',
        href: '#research',
      },
      {
        id: 'tencent',
        title: '腾讯',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' },
        subtitle: '前 CSIG 后端与数据研发',
        href: '#experience',
      },
      {
        id: 'github',
        title: 'GitHub',
        logo: { src: '/assets/github.svg', mode: 'mono' },
        subtitle: '@shanezchang · Rust / Python / TS',
        href: 'https://github.com/shanezchang',
        external: true,
      },
    ] as CredentialItem[],
    publications: [
      {
        id: 'people-search-bench',
        title: 'PeopleSearchBench',
        fullTitle: 'Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification',
        venue: 'EMNLP 2026 · Industry Track',
        role: '合著者',
        summary:
          '覆盖招聘、B2B 拓客、专家检索与达人发现 4 个场景的 119 条多语种查询，将查询拆为原子条件并对照实时网页逐条核验。',
        emblem: { src: '/assets/brands/emnlp-2026.png', alt: 'EMNLP 2026 Budapest', width: 840, height: 146 },
        detailHref: '/cn/projects/people-search-bench/',
        detailLabel: '详情',
        links: [
          { kind: 'acl', label: 'ACL Anthology', href: 'https://aclanthology.org/2026.emnlp-industry.66/', external: true },
          { kind: 'arxiv', label: 'arXiv', href: 'https://arxiv.org/abs/2603.27476', external: true },
          { kind: 'github', label: 'GitHub', href: 'https://github.com/LessieAI/people-search-bench', external: true },
        ],
      },
      {
        id: 'unshill',
        title: 'Unshill',
        fullTitle: 'Defending Search-Augmented LLMs Against Link-less Astroturfing via Cross-Thread Behavioral Provenance',
        venue: '预印本 v5.7 · 2026',
        role: '独立作者',
        summary:
          '横跨 Reddit 与 Hacker News（3,504 次主 RAG 实测、146k HN 数据、3 人盲审 κ = 0.875），揭示无外链软广导致常规过滤反噬（+10.4 pts，p = 0.0114），零 LLM 跨帖溯源在 0.95 ms 下削减野生劫持 82.2% 并守住 86.7% 纯净 Top-1。',
        logo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
        detailHref: '/cn/projects/unshill/',
        detailLabel: '详情',
        links: [
          { kind: 'web', label: '在线演示', href: 'https://unshill-web.pages.dev', external: true },
          { kind: 'paper', label: '预印本 v5.7 PDF', href: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf', external: true },
          { kind: 'github', label: 'GitHub', href: 'https://github.com/shanezchang/unshill', external: true },
        ],
      },
    ] as PublicationItem[],
    sections: {
      workTitle: '作品与项目',
      workMore: '全部 11 个项目',
      workGroupCompany: '公司主业 · 超线性科技',
      workGroupOss: '个人开源',
      moreToolsLabel: '更多小工具与实验',
      researchTitle: '研究与论文',
      experienceTitle: '工作经历',
      resumeOnePage: '一页简历',
      resumeFull: '完整简历',
      detailsLabel: '详情',
    },
    experienceHighlights: [
      [
        'Lessie AI：主导从流程编排演进至 LangChain / LangGraph 多 Agent 架构，KOL 找人工具调用通过率从 26% 提升至 63%。',
        'hiCreator 与 Lessie 开发者入口：建设 hiCreator 对外 Streamable HTTP MCP（OAuth 2.1 与 API Key）及 hicreator-agent，并交付 @lessie/cli、@lessie/mcp-server 与 lessie-skill。',
        'PeopleSearchBench（EMNLP 2026 Industry Track）：从 0 主导开源外部核验评测基准，并接入日常回归量化效果迭代。',
      ],
      [
        '主导从开源 Odoo 迁移至自建分布式事务 WMS，支撑日均 3 万+ 仓储作业；Floyd-Warshall 拣货路径引擎覆盖 5,000+ 库位，平均路径缩短 37%。',
        '对接德国仓仓储机器人跨系统调度，通过德勤 IPO 审计与 GDPR（RBAC + ABAC 与全链路审计日志），慢 SQL 治理将关键响应从 3.2s 降至 0.8s。',
      ],
      [
        '搭建 Kafka + K8s 日均 1 亿+ 条全网广告采集与 50+ 并发移动端抓包体系，交付带水印与时间戳的司法取证服务对接政府监管平台。',
        '基于 1 亿+ 企业主体构建 Trie 实时匹配，将有效广告主体识别率从 30% 提至 95%，并用 Go 开发腾讯云品牌保护平台后端。',
      ],
    ],
    footer: {
      note: 'Astro · 自托管 Maple Mono · 零统计脚本',
      chineseHome: 'EN',
      englishResume: '简历',
      llms: 'llms.txt',
    },
    pages: {
      projectsTitle: '作品',
      projectsLead: '代表开源工具、平台与评测基准；其余轻量小工具收纳在下方折叠区。',
      filters: [
        { key: 'all', label: '全部' },
        { key: 'ai', label: 'AI 与评测' },
        { key: 'tools', label: '工具' },
        { key: 'systems', label: '系统' },
      ],
      nowPageTitle: '近况',
      nowPageLead: '深圳。按月记录最近在忙的事。',
      aboutTitle: '关于',
      aboutLead: '数学本科出身，在深圳做过后端、大数据，现在写 AI Agent。',
      backHome: '首页',
      backProjects: '作品',
      whyHeading: '背景',
      highlightsHeading: '工程细节',
      caveatHeading: '说明',
      galleryHeading: '更多截图与图表',
      allTags: '全部',
    },
    nowSections: [
      {
        heading: '工作',
        items: [
          '在超线性科技继续做 Lessie AI 与 hiCreator（hicreator.ai）的多 Agent 架构、评测体系和对外 MCP / Skill 入口。',
        ],
      },
      {
        heading: '研究与工具',
        items: [
          '封板发布 Unshill v5.7 预印本（四家族 3,504 次主 RAG 实测、146k 公开 Hacker News 数据、3 人盲审校准 κ = 0.875、0.95 ms 流式热 KV 门控将野生劫持压低 82.2% 且守住 86.7% 纯净 Top-1），同步更新 Cloudflare 在线工作台与远程 MCP（unshill-web.pages.dev）。',
          '发布 Duologue（译声）v1.2.0 双端正式版，拆出极速/高精双引擎与纯文本字幕模式。',
          '继续维护 Osko（v1.8.1）及日常用到的轻量小工具。',
        ],
      },
      {
        heading: '业余',
        items: [
          '用一份单主线 Markdown + Git 仓库给几款本地 AI 编程助手共用长期记忆，每周一自动跑一次体检脚本。',
          '练日常英语口语，闲下来顺手写点科幻小说。',
        ],
      },
    ],
    aboutBio: [
      '我是张帅（Shane Chang），25 岁，在深圳工作。2022 年毕业于深圳大学数学与应用数学专业。',
      '工作四年，在生产环境里写过 Python、Java、Go 和 Rust：在腾讯 CSIG 做过亿级广告合规采集与风控，在扬腾三人小队三个月自建 WMS 替换 Odoo 并通过德勤 IPO 审计，现在在超线性科技参与 Lessie AI 与 hiCreator 的多 Agent 系统、MCP 工具链和开源评测基准研发。',
      '业余习惯顺手为自己遇到的小麻烦造工具——排查电脑卡顿与功耗写了 Osko，不想拉机器人进双语会议写了译声，研究无外链 RAG 软广劫持写了 Unshill。',
    ],
    timeline: [
      {
        date: '2025.05 – 至今',
        title: 'AI Agent 研发工程师 · 超线性科技',
        logo: { src: '/assets/superlinear-logo.svg', mode: 'mono' } as BrandMarkSpec,
        body: '负责 Lessie AI 与 hiCreator 的多 Agent 架构、工具调用优化（KOL 找人评测 26% → 63%）、评测体系与 CLI / MCP / Skill 入口。PeopleSearchBench 合著者（EMNLP 2026 Industry Track）。',
      },
      {
        date: '2023.08 – 2025.05',
        title: '后端工程师 · 扬腾数智科技',
        logo: { src: '/assets/yangteng-logo.svg', mode: 'paper' } as BrandMarkSpec,
        body: '3 人团队 3 个月自建 WMS 替换 Odoo（日操作 30,000+ 次）。Floyd-Warshall 拣货路径优化（5,000+ 库位，路径缩短 37%），慢 SQL 降 80%（3.2s → 0.8s），接入德国仓机器人，通过德勤 IPO 审计与 GDPR。',
      },
      {
        date: '2022.07 – 2023.07',
        title: '后端 / 数据工程师 · 腾讯（CSIG）',
        logo: { src: '/assets/tencent-logo.avif', mode: 'paper' } as BrandMarkSpec,
        body: 'Kafka + K8s 亿级广告采集底座，分片 Redis Bloom Filter（误判率 < 0.1%），Trie 树匹配 1 亿+ 企业名（涉诈线索 50 → 2,000 条/天，有效广告主识别率 30% → 95%），以及腾讯云品牌保护 Go 后端。',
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
      ['AI 与 Agent', 'LangGraph、LangChain、MCP、CLI / Skill、评测框架'],
      ['数据与基础设施', 'PostgreSQL + pgvector、SQLite WAL、Redis、Kafka、Docker、Kubernetes'],
      ['前端与客户端', 'Astro、React、Next.js、Tauri v2、SwiftUI、Tailwind CSS、Maple Mono'],
    ],
  },
} as const;
