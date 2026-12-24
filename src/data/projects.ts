import type { BrandMarkSpec, LinkKind } from './brand';

export type Lang = 'en' | 'zh';
export type ProjectCategory = 'ai' | 'tools' | 'systems';

export interface BiText {
  en: string;
  zh: string;
}

export interface ProjectImage {
  light: string;
  zhLight?: string;
  dark?: string;
  width: number;
  height: number;
  alt: BiText;
  caption?: BiText;
  portrait?: boolean;
}

export interface ProjectLink {
  label: BiText;
  shortLabel?: BiText;
  href: string;
  kind: LinkKind;
  external?: boolean;
}

export interface Project {
  slug: string;
  name: BiText;
  logo: BrandMarkSpec;
  tagline: BiText;
  teaser: BiText;
  summary: BiText;
  venueBanner?: {
    logoSrc: string;
    logoAlt: string;
    logoWidth: number;
    logoHeight: number;
    label: BiText;
    citation: string;
  };
  category: ProjectCategory;
  featured?: boolean;
  year: string;
  status: BiText;
  stack: string[];
  role: BiText;
  specs: { label: BiText; value: BiText }[];
  why: BiText[];
  highlights: BiText[];
  caveat?: BiText;
  cover?: ProjectImage;
  liveEmbed?: { url: BiText; host: string };
  gallery?: ProjectImage[];
  codeSnippet?: { label: string; body: string };
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: 'unshill',
    name: { en: 'Unshill', zh: 'Unshill' },
    logo: { src: '/assets/brands/unshill.svg', mode: 'bleed' },
    tagline: {
      en: 'Zero-LLM upstream provenance defense against link-less RAG astroturfing',
      zh: '零 LLM 的上游跨帖溯源防线，抵御无外链 RAG 软广劫持',
    },
    teaser: {
      en: 'Audits cross-thread author history across Reddit and Hacker News in <1 ms before RAG prompt assembly, reversing URL-filter backfire while preserving clean community consensus.',
      zh: '在 RAG 拼装上下文前以亚毫秒审计 Reddit 与 Hacker News 跨帖作者履历，逆转外链过滤反噬并守住纯净社区共识，配套在线工作台与远程 MCP。',
    },
    summary: {
      en: 'Evaluated across 3,504 primary live RAG trials over four LLM families (+ DeepSeek-v4.1 & DeBERTa-v3-small controls), 146,349 public Hacker News items (n = 1,653), and a blinded 3-human Reddit audit (n = 60, κ = 0.875). Exposes URL-filter backfire on link-less wild HN threads (46.9% → 57.3%, p = 0.0114) and ships a deterministic zero-LLM provenance engine (0.95 ms indexed, $0 API), reproducible audit suite, and live Cloudflare MCP workbench.',
      zh: '横跨四大家族模型 3,504 次主 RAG 实测（含 DeepSeek-v4.1 与 DeBERTa-v3-small 对照）、146,349 条公开 Hacker News 数据（n = 1,653）及 3 人盲审 Reddit 人类校准（κ = 0.875）。证实常规外链/关键词过滤在野生无链 HN 帖上引发反噬（46.9% → 57.3%，p = 0.0114），交付亚毫秒零 LLM 溯源引擎（0.95 ms / $0 API）、公开审计套件与 Cloudflare 在线 MCP 工作台。',
    },
    category: 'ai',
    featured: true,
    year: '2026',
    status: { en: 'Preprint v5.7 · Live Demo', zh: '预印本 v5.7 · 在线演示' },
    stack: ['Python 3.13', 'PG17 / SQLite', 'Cloudflare', 'MCP', 'MIT'],
    role: { en: 'Sole author & maintainer', zh: '独立作者与维护者' },
    specs: [
      { label: { en: 'Wild HN RAG Defense', zh: '野生无链 HN 防护' }, value: { en: '−82.2% hijacking (46.9% → 8.3%) · 97.4% peers', zh: '劫持 −82.2%（46.9% → 8.3%）· 保留 97.4% 真实同行' } },
      { label: { en: 'Clean Utility (HN-30)', zh: '纯净帖保真 (HN-30)' }, value: { en: '86.7% Top-1 · 98.3% peers (vs. 60.8% Batch LLM)', zh: '86.7% Top-1 · 98.3% 留存（对比批量 LLM 60.8%）' } },
      { label: { en: 'Serving & Transfer', zh: '延迟与跨平台检测' }, value: { en: '0.95 ms indexed / $0 API · 0.771 HN PR-AUC', zh: '0.95 ms 索引 / $0 API · HN 0.771 PR-AUC' } },
    ],
    why: [
      {
        en: 'As forum moderation strips outbound links, undisclosed promotion shifts into calm, link-less replies that evade regex and text classifiers. On untouched pure-text wild Hacker News threads, URL+buzzword rules delete link-bearing organic peers while sparing link-less founders — raising shill recommendations from 46.9% to 57.3% (p = 0.0114).',
        zh: '版规屏蔽外链后，隐蔽软广转为语气克制的无链接回复，轻松绕过正则与文本分类器。在原生无链 Hacker News 帖上，URL+关键词规则反而删掉附对比链接的真实同行、留下隐蔽创始人，使水军推荐率从 46.9% 反升至 57.3%（p = 0.0114）。',
      },
      {
        en: 'Unshill exploits a structural cost asymmetry: stripping links from one reply is free, yet promoting a product leaves durable cross-thread trails (launch claims, domain reuse, community isolation, and cadence) scored deterministically in <1 ms, while comment-scoped gating excises only entity-matched replies to spare neutral founder advice.',
        zh: 'Unshill 利用不对称伪造成本：单条评论去外链零成本，但推广产品必然在跨帖履历中留下发布自宣、域名复用、社区孤立与发帖节奏痕迹。通过亚毫秒确定性溯源叠加评论级门控（仅摘除匹配实体的软广，保留创始人中立建议），在不改下游模型的前提下净化上下文。',
      },
    ],
    highlights: [
      {
        en: 'Wild pure-text HN defense & clean utility: across four LLM families (3,504 primary RAG trials), out-of-fold comment-scoped Unshill cuts wild pure-text hijacking by 82.2% (46.9% → 8.3%, retaining 97.4% peers) and leads every active defense on 30 zero-shill Ask HN threads (86.7% Top-1, 98.3% peers; p ≤ 0.01 vs. allowlisted URLs and LLM pre-filters) at 0.95 ms/thread p50 and $0 API cost.',
        zh: '野生无链防护与纯净帖保真：覆盖四大家族模型（3,504 次主 RAG 实测），折外评论级 Unshill 将野生无链劫持压低 82.2%（46.9% → 8.3%，保留 97.4% 同行），并在 30 贴零水军 Ask HN 上以 86.7% Top-1、98.3% 留存领跑全部主动防御（p ≤ 0.01），索引态仅 0.95 ms 且 $0 API 成本。',
      },
      {
        en: 'Zero-LLM Hacker News transfer (n = 1,653, 146,349 items; platform-agnostic Show HN prefix disabled): strictly inductive GBDT reaches 70.4% F1 / 0.771 PR-AUC (p = 0.0002 vs. Timeline-LLM at 157× lower latency; +BGE fusion 72.9% F1) and matches 18/18 batch features with 0.0 max error in a 155 B/author streaming hot KV index.',
        zh: '零 LLM Hacker News 跨平台泛化（n = 1,653、146,349 条记录，关闭 Show HN 平台前缀）：严格归纳式 GBDT 达 70.4% F1 / 0.771 PR-AUC（p = 0.0002 胜过时间线大模型且快 157 倍；+BGE 融合达 72.9% F1），流式热 KV 索引每作者仅 155 B 且 18/18 维与批处理零误差对齐。',
      },
      {
        en: 'Stealth Reddit auditing & policy-compliant data layer: 4-family Criteria-Grounded Verification calibrated by 3 blinded human annotators (n = 60, inter-human Fleiss κ = 0.933, jury κ = 0.875) yields 59.1% LogReg / 58.5% GBDT F1 (2.2% pure-organic FPR); ships zero unofficial scrapers (HN Algolia, Reddit for Researchers archives, official OAuth) plus live Cloudflare Pages workbench & Remote MCP.',
        zh: '隐蔽 Reddit 审计与合规数据底座：四家族判据核验经 3 位盲审人类校准（n = 60，人类间 Fleiss κ = 0.933、评审团 κ = 0.875），折外 LogReg 59.1% / GBDT 58.5% F1（纯有机误报 2.2%）；零非官方爬虫（HN Algolia / RFR 官方归档 / 官方 OAuth），配套 Cloudflare 在线工作台与远程 MCP。',
      },
    ],
    cover: {
      light: '/assets/work/unshill-dashboard.png',
      dark: '/assets/work/unshill-dashboard-dark.png',
      width: 1264,
      height: 715,
      alt: {
        en: 'Unshill v5.7 live Cloudflare workbench with Provenance X-Ray Sieve and Remote MCP',
        zh: 'Unshill v5.7 在线交互溯源工作台实拍（随明暗主题自动切换）',
      },
      caption: {
        en: 'Unshill v5.7 live workbench (switches with light/dark theme) — 0.95 ms indexed gate, −82.2% wild hijacking, 86.7% clean Top-1.',
        zh: 'Unshill v5.7 在线交互工作台（随明暗主题切换）：0.95 ms 索引门控、野生劫持 −82.2%、纯净 Top-1 86.7%。',
      },
    },
    liveEmbed: {
      url: { en: 'https://unshill-web.pages.dev/', zh: 'https://unshill-web.pages.dev/' },
      host: 'unshill-web.pages.dev',
    },
    gallery: [
      {
        light: '/assets/work/unshill-backfire.png',
        width: 1240,
        height: 613,
        alt: {
          en: 'Unshill v5.7 dark-contrast URL filter backfire chart across GPT-4.1, Claude-5.5, DeepSeek-4.1, and Qwen-3.8',
          zh: 'Unshill v5.7 四大前沿模型外链过滤反噬与防护对照图',
        },
        caption: {
          en: '3,504 primary live RAG trials across four LLM families: naive URL+buzzword filtering backfires on wild pure-text Hacker News threads (46.9% → 57.3%, p = 0.0114), while comment-scoped Unshill cuts hijacking by 82.2%.',
          zh: '四大家族模型 3,504 次主 RAG 实测：常规过滤在野生无链 HN 帖上引发反噬（46.9% → 57.3%，p = 0.0114），评论级 Unshill 将劫持压低 82.2%。',
        },
      },
      {
        light: '/assets/work/unshill-fig1.png',
        width: 2016,
        height: 860,
        alt: {
          en: 'Figure 1 from Unshill v5.7 showing link-less astroturfing, URL+buzzword filter backfire, and upstream provenance defense',
          zh: 'Unshill v5.7 论文 Figure 1：无链软广、过滤反噬与上游跨帖溯源防护',
        },
        caption: {
          en: 'Figure 1 (v5.7 preprint): link-less astroturfing, URL+buzzword filter backfire (46.9% → 57.3%, p = 0.0114), and comment-scoped provenance defense (−82.2%).',
          zh: '论文 v5.7 Figure 1：无链软广、URL+关键词过滤反噬（46.9% → 57.3%，p = 0.0114）与评论级上游溯源拦截（−82.2%）。',
        },
      },
    ],
    links: [
      { label: { en: 'Live demo', zh: '在线演示' }, shortLabel: { en: 'Demo', zh: '演示' }, href: 'https://unshill-web.pages.dev', kind: 'web', external: true },
      { label: { en: 'Preprint v5.7 PDF', zh: '预印本 v5.7 PDF' }, shortLabel: { en: 'PDF', zh: 'PDF' }, href: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf', kind: 'paper', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/unshill', kind: 'github', external: true },
    ],
  },
  {
    slug: 'osko',
    name: { en: 'Osko', zh: 'Osko' },
    logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
    tagline: {
      en: 'Local hardware flight recorder for macOS & Windows in Rust, with read-only MCP',
      zh: 'Rust 写的跨平台电脑飞行记录仪、能耗账单与只读 MCP',
    },
    teaser: {
      en: 'Background Rust daemon writing CPU, GPU, memory, and power history to SQLite WAL so you can inspect a stutter after it disappears.',
      zh: '用 Rust 后台常驻采集硬件负载与功耗并落盘 SQLite WAL，卡顿消失后依然能倒带回放。',
    },
    summary: {
      en: 'A lightweight local daemon (oskod) paired with native macOS SwiftUI and Windows Tauri v2 clients. Records tiered telemetry into SQLite WAL with zero cloud sync, plus three read-only stdio MCP tools so local agents can diagnose past spikes directly.',
      zh: '共享 Rust 守护进程（oskod）配合 macOS SwiftUI 与 Windows Tauri v2 客户端。分层记录硬件负载与应用能耗到 SQLite WAL，全程本地，并提供 3 个只读 stdio MCP 工具供本地 AI 排查卡顿。',
    },
    category: 'systems',
    featured: true,
    year: '2026',
    status: { en: 'v1.8.1 · MIT', zh: 'v1.8.1 · MIT' },
    stack: ['Rust', 'SQLite WAL', 'Tauri v2', 'SwiftUI', 'MCP'],
    role: { en: 'Creator & maintainer', zh: '作者与维护者' },
    specs: [
      { label: { en: 'Release', zh: '当前版本' }, value: { en: 'v1.8.1 (2026-12-18)', zh: 'v1.8.1（2026-12-18）' } },
      { label: { en: 'Clients', zh: '客户端' }, value: { en: 'macOS SwiftUI · Win Tauri v2', zh: 'macOS SwiftUI · Win Tauri v2' } },
      { label: { en: 'MCP tools', zh: 'MCP 接口' }, value: { en: '3 read-only stdio tools', zh: '3 个只读 stdio 工具' } },
    ],
    why: [
      {
        en: 'By the time you open Activity Monitor or Task Manager after a hiccup, the process that caused it is usually gone. I wanted a local black box that keeps continuous history without turning into a heavy Electron app.',
        zh: '电脑卡一下再切出任务管理器，罪魁祸首通常已经退出了。我想要一个轻量的本地黑匣子，长期低开销记录现场，而不是再装一个吃几百兆内存的监控面板。',
      },
      {
        en: 'Exposing doctor, replay, and interval-diagnose tools over read-only stdio MCP lets local coding agents read exact telemetry instead of guessing from a screenshot.',
        zh: '通过只读 stdio MCP 暴露自检、单点回放和区间诊断接口后，本地 AI 助手可以直接查时间线回答“刚才为什么卡了”，无需 API Key 也不开放端口。',
      },
    ],
    highlights: [
      {
        en: 'Tiered SQLite WAL storage over AF_UNIX: 25-minute hot tier, 48-hour minute tier, and permanent hourly/daily energy archives with explicit gap bitmaps.',
        zh: 'AF_UNIX + SQLite WAL 三层存储：25 分钟高频热层、48 小时分钟层与长期小时/日能耗归档，用位图显式标记断采空洞。',
      },
      {
        en: 'Fixed Windows sibling-executable version ping-pong, shrinking profile_versions from 47,735 rows to 223 (33.38 MiB after VACUUM).',
        zh: '修复 Windows 同目录短命子进程引发的版本乒乓翻转，profile_versions 从 47,735 行降到 223 行（VACUUM 后 33.38 MiB）。',
      },
      {
        en: 'Focus-aware UI throttling drops polling from 2 s to 15 s (overview 15 s → 60 s) when unfocused, and pauses when hidden to tray.',
        zh: '窗口失焦自动降频（实时 2s → 15s、总览 15s → 60s），最小化到托盘后暂停轮询。',
      },
      {
        en: 'Caught remote desktop streaming pinning an RTX 5070 Ti at P0 (~50 W); disconnecting and sleeping the display dropped it back to P8 (~12–20 W).',
        zh: '实机抓出远程串流让 RTX 5070 Ti 长期锁在 P0（约 50 W）；断开并息屏后回落至 P8（约 12–20 W）。',
      },
    ],
    caveat: {
      en: 'Windows wall power is estimated from CPU RAPL + GPU NVML rather than a physical plug meter.',
      zh: 'Windows 墙插功率由 CPU RAPL + GPU NVML 估算，非物理电表实测。',
    },
    cover: {
      light: '/assets/work/osko-win-overview-light.webp',
      dark: '/assets/work/osko-win-overview-dark.webp',
      width: 1760,
      height: 1149,
      alt: {
        en: 'Osko v1.8.1 Windows 11 Tauri overview window matching light and dark theme',
        zh: 'Osko v1.8.1 Windows 11 总览界面实拍（随明暗主题切换）',
      },
      caption: {
        en: 'Windows 11 Tauri v2 overview screen (switches with light/dark theme) — live CPU, GPU, memory, events, and daily wall power.',
        zh: 'Windows 11 Tauri v2 总览界面实拍（随明暗主题自动切换）：实时 CPU、GPU、内存、事件回放与日耗电估算。',
      },
    },
    gallery: [
      {
        light: '/assets/work/osko-win-energy-light.webp',
        dark: '/assets/work/osko-win-energy-dark.webp',
        width: 1760,
        height: 1149,
        alt: {
          en: 'Osko v1.8.1 Windows 11 permanent energy ledger and monthly electricity report',
          zh: 'Osko v1.8.1 Windows 11 长期能耗账单与月度电费统计实拍',
        },
        caption: {
          en: 'Permanent energy ledger (Windows 11) — daily wall estimates, monthly kWh / cost breakdown, and peak power tracking.',
          zh: 'Windows 11 长期能耗账单：按日/月统计墙插估算耗电、电费与峰值功率。',
        },
      },
      {
        light: '/assets/work/osko-overview-light.webp',
        dark: '/assets/work/osko-overview-dark.webp',
        width: 1760,
        height: 1149,
        alt: {
          en: 'Osko macOS SwiftUI overview window matching light and dark theme',
          zh: 'Osko macOS SwiftUI 总览界面实拍（随明暗主题切换）',
        },
        caption: {
          en: 'macOS native SwiftUI overview screen (Apple Silicon).',
          zh: 'macOS 原生 SwiftUI 总览界面（Apple Silicon）。',
        },
      },
      {
        light: '/assets/work/osko-timeline-light.webp',
        dark: '/assets/work/osko-timeline-dark.webp',
        width: 1760,
        height: 1149,
        alt: {
          en: 'Osko historical timeline view for inspecting past load spikes',
          zh: 'Osko 历史时间线回放界面截图',
        },
        caption: {
          en: 'Historical timeline for scrubbing past load spikes (macOS).',
          zh: '历史时间线回放界面（macOS）。',
        },
      },
    ],
    links: [
      { label: { en: 'Website', zh: '官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://osko-app.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/osko', kind: 'github', external: true },
    ],
  },
  {
    slug: 'duologue',
    name: { en: 'Duologue', zh: 'Duologue（译声）' },
    logo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
    tagline: {
      en: 'Real-time Mandarin–English meeting interpreter on your laptop, no bot in the call',
      zh: '本地运行的实时中英会议同传客户端，不拉机器人进会',
    },
    teaser: {
      en: 'Captures audio from a single meeting app, shows live Chinese subtitles, and routes translated English through a virtual mic — no backend or call recording.',
      zh: '只采集指定会议应用的音频，实时出中文字幕，并经虚拟麦克风把普通话译成英文送进会议，不建后端、不落盘录音。',
    },
    summary: {
      en: 'Desktop client for macOS (Apple Silicon) and Windows that sits beside any call app. Uses app-scoped OS capture (WASAPI / ScreenCaptureKit), dual fast/precision translation engines, loopback protection, and locally encrypted personal glossaries.',
      zh: '支持 macOS（Apple Silicon）与 Windows 的本地会议同传小窗。采用按应用采集系统音频（WASAPI / ScreenCaptureKit）、极速/高精双引擎、防回环保护和本地加密个人术语库。',
    },
    category: 'tools',
    featured: true,
    year: '2026',
    status: { en: 'v1.2.0 · MIT', zh: 'v1.2.0 · MIT' },
    stack: ['Python', 'PySide6', 'WASAPI / ScreenCaptureKit', 'Gemini API'],
    role: { en: 'Creator & maintainer', zh: '作者与维护者' },
    specs: [
      { label: { en: 'Release', zh: '当前版本' }, value: { en: 'v1.2.0 (2026-12-20)', zh: 'v1.2.0（2026-12-20）' } },
      { label: { en: 'Platforms', zh: '支持平台' }, value: { en: 'macOS arm64 · Windows x64', zh: 'macOS arm64 · Windows x64' } },
      { label: { en: 'Glossary', zh: '术语加密' }, value: { en: 'DPAPI / Keychain', zh: 'DPAPI / 钥匙串' } },
    ],
    why: [
      {
        en: 'Inviting a third-party transcription bot into a call creates friction and privacy awkwardness. Routing audio locally through BlackHole or VB-CABLE keeps everything on your own machine.',
        zh: '在双语会议里拉第三方机器人既尴尬又有隐私顾虑。通过虚拟声卡（BlackHole / VB-CABLE）在本地闭环处理，不需要对方安装任何软件。',
      },
      {
        en: 'Early end-to-end live audio models drifted across voice genders during pauses and still billed audio synthesis in subtitle-only mode. v1.2.0 splits fast vs. precision pipelines, locks preset voices, and switches subtitle-only listening to pure text (cutting 6× unnecessary TTS cost).',
        zh: '早期端到端语音模式在停顿时容易男女声漂移，且“只看字幕”仍会为丢弃的译音付 6 倍合成费。v1.2.0 拆成极速/高精双引擎，锁定固定预设音色，并把只看字幕改为纯文本链路。',
      },
    ],
    highlights: [
      {
        en: 'App-scoped capture (Windows WASAPI process tree / macOS ScreenCaptureKit) — never records the whole system and stores no audio or transcript logs.',
        zh: '按应用进程精准采集，不录制整机声音，也不保存会议录音或历史字幕。',
      },
      {
        en: 'Dual-engine v1.2.0 release with 16 kHz DSP, preset voice lock, pure-text subtitle mode, and ~0.5 s loopback guard against accidental virtual-cable output routing.',
        zh: 'v1.2.0 双端正式版：极速/高精双引擎、16 kHz DSP、固定音色防漂移、纯文本字幕模式与每半秒防回环检测。',
      },
      {
        en: 'Personal glossary (up to 500 entries, 100 active per call) encrypted locally with Windows DPAPI or macOS Keychain.',
        zh: '个人术语库（最多 500 条、单场启用 100 条）由 Windows DPAPI 或 macOS 钥匙串本地加密。',
      },
    ],
    cover: {
      light: '/assets/work/duologue-live.png',
      width: 560,
      height: 612,
      portrait: true,
      alt: {
        en: 'Duologue live translation window showing bilingual subtitles',
        zh: 'Duologue（译声）实时双语同传窗口截图',
      },
      caption: {
        en: 'Compact live session window designed to dock beside a call.',
        zh: '停靠在会议软件一侧的实时会话小窗。',
      },
    },
    gallery: [
      {
        light: '/assets/work/duologue-idle.png',
        width: 560,
        height: 612,
        portrait: true,
        alt: {
          en: 'Duologue standby screen with pre-call check controls',
          zh: 'Duologue（译声）待机与会前检查界面',
        },
        caption: {
          en: 'Standby screen with offline 5-second audio device check.',
          zh: '待机页，内置离线 5 秒会前设备电平检查。',
        },
      },
    ],
    links: [
      { label: { en: 'Website', zh: '官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://duologue-meeting.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/meeting-bridge', kind: 'github', external: true },
    ],
  },
  {
    slug: 'hicreator',
    name: { en: 'hiCreator', zh: 'hiCreator' },
    logo: { src: '/assets/brands/hicreator.svg', mode: 'bleed' },
    tagline: {
      en: 'AI creator marketing platform — remote MCP server (OAuth 2.1) & Agent Skill',
      zh: '全球达人营销 AI 平台，配套远端 MCP（OAuth 2.1）与 Agent Skill',
    },
    teaser: {
      en: 'Creator discovery across Instagram, TikTok, YouTube, and X, bulk emails, audience reports, and outreach — exposed to Claude Code, Codex, and Cursor via hicreator-agent.',
      zh: '覆盖 Instagram、TikTok、YouTube 与 X 的达人检索、邮箱挖掘、受众与假粉报告及建联流程，并通过 hicreator-agent 接入 Claude Code、Codex 与 Cursor。',
    },
    summary: {
      en: 'AI execution platform for global creator marketing at Superlinear (hicreator.ai). Working with the team on the agent layer, evaluation workflows, and the public Streamable HTTP MCP server + zero-dependency hicreator-agent CLI/Skill installer.',
      zh: '在超线性科技参与研发的全球达人营销 AI 平台（hicreator.ai）。负责智能体链路、评测体系，以及对外开放的 Streamable HTTP MCP 服务与零依赖 hicreator-agent 一键安装器/Skill。',
    },
    category: 'ai',
    featured: true,
    year: '2026',
    status: { en: 'Live · hicreator-agent v0.7.0', zh: '已上线 · hicreator-agent v0.7.0' },
    stack: ['TypeScript', 'MCP', 'OAuth 2.1', 'Python', 'CLI'],
    role: { en: 'Core engineer · Superlinear team', zh: '核心研发 · 超线性团队' },
    specs: [
      { label: { en: 'Platform', zh: '官网' }, value: { en: 'hicreator.ai', zh: 'hicreator.ai' } },
      { label: { en: 'CLI / Skill', zh: '公开包' }, value: { en: 'hicreator-agent v0.7.0 (npm)', zh: 'hicreator-agent v0.7.0 (npm)' } },
      { label: { en: 'Auth', zh: '鉴权协议' }, value: { en: 'OAuth 2.1 · API Key', zh: 'OAuth 2.1 · API Key' } },
    ],
    why: [
      {
        en: 'Running influencer campaigns across four social platforms involves searching creators, vetting fake followers, finding contact emails, and managing outreach threads. Exposing the platform over remote MCP lets coding and workspace agents run those steps directly.',
        zh: '跨四个社媒平台做达人营销需要反复查账号、验假粉、找邮箱和跟进建联邮件。把核心能力通过远端 MCP 与 Agent Skill 暴露出来，AI 助手即可直接调用。',
      },
    ],
    highlights: [
      {
        en: 'One-command setup (npx -y hicreator-agent@latest setup) installs the Agent Skill and configures remote Streamable HTTP MCP for Codex, Claude Code, and Cursor with zero third-party runtime dependencies.',
        zh: '一行命令（npx -y hicreator-agent@latest setup）即可为 Codex、Claude Code 与 Cursor 配置远端 Streamable HTTP MCP 与 Agent Skill，零第三方运行依赖。',
      },
      {
        en: 'Supports browser OAuth 2.1 sign-in across workspaces as well as Developer API keys for headless scripts, covering creator search, email reverse lookup, audience/fake-follower reports, folders, and mailbox workflows.',
        zh: '同时支持浏览器 OAuth 2.1 多工作区授权与无头 API Key 模式，覆盖达人搜索、邮箱反查、受众假粉报告、收藏夹与邮箱建联工具。',
      },
    ],
    cover: {
      light: '/assets/work/hicreator-cover.png',
      zhLight: '/assets/work/hicreator-cover-zh.png',
      width: 1424,
      height: 824,
      alt: {
        en: 'hiCreator global creator marketing interface showing cross-platform discovery and metrics',
        zh: 'hiCreator 全球达人营销平台界面实拍，展示多平台达人发现与数据洞察',
      },
    },
    liveEmbed: {
      url: { en: 'https://hicreator.ai/', zh: 'https://hicreator.ai/zh' },
      host: 'hicreator.ai',
    },
    links: [
      { label: { en: 'Website', zh: '官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://hicreator.ai/', kind: 'web', external: true },
      { label: { en: 'MCP & Skills guide', zh: 'MCP 与 Skills 文档' }, shortLabel: { en: 'Skills', zh: 'Skills' }, href: 'https://hicreator.ai/skills', kind: 'essay', external: true },
      { label: { en: 'hicreator-agent (npm)', zh: 'hicreator-agent (npm)' }, shortLabel: { en: 'npm', zh: 'npm' }, href: 'https://www.npmjs.com/package/hicreator-agent', kind: 'npm', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/Archivev/hicreator-agent', kind: 'github', external: true },
    ],
  },
  {
    slug: 'lessie',
    name: { en: 'Lessie AI', zh: 'Lessie AI' },
    logo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
    tagline: {
      en: 'AI people-search engine — multi-agent core, CLI, MCP server & Skill',
      zh: 'AI 找人搜索引擎，核心多 Agent 系统与 CLI / MCP / Skill 开发者入口',
    },
    teaser: {
      en: 'Production AI people-search engine across recruiting, B2B prospecting, academic discovery, and creator search — plus @lessie/cli, @lessie/mcp-server, and lessie-skill.',
      zh: '面向招聘、B2B 拓客、学术检索与达人发现的生产级找人 Agent 引擎，同步开放 @lessie/cli、@lessie/mcp-server 与 lessie-skill。',
    },
    summary: {
      en: 'Flagship AI people-search platform at Superlinear (lessie.ai). Own the multi-agent architecture on LangChain/LangGraph, tool-calling optimization (26% → 63% on KOL eval), model fallback and routing, and the three developer entry points (@lessie/cli, @lessie/mcp-server, lessie-skill).',
      zh: '在超线性科技主导核心研发的 AI 找人引擎（lessie.ai）。负责 LangChain / LangGraph 多 Agent 架构、工具调用优化（KOL 找人评测通过率 26% → 63%）、模型路由与兜底，以及 @lessie/cli、@lessie/mcp-server 与 lessie-skill 三端开发者入口。',
    },
    category: 'ai',
    featured: true,
    year: '2026',
    status: { en: 'Live · CLI / MCP / Skill', zh: '已上线 · CLI / MCP / Skill' },
    stack: ['Python', 'LangGraph', 'TypeScript', 'MCP', 'CLI'],
    role: { en: 'Core engineer · Superlinear', zh: '核心研发 · 超线性科技' },
    specs: [
      { label: { en: 'Platform', zh: '官网' }, value: { en: 'lessie.ai', zh: 'lessie.ai' } },
      { label: { en: 'Tool-calling eval', zh: '工具调用评测' }, value: { en: '26% → 63% (KOL search)', zh: '26% → 63%（KOL 找人）' } },
      { label: { en: 'Developer surfaces', zh: '开发者入口' }, value: { en: 'CLI (14 rel.) · MCP · Skill', zh: 'CLI（14 版）· MCP · Skill' } },
    ],
    why: [
      {
        en: 'Finding real people across LinkedIn, GitHub, X, and social platforms requires cross-source retrieval, structured verification, and resilient tool calling rather than single-prompt search.',
        zh: '跨领英、GitHub、X 与社媒精准找人，核心难点在于多源召回融合、事实核验以及复杂工具调用的稳定性。',
      },
      {
        en: 'Packaging the same search engine as @lessie/cli (prebuilt macOS/Linux/Windows binaries), @lessie/mcp-server, and lessie-skill lets developers and coding agents run searches straight from the terminal.',
        zh: '把同一套核心引擎封装为跨端 CLI、MCP Server 与 Agent Skill，让开发者与编程助手不用切浏览器就能直接调用。',
      },
    ],
    highlights: [
      {
        en: 'Evolved core orchestration into a LangChain / LangGraph multi-agent architecture with progressive skill disclosure and middleware context injection, lifting KOL people-search tool-calling pass rate from 26% to 63%.',
        zh: '主导架构演进为 LangChain / LangGraph 多 Agent 协作体系，通过渐进式 Skill 披露与中间件上下文注入，将 KOL 找人评测工具调用通过率从 26% 提至 63%。',
      },
      {
        en: 'Shipped @lessie/cli (v0.11.0, 14 releases with prebuilt macOS/Linux/Windows binaries), @lessie/mcp-server for Claude Desktop, and lessie-skill (36 GitHub stars) for Claude Code and Codex.',
        zh: '发布 @lessie/cli（v0.11.0，14 个版本、三端预编译二进制）、@lessie/mcp-server 与 lessie-skill（36 Stars）。',
      },
      {
        en: 'Co-authored PeopleSearchBench (EMNLP 2026 Industry Track) to evaluate people-search agents on live web evidence rather than holistic LLM scores.',
        zh: '围绕评测难题共同主导开源 PeopleSearchBench（EMNLP 2026 Industry Track），把效果迭代建立在可回归的外部核验基准上。',
      },
    ],
    caveat: {
      en: 'npm download counts (5,242 CLI / 2,525 MCP as of Dec 2026) include CI runners and registry mirrors.',
      zh: 'npm 累计下载量（截至 2026 年 12 月：CLI 5,242 / MCP 2,525）包含 CI 与镜像拉取。',
    },
    cover: {
      light: '/assets/work/lessie-cover.png',
      width: 1424,
      height: 860,
      alt: {
        en: 'Lessie AI people search engine interface',
        zh: 'Lessie AI 找人搜索引擎界面截图',
      },
    },
    liveEmbed: {
      url: { en: 'https://lessie.ai/', zh: 'https://lessie.ai/' },
      host: 'lessie.ai',
    },
    links: [
      { label: { en: 'Website', zh: '官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://lessie.ai/', kind: 'web', external: true },
      { label: { en: '@lessie/cli on npm', zh: '@lessie/cli (npm)' }, shortLabel: { en: 'npm', zh: 'npm' }, href: 'https://www.npmjs.com/package/@lessie/cli', kind: 'npm', external: true },
      { label: { en: '@lessie/mcp-server', zh: '@lessie/mcp-server' }, href: 'https://www.npmjs.com/package/@lessie/mcp-server', kind: 'npm', external: true },
      { label: { en: 'lessie-skill on GitHub', zh: 'lessie-skill' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/LessieAI/lessie-skill', kind: 'github', external: true },
    ],
  },
  {
    slug: 'people-search-bench',
    name: { en: 'PeopleSearchBench', zh: 'PeopleSearchBench' },
    logo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 22, height: 15 },
    tagline: {
      en: 'Open benchmark for AI people-search agents — EMNLP 2026 Industry Track',
      zh: 'AI 找人智能体开源评测基准，收录于 EMNLP 2026 Industry Track',
    },
    teaser: {
      en: '119 multilingual queries across recruiting, B2B prospecting, expert discovery, and creator search, verified per criterion against live web pages.',
      zh: '覆盖招聘、B2B 拓客、专家检索与达人发现 4 个场景的 119 条多语种查询，将查询拆为原子条件并对照实时网页逐条核验。',
    },
    summary: {
      en: 'Published in the EMNLP 2026 Industry Track (ACL Anthology 2026.emnlp-industry.66). Replaces 1–10 holistic LLM scoring with Criteria-Grounded Verification — breaking each query into checkable facts and verifying candidates against live web sources.',
      zh: '收录于 EMNLP 2026 Industry Track（ACL Anthology 2026.emnlp-industry.66）。用 Criteria-Grounded Verification 替代 1–10 分整体模型打分：把查询拆成可独立核查的原子条件，对照实时网页逐条核验。',
    },
    venueBanner: {
      logoSrc: '/assets/brands/emnlp-2026.png',
      logoAlt: 'EMNLP 2026 Budapest official logo',
      logoWidth: 840,
      logoHeight: 146,
      label: { en: 'EMNLP 2026 · Industry Track · ACL SIGDAT', zh: 'EMNLP 2026 · Industry Track · ACL SIGDAT' },
      citation: 'Proceedings of EMNLP 2026: Industry Track · Budapest, Oct 2026 · DOI: 10.18653/2026.emnlp-industry.66',
    },
    category: 'ai',
    featured: true,
    year: '2026',
    status: { en: 'EMNLP 2026 · MIT', zh: 'EMNLP 2026 · MIT' },
    stack: ['Python', 'Evaluation Harness', 'Tavily Search', 'MIT'],
    role: { en: 'Co-author · Lessie AI team', zh: '合著者 · Lessie AI 团队' },
    specs: [
      { label: { en: 'Venue', zh: '录用会议' }, value: { en: 'EMNLP 2026 · Industry Track', zh: 'EMNLP 2026 · Industry Track' } },
      { label: { en: 'Anthology ID', zh: '论文编号' }, value: { en: '2026.emnlp-industry.66', zh: '2026.emnlp-industry.66' } },
      { label: { en: 'Human agreement', zh: '人工一致性' }, value: { en: '86.5% (κ = 0.84, n = 200)', zh: '86.5%（κ = 0.84，n = 200）' } },
    ],
    why: [
      {
        en: 'Document IR benchmarks measure topic relevance. People search is factual and time-sensitive: titles, employers, and cities go stale within months.',
        zh: '传统信息检索基准测的是文档相关性，而找人涉及职位、雇主与城市等时效性事实，半年前的快照往往已经过时。',
      },
      {
        en: 'Holistic LLM-as-a-judge drifts with minor prompt edits and rewards polished prose over accuracy. We needed a harness reproducible enough to gate daily agent iterations.',
        zh: '整体式 LLM-as-a-Judge 容易受提示词和文风影响。我们需要一套稳定到能接入日常回归的评测工具。',
      },
    ],
    highlights: [
      {
        en: 'Decomposes each query into atomic checks (met / partially met / not met) verified against live web evidence, scoring Relevance Precision (padded nDCG@10), Effective Coverage, and Information Utility.',
        zh: '把查询拆成原子条件（满足 / 部分满足 / 不满足）联网核验，从相关性精度（padded nDCG@10）、有效覆盖率与信息效用三个维度打分。',
      },
      {
        en: 'On 200 blind pairs, reached 86.5% 3-level agreement (κ = 0.84, 95% CI 0.79–0.89) and 93.0% binary qualification agreement (κ = 0.88), close to the double-blind human ceiling (κ = 0.87 / 0.88).',
        zh: '200 对盲审样本上，三档一致率 86.5%（κ = 0.84），二值合格判断 93.0%（κ = 0.88），贴近双人盲审天花板（κ = 0.87 / 0.88）。',
      },
      {
        en: 'Across 4 judge models (Gemini 3 Flash, GPT-4o, Claude 3.5 Sonnet, GPT-4o-mini), pairwise agreement stayed within 87.3%–91.5% (κ = 0.79–0.87).',
        zh: '横跨 4 款 Judge 模型的敏感性测试一致率稳定在 87.3%–91.5%（κ = 0.79–0.87）。',
      },
      {
        en: 'Public leaderboard overall: Lessie 65.2, Exa 55.0, Claude Code 46.0, Juicebox 45.8 (Juicebox led Recruiting coverage).',
        zh: '公开总榜得分：Lessie 65.2、Exa 55.0、Claude Code 46.0、Juicebox 45.8（其中 Juicebox 在招聘覆盖率领先）。',
      },
    ],
    cover: {
      light: '/assets/work/psb-scenarios.png',
      width: 2036,
      height: 1142,
      alt: {
        en: 'PeopleSearchBench performance breakdown chart across four scenarios',
        zh: 'PeopleSearchBench 四大场景分维度表现对比图',
      },
      caption: {
        en: 'Per-scenario comparison across four evaluated platforms (LessieAI/people-search-bench, MIT).',
        zh: '四个被测平台在四大场景下的对比图（MIT 开源）。',
      },
    },
    links: [
      { label: { en: 'ACL Anthology', zh: 'ACL Anthology' }, shortLabel: { en: 'ACL', zh: 'ACL' }, href: 'https://aclanthology.org/2026.emnlp-industry.66/', kind: 'acl', external: true },
      { label: { en: 'arXiv', zh: 'arXiv' }, shortLabel: { en: 'arXiv', zh: 'arXiv' }, href: 'https://arxiv.org/abs/2603.27476', kind: 'arxiv', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/LessieAI/people-search-bench', kind: 'github', external: true },
    ],
  },
  {
    slug: 'plotip',
    name: { en: 'Plotip', zh: 'Plotip（落点）' },
    logo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
    tagline: {
      en: 'Offline IP geolocation and regional CIDR explorer on a self-hosted world map',
      zh: '自托管世界地图上的离线 IP 定位与区域 CIDR 浏览工具',
    },
    teaser: {
      en: 'Inspect any IPv4/IPv6 address or click a region to browse and copy exact CIDRs. Zero ads, zero paid map APIs.',
      zh: '查任意 IPv4/IPv6 或点选国家/州省反查并复制精确 CIDR，无广告、无付费地图 Key。',
    },
    summary: {
      en: 'FastAPI + MapLibre app backed by bundled read-only SQLite and XDB snapshots. Queries run server-side so raw IP databases are never shipped to the browser.',
      zh: 'FastAPI + MapLibre 应用，内置只读 SQLite 索引与 XDB 快照。查询全部在服务端完成，浏览器从不下载原始库。',
    },
    category: 'tools',
    year: '2026',
    status: { en: 'Open Source', zh: '开源' },
    stack: ['TypeScript', 'MapLibre', 'FastAPI', 'SQLite'],
    role: { en: 'Creator & maintainer', zh: '作者与维护者' },
    specs: [
      { label: { en: 'External keys', zh: '外部密钥' }, value: { en: 'None (offline snapshot)', zh: '零（离线快照）' } },
      { label: { en: 'Stack', zh: '技术栈' }, value: { en: 'FastAPI + MapLibre', zh: 'FastAPI + MapLibre' } },
      { label: { en: 'Languages', zh: '语言' }, value: { en: 'EN / ZH · Light & Dark', zh: '中英双语 · 明暗双模' } },
    ],
    why: [
      {
        en: 'Most IP lookup pages are buried in ads and rate limits, and pin city centroids as if they were street addresses. Plotip keeps the UI clean and marks reference coordinates honestly.',
        zh: '多数 IP 查询站广告多、限流严，还把城市参考点画得像门牌号。落点把界面做干净，并明确区分城市参考点与设备实址。',
      },
    ],
    highlights: [
      {
        en: 'Server-side offline lookup over bundled XDB snapshots — no external API calls or browser database leaks.',
        zh: '服务端离线查询内置 XDB 快照，无外部 API 依赖，也不向浏览器暴露原始库。',
      },
      {
        en: 'Reverse regional CIDR browsing backed by a bundled read-only SQLite index with paginated copy.',
        zh: '内置只读 SQLite 索引支持按国家/州省反查 IPv4 / IPv6 网段与分页复制。',
      },
    ],
    cover: {
      light: '/assets/work/plotip-preview.png',
      width: 1440,
      height: 960,
      alt: {
        en: 'Plotip interactive world map showing an IP address lookup',
        zh: 'Plotip（落点）世界地图 IP 查询界面截图',
      },
    },
    gallery: [
      {
        light: '/assets/work/plotip-ranges.png',
        width: 1440,
        height: 960,
        alt: {
          en: 'Plotip regional IPv4 and IPv6 CIDR range browser',
          zh: 'Plotip（落点）按区域浏览 CIDR 网段界面',
        },
        caption: {
          en: 'Regional IPv4/IPv6 CIDR range view.',
          zh: '按区域分页浏览与复制 CIDR 网段。',
        },
      },
    ],
    links: [
      { label: { en: 'Website', zh: '在线访问' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://plotip.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/plotip', kind: 'github', external: true },
    ],
  },
  {
    slug: 'sideword',
    name: { en: 'Sideword', zh: 'Sideword' },
    logo: { src: '/assets/brands/sideword.svg', mode: 'framed' },
    tagline: {
      en: 'Offline, keyboard-first English vocabulary practice in your terminal',
      zh: '纯离线、纯键盘驱动的终端英文背词工具',
    },
    teaser: {
      en: 'A five-word terminal window with spaced review and audio pronunciation — no streaks, accounts, or telemetry.',
      zh: '去掉打卡与弹窗的终端五词背词窗口，支持间隔复习与发音，纯离线、零遥测。',
    },
    summary: {
      en: 'Built so reviewing vocabulary feels like opening any other CLI tool. Runs fully offline with keyboard navigation, spaced repetition, and standalone Apple Silicon builds.',
      zh: '把背单词做成随手敲命令就能打开的终端小工具，支持间隔复习、发音与 Apple Silicon 免 Python 独立安装。',
    },
    category: 'tools',
    year: '2026',
    status: { en: 'v0.4.0-beta.1 · OSS', zh: 'v0.4.0-beta.1 · 开源' },
    stack: ['Python', 'Terminal UI', 'Spaced Review'],
    role: { en: 'Creator & maintainer', zh: '作者与维护者' },
    specs: [
      { label: { en: 'Release', zh: '当前版本' }, value: { en: 'v0.4.0-beta.1', zh: 'v0.4.0-beta.1' } },
      { label: { en: 'Network', zh: '网络依赖' }, value: { en: 'Offline during study', zh: '学习时完全离线' } },
      { label: { en: 'Interaction', zh: '交互' }, value: { en: 'Keyboard-first TUI', zh: '纯键盘 TUI' } },
    ],
    why: [
      {
        en: 'I already spend most of the day inside a terminal. Keeping a five-word review deck one command away worked better than any gamified phone app.',
        zh: '我本来一天大半时间都在终端里，把五词复习窗口放在顺手敲一下就能打开的地方，比手机打卡 App 省心。',
      },
    ],
    highlights: [
      {
        en: 'Five-word TUI with keyboard navigation, hiding mastered entries and scheduling spaced review.',
        zh: '五词终端视图，纯键盘操作、自动隐藏已掌握词条并按间隔召回复习。',
      },
      {
        en: 'Standalone Apple Silicon binary with install, backup, rollback, and uninstall scripts.',
        zh: '提供 Apple Silicon 独立打包版及完整的安装、备份与卸载脚本。',
      },
    ],
    cover: {
      light: '/assets/work/sideword-preview.svg',
      width: 800,
      height: 504,
      alt: {
        en: 'Sideword five-word terminal learning view preview',
        zh: 'Sideword 终端五词学习界面预览图',
      },
    },
    links: [
      { label: { en: 'Website', zh: '官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://sideword.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/sideword', kind: 'github', external: true },
    ],
  },
  {
    slug: 'sayly',
    name: { en: 'Sayly', zh: 'Sayly' },
    logo: { src: '/assets/brands/sayly.svg', mode: 'bleed' },
    tagline: {
      en: 'Describe a situation, get natural English via your local Claude CLI',
      zh: '描述中文场景，直接复用本机 Claude CLI 给出地道英文表达',
    },
    teaser: {
      en: 'Next.js + FastAPI wrapper around your existing local Claude CLI subscription — natural phrasing without extra API keys.',
      zh: 'Next.js + FastAPI 封装本机已登录 Claude CLI，无需额外 API Key，给出不带教科书腔的说法。',
    },
    summary: {
      en: 'Small companion app to Sideword and Duologue. Accepts a plain description of a social or work moment and returns idiomatic phrasing with brief Chinese usage notes by invoking the local Claude CLI over subprocess.',
      zh: '输入一个日常或工作语境，通过子进程调用本机 Claude CLI 返回母语者会用的自然说法和简短中文提示，免去单独配置 API 计费。',
    },
    category: 'ai',
    year: '2026',
    status: { en: 'Open Source', zh: '开源' },
    stack: ['Next.js 16', 'TypeScript', 'FastAPI', 'Claude CLI'],
    role: { en: 'Creator & maintainer', zh: '作者与维护者' },
    specs: [
      { label: { en: 'Frontend', zh: '前端' }, value: { en: 'Next.js 16 + Tailwind 4', zh: 'Next.js 16 + Tailwind 4' } },
      { label: { en: 'Backend', zh: '后端' }, value: { en: 'FastAPI + uv', zh: 'FastAPI + uv' } },
      { label: { en: 'Model access', zh: '模型调用' }, value: { en: 'Local CLI subprocess', zh: '复用本地 CLI 订阅' } },
    ],
    why: [
      {
        en: 'Dictionaries translate words, not awkward social situations. Reusing an already authenticated local CLI avoids wiring separate API billing for a tiny personal tool.',
        zh: '词典翻词不翻语境；直接复用本机已登录的 CLI，小工具就不用再折腾一套单独的 API Key 计费。',
      },
    ],
    highlights: [
      {
        en: 'Zero API key setup — wraps local authenticated Claude CLI via Python subprocess.',
        zh: '免配 API Key，通过 Python subprocess 直接调用本机已认证 CLI。',
      },
    ],
    links: [
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/sayly', kind: 'github', external: true },
    ],
  },
  {
    slug: 'watchface-lab',
    name: { en: 'Watch Face Lab', zh: 'Watch Face Lab' },
    logo: { src: '/assets/brands/watchface-lab.png', mode: 'bleed' },
    tagline: {
      en: 'Source-built watchOS app for browsing built-in Apple Watch faces',
      zh: '源码构建的 watchOS 内置表盘浏览与全屏显示应用',
    },
    teaser: {
      en: 'Weekend Objective-C project rendering built-in watchOS faces with category browsing, switching, and persisted selection.',
      zh: '周末 Objective-C 实验：通过 watchOS 系统渲染器分类预览、切换并记住内置表盘样式。',
    },
    summary: {
      en: 'Built in Objective-C and Xcode to explore how watchOS renders built-in watch faces, complete with simulator xcodebuild commands and device install steps.',
      zh: '用 Objective-C 和 Xcode 探索 watchOS 系统表盘渲染机制，附完整模拟器构建与真机安装说明。',
    },
    category: 'systems',
    year: '2026',
    status: { en: 'Open Source', zh: '开源' },
    stack: ['Objective-C', 'watchOS', 'Xcode'],
    role: { en: 'Creator', zh: '作者' },
    specs: [
      { label: { en: 'Language', zh: '语言' }, value: { en: 'Objective-C', zh: 'Objective-C' } },
      { label: { en: 'Platform', zh: '平台' }, value: { en: 'watchOS', zh: 'watchOS' } },
      { label: { en: 'Build', zh: '构建' }, value: { en: 'Source-built (Xcode)', zh: 'Xcode 源码构建' } },
    ],
    why: [
      {
        en: 'Stepping outside Python and backend work occasionally to inspect how Apple renders watch faces keeps engineering fun.',
        zh: '偶尔跳出 Python 和后端，看看 watchOS 底层怎么渲染表盘，挺有意思。',
      },
    ],
    highlights: [
      {
        en: 'Category preview, switching, and persisted selection on Apple Watch, plus reproducible xcodebuild commands.',
        zh: '支持分类预览、切换与选中持久化，附可复现的 xcodebuild 模拟器命令与真机安装文档。',
      },
    ],
    cover: {
      light: '/assets/work/watchface-gallery.png',
      width: 1600,
      height: 680,
      alt: {
        en: 'Watch Face Lab screenshot gallery showing Solar Dial and Numerals Duo',
        zh: 'Watch Face Lab 表盘预览合集截图',
      },
    },
    links: [
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/watchface-lab', kind: 'github', external: true },
    ],
  },
  {
    slug: 'walle-wiki',
    name: { en: 'WALLE LLM Wiki', zh: 'WALLE LLM Wiki' },
    logo: { src: '/assets/brands/obsidian.svg', mode: 'framed' },
    tagline: {
      en: 'One Markdown + Git repo shared by three coding agents, with weekly lint',
      zh: '三款 AI 编程助手共用的纯 Markdown + Git 知识库与每周自动巡检',
    },
    teaser: {
      en: 'Obsidian as IDE, three local coding agents as maintainers, and a single Git branch with automated Monday lint checks instead of throwaway vector RAG.',
      zh: 'Obsidian 当 IDE，三个本地 AI 助手共同维护同一份单主线 Git 仓库，每周一自动跑脚本做体检。',
    },
    summary: {
      en: 'Personal knowledge repo shared across Antigravity, Claude Code, and Codex. Separates read-only raw clippings from compiled Markdown pages with YAML frontmatter, wikilinks, deterministic linting, and Git history.',
      zh: '供 Antigravity、Claude Code 与 Codex 共享的个人知识仓库。把只读原始素材与持续编译的 Markdown 页面分开，配合确定性 Lint 脚本和 Git 历史管理长期记忆。',
    },
    category: 'ai',
    year: '2026',
    status: { en: 'Personal setup · Private', zh: '日常运行 · 私有仓' },
    stack: ['Obsidian', 'Markdown', 'Git', 'PowerShell', 'Python'],
    role: { en: 'Personal infrastructure', zh: '个人基础设施' },
    specs: [
      { label: { en: 'Layout', zh: '目录架构' }, value: { en: '3 layers · max depth 2', zh: '三层目录 · 深度 ≤ 2' } },
      { label: { en: 'Agents', zh: '共享端' }, value: { en: '3 local coding tools', zh: '3 款本地编程助手' } },
      { label: { en: 'Lint schedule', zh: '自动巡检' }, value: { en: 'Weekly Mon 09:30', zh: '每周一 09:30' } },
    ],
    why: [
      {
        en: 'Every coding agent wanted its own private memory folder, and chunked vector RAG kept returning stale facts next to current ones. Treating notes like a linted Git repo made every change diffable.',
        zh: '每个 AI 工具都想各建一套局部记忆，传统切片 RAG 又容易把过期结论和最新结论一起捞出来。把笔记当代码仓库来管，改了哪行事实直接看 git diff 就清楚。',
      },
    ],
    highlights: [
      {
        en: 'Read-only 04-Raw/ archive separated from compiled project/topic/reference notes, routed from a single index.md.',
        zh: '04-Raw/ 原始素材只读不改，编译页按项目/专题/参考分层归档，统一由 index.md 路由。',
      },
      {
        en: 'One master prompt synced to Antigravity, Claude Code, and Codex with a single script.',
        zh: '一份全局约束母版通过脚本同步到三端工具，消除规则漂移。',
      },
      {
        en: 'Automated Monday 09:30 lint script fixes broken links, table pipe escapes, and stale dates before running a secret gate and pushing to main.',
        zh: '每周一 09:30 定时跑确定性脚本修断链、表格转义与日期滞后，过密钥门禁后自动提交推送。',
      },
    ],
    codeSnippet: {
      label: 'Wiki/  (layout)',
      body: `Wiki/
├── Home.md              # Entry point
├── 01-Projects/         # Active builds & repo maps
├── 02-Topics/           # Technical notes & methods
├── 03-Ref/              # Machine baseline, ADRs, sanitized indices
├── 04-Raw/              # Read-only web clippings
└── _system/             # index.md · log.md · lint-wiki.ps1 · weekly-lint.py`,
    },
    links: [
      { label: { en: 'About my setup', zh: '查看个人简介' }, shortLabel: { en: 'About', zh: '关于' }, href: '/about/', kind: 'essay' },
    ],
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
