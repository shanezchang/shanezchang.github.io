import type { BrandMarkSpec, LinkKind } from './brand';

export type Lang = 'en' | 'zh';
export type ProjectCategory = 'ai' | 'tools' | 'systems';

export interface BiText {
  en: string;
  zh: string;
}

export interface ProjectImage {
  light: string;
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
  hook?: BiText;
  summary: BiText;
  venueBanner?: {
    logoSrc: string;
    logoAlt: string;
    logoWidth: number;
    logoHeight: number;
    label: BiText;
    background: BiText;
    citation: string;
  };
  category: ProjectCategory;
  homeCard?: 'flagship' | 'tool';
  year: string;
  status: BiText;
  stack: string[];
  role: BiText;
  proof: BiText;
  specs: { label: BiText; value: BiText }[];
  why: BiText[];
  highlights: BiText[];
  caveat?: BiText;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  codeSnippet?: { label: string; body: string };
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: 'people-search-bench',
    name: { en: 'PeopleSearchBench', zh: 'PeopleSearchBench' },
    logo: { src: '/assets/brands/acl.svg', mode: 'paper', width: 22, height: 15 },
    tagline: {
      en: 'First open benchmark for AI people-search agents — published at EMNLP 2026 Industry Track',
      zh: '首个面向 AI 找人智能体的开源评测基准，收录于 EMNLP 2026 Industry Track',
    },
    teaser: {
      en: 'Published at EMNLP 2026 Industry Track (ACL Anthology). Replaces subjective model scoring with real-world, evidence-backed verification across recruiting, B2B prospecting, expert discovery, and creator search.',
      zh: '收录于国际 NLP 顶会 EMNLP 2026 Industry Track。跳出容易失真的大模型主观打分，用可独立溯源的真实世界核验重新定义 AI 找人能力。',
    },
    summary: {
      en: '119 multilingual queries across recruiting, B2B prospecting, expert search, and influencer discovery. Instead of asking a model for a holistic score, every query is split into checkable criteria and verified against live web sources.',
      zh: '覆盖招聘、B2B 拓客、专家检索与达人发现四个场景、共 119 条多语种查询。不让大模型直接给整体打分，而是把查询拆成可独立核查的条件，逐人逐条对照实时网页证据验证。',
    },
    venueBanner: {
      logoSrc: '/assets/brands/emnlp-2026.png',
      logoAlt: 'EMNLP 2026 Budapest official logo',
      logoWidth: 840,
      logoHeight: 146,
      label: { en: 'Published Venue · ACL SIGDAT', zh: '录用会议 · ACL SIGDAT' },
      background: {
        en: 'EMNLP (Empirical Methods in Natural Language Processing) is organized by ACL’s SIGDAT and stands as one of the world’s premier international conferences in AI and language technologies. Its Industry Track spotlights peer-reviewed systems and benchmarks built for real-world deployment.',
        zh: 'EMNLP（自然语言处理实证方法大会）由国际计算语言学学会 ACL 旗下 SIGDAT 主办，是 NLP 与 AI 领域公认的国际顶级学术会议之一。其 Industry Track 专为走出实验室、面向真实工业界落地的系统与行业基准设立，经严格同行评审录用。',
      },
      citation: 'Proceedings of EMNLP 2026: Industry Track · Budapest, Oct 2026 · DOI: 10.18653/2026.emnlp-industry.66',
    },
    category: 'ai',
    year: '2026',
    status: { en: 'EMNLP 2026 Industry Track', zh: 'EMNLP 2026 Industry Track' },
    stack: ['Python', 'Evaluation Harness', 'Tavily Search', 'MIT'],
    role: {
      en: 'Corresponding author (4th of 13) · Lessie AI team',
      zh: '通讯作者（13 人作者第 4）· Lessie AI 团队',
    },
    proof: {
      en: 'EMNLP 2026 · ACL Anthology 2026.emnlp-industry.66 · MIT Open Source',
      zh: 'EMNLP 2026 · ACL Anthology 2026.emnlp-industry.66 · MIT 开源',
    },
    specs: [
      { label: { en: 'Venue', zh: '录用会议' }, value: { en: 'EMNLP 2026 · Industry Track', zh: 'EMNLP 2026 · Industry Track' } },
      { label: { en: 'Anthology ID', zh: '论文编号' }, value: { en: '2026.emnlp-industry.66', zh: '2026.emnlp-industry.66' } },
      { label: { en: 'Human agreement', zh: '人工一致性' }, value: { en: '86.5% (κ = 0.84, n = 200)', zh: '86.5%（κ = 0.84，n = 200）' } },
    ],
    why: [
      {
        en: 'Standard IR benchmarks evaluate whether a document is relevant. People search is harder: job titles, employers, and locations are factual, time-sensitive claims about real individuals.',
        zh: '传统信息检索基准衡量的是“文档是否相关”。找人更苛刻：职位、雇主和所在地都是针对真实个人的事实判断，而且随时可能过时。',
      },
      {
        en: 'Holistic LLM-as-a-judge is prompt-sensitive and biased toward polished prose. We wanted a harness reproducible enough to drive daily engineering regressions rather than a one-off leaderboard.',
        zh: '整体式 LLM-as-a-Judge 容易受提示词和文风影响。我们需要的是一套足够稳定、能直接接入日常工程回归的评测工具，而不是只发一次的宣传榜单。',
      },
    ],
    highlights: [
      {
        en: 'Criteria-Grounded Verification: decompose each query into atomic checks (met / partially met / not met) verified against live web evidence, scoring Relevance Precision (padded nDCG@10), Effective Coverage, and Information Utility.',
        zh: '条件拆解 + 外部核验：将每条查询拆为原子条件（满足 / 部分满足 / 不满足）并联网核查，从相关性精度（padded nDCG@10）、有效覆盖率与信息效用三个维度打分。',
      },
      {
        en: 'On 200 blind person-query pairs, the verifier reached 86.5% agreement (κ = 0.84, 95% CI 0.79–0.89) on 3-level criterion match and 93.0% (κ = 0.88) on binary qualification — close to the human-human ceiling (κ = 0.87 / 0.88).',
        zh: '在 200 对盲审 person-query 上，三档条件匹配一致率 86.5%（κ = 0.84，95% CI 0.79–0.89），二值合格判断 93.0%（κ = 0.88），连续相关性 r = 0.89，贴近双人盲审天花板（κ = 0.87 / 0.88）。',
      },
      {
        en: 'Cross-judge sensitivity across 4 models (Gemini 3 Flash, GPT-4o, Claude 3.5 Sonnet, GPT-4o-mini) stayed at 87.3%–91.5% agreement (κ = 0.79–0.87), with mean relevance tightly clustered between 0.598 and 0.621.',
        zh: '跨 4 款 Judge 模型敏感性测试（Gemini 3 Flash、GPT-4o、Claude 3.5 Sonnet、GPT-4o-mini）一致率稳定在 87.3%–91.5%（κ = 0.79–0.87），平均相关性落在 0.598–0.621 窄区间。',
      },
      {
        en: 'Public leaderboard overall scores: Lessie 65.2, Exa 55.0, Claude Code 46.0, Juicebox 45.8 (joint team work; Juicebox led Recruiting coverage).',
        zh: '公开总榜得分：Lessie 65.2、Exa 55.0、Claude Code 46.0、Juicebox 45.8（团队协作成果；其中 Juicebox 在招聘场景覆盖率领先）。',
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
        en: 'Per-scenario comparison across four evaluated platforms (MIT-licensed chart from LessieAI/people-search-bench).',
        zh: '四个被测平台在四大场景下的对比图（来自 LessieAI/people-search-bench 开源仓库，MIT 协议）。',
      },
    },
    links: [
      { label: { en: 'ACL Anthology', zh: 'ACL Anthology 论文' }, shortLabel: { en: 'ACL', zh: 'ACL' }, href: 'https://aclanthology.org/2026.emnlp-industry.66/', kind: 'acl', external: true },
      { label: { en: 'Paper on arXiv', zh: 'arXiv 预印本' }, shortLabel: { en: 'arXiv', zh: 'arXiv' }, href: 'https://arxiv.org/abs/2603.27476', kind: 'arxiv', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/LessieAI/people-search-bench', kind: 'github', external: true },
      { label: { en: 'Read the essay', zh: '阅读深度文章' }, href: '/writing/why-we-stopped-holistic-llm-judge/', kind: 'essay' },
    ],
  },
  {
    slug: 'osko',
    name: { en: 'Osko', zh: 'Osko' },
    logo: { src: '/assets/brands/osko.png', mode: 'bleed' },
    tagline: {
      en: 'Persistent flight recorder for personal computers — built in Rust with read-only MCP',
      zh: '用 Rust 写的个人电脑常驻飞行记录仪，支持历史回放、能耗账单与只读 MCP',
    },
    teaser: {
      en: 'By the time you open Activity Monitor after a stutter, the culprit is gone. Osko runs silently in Rust so you can rewind what really happened — and see where your power actually goes, without sending a byte to the cloud.',
      zh: '电脑卡一下再打开任务管理器，现场早已消失。Osko 用 Rust 在后台安静常驻，让你随时倒带看清刚才发生了什么、电都花在了哪，且全部数据留在本地。',
    },
    hook: {
      en: 'Also exposes a read-only MCP bridge so local AI agents can inspect past spikes for you.',
      zh: '内置只读 MCP 接口，本地 AI 助手也能直接替你回放刚才的异常现场。',
    },
    summary: {
      en: 'A lightweight local daemon that records CPU, GPU, memory, power, and app-level telemetry into SQLite WAL so you can replay why a machine stuttered ten minutes ago — without keeping Activity Monitor open or shipping data to a cloud.',
      zh: '轻量级本地常驻守护进程，将硬件负载、功耗与应用画像写入 SQLite WAL。不必一直盯着任务管理器，也能随时回放十分钟前电脑为什么卡顿、某款软件一个月吃了多少电，且全部数据留在本地。',
    },
    category: 'systems',
    homeCard: 'flagship',
    year: '2026',
    status: { en: 'v1.8.1 · MIT Open Source', zh: 'v1.8.1 · MIT 开源' },
    stack: ['Rust', 'SQLite WAL', 'Tauri v2', 'SwiftUI', 'MCP (stdio)'],
    role: { en: 'Creator & sole maintainer', zh: '作者与唯一维护者' },
    proof: {
      en: 'v1.8.1 (8 releases) · profile_versions 47,735 → 223 · caught 50 W idle GPU streaming draw',
      zh: 'v1.8.1（8 个发行版）· 版本冗余行 47,735 → 223 · 抓出 50 W 远程串流待机功耗',
    },
    specs: [
      { label: { en: 'Latest release', zh: '最新版本' }, value: { en: 'v1.8.1 (2026-12-18)', zh: 'v1.8.1（2026-12-18）' } },
      { label: { en: 'Clients', zh: '客户端' }, value: { en: 'macOS SwiftUI · Win Tauri v2', zh: 'macOS SwiftUI · Win Tauri v2' } },
      { label: { en: 'Agent surface', zh: 'Agent 接入' }, value: { en: '3 read-only MCP tools', zh: '3 个只读 MCP 工具' } },
    ],
    why: [
      {
        en: 'When a desktop stutters or fans ramp up, the culprit has usually vanished by the time you open a task manager. I wanted a black box that records evidence cleanly and refuses to confuse correlation with root cause.',
        zh: '电脑卡一下或风扇突然起飞时，等你打开任务管理器，罪魁祸首往往已经退出。我想要一个干净的黑匣子：只记录可见证据，绝不把“同时出现”直接判为故障原因。',
      },
      {
        en: 'Exposing three read-only MCP tools over stdio lets coding agents answer “why did my machine slow down at 10:16?” directly from local SQLite history, without API keys, open ports, or raw command-line leakage.',
        zh: '通过 stdio 暴露三个只读 MCP 工具后，本地 AI 编程助手可以直接回答“10:16 电脑为什么卡了”，无需 API Key、无需监听端口，也不暴露完整命令行与日志原文。',
      },
    ],
    highlights: [
      {
        en: 'Shared Rust daemon (oskod) and core library over AF_UNIX + SQLite WAL: 25-minute hot tier, 48-hour minute tier, and permanent hourly/daily energy archives with gap bitmaps.',
        zh: '双端共用 Rust 守护进程与核心库（AF_UNIX + SQLite WAL）：25 分钟高频热层、48 小时分钟层、长期小时/自然日能耗归档，并用分钟位图显式标记断采空洞。',
      },
      {
        en: 'Fixed sibling-executable version flapping on Windows (e.g., Docker Desktop vs. short-lived helper binaries), collapsing profile_versions from 47,735 rows to 223 (33.38 MiB after VACUUM).',
        zh: '根治 Windows 同目录短命子进程引发的版本乒乓翻转，清理 profile_versions 历史冗余行从 47,735 降至 223（VACUUM 后主库 33.38 MiB）。',
      },
      {
        en: 'Unfocused desktop throttling drops live polling from 2 s to 15 s (overview 15 s → 60 s) so the daemon returns to 5 s idle cadence; hidden windows pause polling completely.',
        zh: '桌面端失焦自动降频：实时轮询 2s → 15s、总览 15s → 60s，让守护进程回落至 5s 空闲采样；最小化到托盘后暂停轮询。',
      },
      {
        en: 'Caught remote streaming keeping an RTX 5070 Ti pinned at P0 (~50 W); disconnecting and turning off the display dropped it back to P8 (~12–20 W).',
        zh: '实机抓出远程串流进程让 RTX 5070 Ti 长期锁在 P0（约 50 W）；断开远程并息屏后回落至 P8（约 12–20 W）。',
      },
    ],
    caveat: {
      en: 'Wall-power totals on Windows are explicitly estimated from CPU RAPL + GPU NVML, not a physical plug meter. Release download count (51 across 8 releases) includes author testing and CI checks.',
      zh: 'Windows 墙插功率为基于 CPU RAPL + GPU NVML 的公式估算，非物理电表实测。8 个 Release 累计 51 次资产下载包含本人测试与 CI 下载。',
    },
    cover: {
      light: '/assets/work/osko-overview-light.webp',
      dark: '/assets/work/osko-overview-dark.webp',
      width: 1760,
      height: 1149,
      alt: {
        en: 'Osko overview screen showing live system vitals, automatically matching light or dark theme',
        zh: 'Osko 总览界面真机截图（随网页明暗主题自动切换）',
      },
      caption: {
        en: 'Overview plate — switches automatically with this site’s light and dark theme.',
        zh: '总览界面实拍——会随本网站顶部的明暗主题开关同步切换。',
      },
    },
    gallery: [
      {
        light: '/assets/work/osko-timeline-light.webp',
        dark: '/assets/work/osko-timeline-dark.webp',
        width: 1760,
        height: 1149,
        alt: {
          en: 'Osko historical timeline view for scrubbing past load spikes',
          zh: 'Osko 历史时间线回放界面截图',
        },
        caption: {
          en: 'Historical timeline for scrubbing past load spikes and saved 5-minute captures.',
          zh: '历史时间线，用于回溯过往负载尖峰与“记录刚才”保存的 5 分钟高频现场。',
        },
      },
    ],
    links: [
      { label: { en: 'Product website', zh: '项目官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://osko-mac.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/osko', kind: 'github', external: true },
      { label: { en: 'Read the essay', zh: '阅读深度文章' }, href: '/writing/building-osko-flight-recorder-in-rust/', kind: 'essay' },
    ],
  },
  {
    slug: 'duologue',
    name: { en: 'Duologue', zh: 'Duologue（译声）' },
    logo: { src: '/assets/brands/duologue.svg', mode: 'bleed' },
    tagline: {
      en: 'Personal Mandarin–English meeting interpreter with no bot joining the call',
      zh: '不拉机器人进会的个人中英双语会议同传客户端',
    },
    teaser: {
      en: 'A compact desktop client that sits beside any meeting app, streams live Chinese subtitles, and routes translated English straight into your call — no guest bot, no backend, and nothing recorded.',
      zh: '停靠在任意会议软件旁边的轻量小窗：实时显示中文字幕，并把你说的话译成英文送进会议——不拉机器人进场、不建后端、不留录音。',
    },
    hook: {
      en: 'App-scoped OS audio capture on macOS & Windows, with locally encrypted personal glossaries.',
      zh: '按应用精准采集系统音频，双端支持，个人术语库全程本地加密。',
    },
    summary: {
      en: 'Runs locally on your laptop alongside any meeting app. Captures only the selected app’s audio via WASAPI or ScreenCaptureKit, shows live Chinese subtitles, and routes translated English through a virtual microphone — no account, no backend, no call recording stored.',
      zh: '运行在个人电脑本地，配合任意会议软件使用。只采集指定会议应用的音频，实时显示简体中文字幕，并通过虚拟麦克风将普通话译成英文送入会议——无需对方安装、不建后端、不落盘录音。',
    },
    category: 'tools',
    homeCard: 'flagship',
    year: '2026',
    status: { en: 'v1.1.0 Public · 1.2.0 in branch', zh: 'v1.1.0 公开 · 1.2.0 本地重构中' },
    stack: ['Python', 'PySide6', 'WASAPI / ScreenCaptureKit', 'Gemini API', 'MIT'],
    role: { en: 'Creator & sole maintainer', zh: '作者与唯一维护者' },
    proof: {
      en: 'v1.1.0 macOS & Windows (85 tests) · 1.2.0 local branch cuts 6× subtitle-only TTS overhead',
      zh: 'v1.1.0 双端包（85 项测试）· 本地 1.2.0 分支免除只看字幕的 6 倍语音合成费',
    },
    specs: [
      { label: { en: 'Public release', zh: '公开正式版' }, value: { en: 'v1.1.0 (2026-12-16)', zh: 'v1.1.0（2026-12-16）' } },
      { label: { en: 'Platforms', zh: '支持平台' }, value: { en: 'macOS arm64 · Windows', zh: 'macOS arm64 · Windows' } },
      { label: { en: 'Glossary storage', zh: '术语库加密' }, value: { en: 'DPAPI / Keychain', zh: 'DPAPI / 钥匙串' } },
    ],
    why: [
      {
        en: 'Inviting a third-party transcription bot into a bilingual call adds friction and privacy concerns. A local client using OS-level virtual audio devices (BlackHole / VB-CABLE) keeps control on your own machine.',
        zh: '在双语会议里拉一个第三方机器人往往既尴尬又有隐私顾虑。用系统级虚拟声卡（BlackHole / VB-CABLE）做成纯本地客户端，控制权始终留在自己手里。',
      },
      {
        en: 'End-to-end live voice translation looked magical in a demo, until pauses made instant voice cloning drift across genders and subtitle-only mode kept billing for discarded synthesized audio.',
        zh: '端到端实时语音模型在 Demo 里很惊艳，但真正开会时，一停顿就会让即时声线复刻在男女声间漂移；而且“只看字幕”即使扔掉译音，依然要为语音合成付费。',
      },
    ],
    highlights: [
      {
        en: 'App-scoped audio capture (Windows WASAPI process tree / macOS ScreenCaptureKit) — never captures your entire system silently, and stores neither audio nor transcripts.',
        zh: '按进程/应用精准采集（Windows WASAPI 进程树 / macOS ScreenCaptureKit），绝不静默录制整机声音，也不保存会议录音或历史字幕。',
      },
      {
        en: 'Loopback guard polls Windows default playback roles every ~0.5 s and blocks or halts translation if the OS accidentally switches output onto the virtual cable.',
        zh: '防回环保护：每约半秒检查一次 Windows 三种默认播放角色，若系统误切到虚拟声卡则立即阻止启动或停止同传并清空待播译音。',
      },
      {
        en: 'Personal glossary (up to 500 entries, 100 active per session) encrypted locally via Windows DPAPI or macOS Keychain, never committed to Git.',
        zh: '个人术语库（最多 500 条、单场启用 100 条）由 Windows DPAPI 或 macOS 钥匙串本地加密，不随安装包或仓库流出。',
      },
      {
        en: 'Local 1.2.0 branch (139 tests passing, pending live human-call sign-off): splits fast vs. precision pipelines, adds 16 kHz DSP, locks preset voice to eliminate drift, and switches subtitle-only listening to pure text.',
        zh: '本地 1.2.0 重构分支（139 项测试通过，待真人会议验收后发布）：拆分为极速与高精双引擎、加入 16 kHz DSP、锁定固定预设音色消除漂移、并将只看字幕改为纯文本链路。',
      },
    ],
    caveat: {
      en: 'Only v1.1.0 is publicly released on GitHub; v1.2.0 numbers describe the unmerged local branch under verification.',
      zh: 'GitHub 公开正式版目前为 v1.1.0；1.2.0 各项改进对应尚未合入发布、待真人复测的本地分支。',
    },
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
        en: 'Live session window — compact portrait chrome meant to sit beside a call.',
        zh: '实时会话窗口——克制的竖版小窗，方便停靠在会议软件一侧。',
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
          en: 'Standby screen with offline pre-call device check and glossary entry.',
          zh: '待机页，内置离线 5 秒会前设备电平检查与术语库入口。',
        },
      },
    ],
    links: [
      { label: { en: 'Product website', zh: '中文官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://duologue-meeting.vercel.app/zh/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/meeting-bridge', kind: 'github', external: true },
    ],
  },
  {
    slug: 'walle-wiki',
    name: { en: 'WALLE LLM Wiki', zh: 'WALLE LLM Wiki' },
    logo: { src: '/assets/brands/obsidian.svg', mode: 'framed' },
    tagline: {
      en: 'One Markdown + Git repo maintained by three AI coding agents instead of RAG',
      zh: '三个 AI 编程助手共用一个纯 Markdown 的 Git 仓库，替代一次性 RAG',
    },
    teaser: {
      en: 'Instead of stuffing notes into a vector store, Obsidian is the IDE, three AI agents are the maintainers, and a single Git repo compiles itself — with an automated Monday morning health check.',
      zh: '把长期知识当成源代码来管：Obsidian 当 IDE，三个 AI 助手当维护程序员，每周一自动做一次体检与修复。',
    },
    summary: {
      en: 'Inspired by Andrej Karpathy’s LLM Wiki note: Obsidian is the IDE, AI agents (Antigravity, Claude Code, Codex) are the maintainers, and a single private Git repo is the compiled knowledge codebase — complete with automated weekly linting.',
      zh: '受 Karpathy 的 LLM Wiki 思路启发：Obsidian 是 IDE，三个 AI 助手（Antigravity、Claude Code、Codex）是维护程序员，一个私有 Git 仓库就是持续编译的知识代码库，并配每周一自动体检与修复。',
    },
    category: 'ai',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'Active · Private repo', zh: '持续运行 · 私有仓' },
    stack: ['Obsidian', 'Markdown', 'Git', 'PowerShell', 'Python'],
    role: { en: 'Personal infrastructure', zh: '个人基础设施' },
    proof: {
      en: '75 Markdown files · 163 Git commits in 9 days · weekly automated lint at Mon 09:30',
      zh: '建库 9 天沉淀 75 篇 Markdown · 163 次 Git 提交 · 每周一 09:30 自动巡检',
    },
    specs: [
      { label: { en: 'Structure', zh: '目录架构' }, value: { en: '3 layers · max depth 2', zh: '三层结构 · 深度封顶 2 层' } },
      { label: { en: 'Shared by', zh: '共享端' }, value: { en: '3 AI coding agents', zh: '3 款 AI 编程助手' } },
      { label: { en: 'Started', zh: '启用日期' }, value: { en: '2026-12-11', zh: '2026-12-11' } },
    ],
    why: [
      {
        en: 'Every AI tool wants its own private memory folder, and classic RAG re-stitches fragments from scratch on every chat. Knowledge never compounds and contradictions stay invisible.',
        zh: '每个 AI 工具都想自己藏一份局部记忆，传统 RAG 每次提问又从零拼接碎片——知识无法复利，新旧结论冲突也无从察觉。',
      },
      {
        en: 'Treating long-term knowledge like source code solves all three: immutable raw inputs, explicit compiled notes with wikilinks, deterministic linters, and Git history.',
        zh: '把长期知识当成源代码来管，一次解决三个问题：原始素材只读、编译笔记带双链、确定性脚本做 Lint、变更全进 Git 历史。',
      },
    ],
    highlights: [
      {
        en: 'Strict 3-layer boundary: 04-Raw is immutable (AI reads only), 01-Projects / 02-Topics / 03-Ref are incrementally compiled with YAML frontmatter, and _system holds index.md, log.md, and schemas.',
        zh: '严格三层边界：04-Raw 只读不改，01-Projects / 02-Topics / 03-Ref 由 AI 增量编译，_system 存放索引、结构化日志与全局规则母版。',
      },
      {
        en: 'Single source of truth for global prompts synced across Antigravity, Claude Code, and Codex with one script.',
        zh: '全局提示词唯一母版，一条脚本同步分发至 Antigravity、Claude Code 与 Codex，消除三端规则漂移。',
      },
      {
        en: 'Every Monday at 09:30, a scheduled job runs deterministic auto-fixes (broken links, table pipe escapes, stale dates), follows up with a sandboxed AI semantic pass, verifies zero errors, commits, pushes, and reports via Telegram.',
        zh: '每周一 09:30 计划任务自动执行确定性自愈（断链、表格转义、日期滞后），再由受限沙盒 AI 处理语义漂移，复检 0 错误后自动提交推送并经 Telegram 汇报。',
      },
    ],
    codeSnippet: {
      label: 'D:\\Wiki  (3-layer layout)',
      body: `Wiki/
├── Home.md              # Human dashboard + Obsidian Bases view
├── 01-Projects/         # Active builds & repo maps
├── 02-Topics/           # Compiled technical essays & Brand File
├── 03-Ref/              # Machine baseline, ADRs, sanitized indices
├── 04-Raw/              # Immutable source material (AI read-only)
└── _system/             # index.md · log.md · lint-wiki.ps1 · weekly-lint.py`,
    },
    links: [
      { label: { en: 'Read the full write-up', zh: '阅读完整实战文章' }, shortLabel: { en: 'Essay', zh: '文章' }, href: '/writing/compiled-llm-wiki-instead-of-rag/', kind: 'essay' },
    ],
  },
  {
    slug: 'plotip',
    name: { en: 'Plotip', zh: 'Plotip（落点）' },
    logo: { src: '/assets/brands/plotip.svg', mode: 'paper' },
    tagline: {
      en: 'Offline IP geolocation and regional CIDR explorer with zero paid map APIs',
      zh: '离线 IP 地理定位与区域 CIDR 浏览工具，零付费地图 API',
    },
    teaser: {
      en: 'Inspect any IPv4 or IPv6 address on a self-hosted world map, or click a region to copy exact CIDRs. No ads, no accounts, and no raw database leaked to the browser.',
      zh: '在自托管世界地图上查询任意 IP 或按区域复制精确 CIDR，无广告、无账号，浏览器从不下载原始库。',
    },
    summary: {
      en: 'Look up any IPv4 or IPv6 address on a self-hosted world map, or click a country or state to inspect its IP ranges and copy exact CIDRs. Bundled read-only SQLite and XDB snapshots run entirely on the server.',
      zh: '在自托管世界地图上查询任意 IPv4 / IPv6 地址，或点击国家与州省浏览网段并复制精确 CIDR。内置只读 SQLite 索引与 XDB 快照，无需账号、外部数据库或付费地图 Key。',
    },
    category: 'tools',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'Open Source', zh: '开源' },
    stack: ['TypeScript', 'MapLibre', 'FastAPI', 'SQLite', 'uv'],
    role: { en: 'Creator & sole maintainer', zh: '作者与唯一维护者' },
    proof: {
      en: 'Self-hosted map + bundled offline snapshot · English & Chinese · light & dark themes',
      zh: '自托管地图 + 内置离线快照 · 中英双语 · 明暗双主题',
    },
    specs: [
      { label: { en: 'API keys needed', zh: '外部密钥' }, value: { en: 'Zero (offline snapshot)', zh: '零（离线快照）' } },
      { label: { en: 'Stack', zh: '技术栈' }, value: { en: 'FastAPI + MapLibre', zh: 'FastAPI + MapLibre' } },
      { label: { en: 'License / Repo', zh: '仓库' }, value: { en: 'Public GitHub', zh: 'GitHub 公开' } },
    ],
    why: [
      {
        en: 'Most IP lookup pages are cluttered with ads, rate limits, and pins that pretend a city centroid is someone’s front door. Plotip treats geolocation honestly: reference points are explicitly distinguished from device locations.',
        zh: '多数 IP 查询站充斥广告和限流，还喜欢把城市参考点画得像精确门牌号。落点把边界讲清楚：明确区分城市/区域参考点与真实设备位置。',
      },
    ],
    highlights: [
      {
        en: 'Server-side offline lookup: the browser receives query results, never the raw XDB database.',
        zh: '服务端离线查询：浏览器只接收查询结果，从不下载完整 XDB 数据库。',
      },
      {
        en: 'Reverse regional browsing backed by a bundled read-only SQLite index, with paginated CIDR inspection.',
        zh: '内置只读 SQLite 索引支持按区域反查 IPv4 / IPv6 网段与分页复制。',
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
          en: 'Regional IPv4/IPv6 CIDR browsing view.',
          zh: '按国家/地区分页浏览与复制 CIDR 网段。',
        },
      },
    ],
    links: [
      { label: { en: 'Live website', zh: '在线访问' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://plotip.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/plotip', kind: 'github', external: true },
    ],
  },
  {
    slug: 'sideword',
    name: { en: 'Sideword', zh: 'Sideword' },
    logo: { src: '/assets/brands/sideword.svg', mode: 'framed' },
    tagline: {
      en: 'Quiet, offline, keyboard-first English vocabulary in your terminal',
      zh: '安静、离线、纯键盘驱动的终端英文背词工具',
    },
    teaser: {
      en: 'Vocabulary practice stripped of streaks and pop-ups — a calm five-word CLI window with spaced review, pronunciation, and zero accounts or telemetry.',
      zh: '去掉打卡和弹窗干扰，把背单词做成随手敲一下就能打开的终端五词窗口，纯离线、零遥测。',
    },
    summary: {
      en: 'Built so practicing English feels like using a crisp CLI utility instead of a noisy gamified app. Tracks progress with spaced review, plays pronunciation, and uses zero accounts, servers, or telemetry.',
      zh: '不想被花哨的打卡和弹窗打断，所以把背单词做成了一款干净的终端工具。支持间隔复习与发音，无账号、无服务器、无遥测，学习时完全离线。',
    },
    category: 'tools',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'v0.4.0-beta.1 · Open Source', zh: 'v0.4.0-beta.1 · 开源' },
    stack: ['Python', 'Terminal UI', 'Spaced Review'],
    role: { en: 'Creator & sole maintainer', zh: '作者与唯一维护者' },
    proof: {
      en: 'One-command macOS install (no Python required) · zero telemetry · offline-first',
      zh: 'macOS 一行命令安装（免配 Python）· 零遥测 · 纯离线',
    },
    specs: [
      { label: { en: 'Latest release', zh: '最新版本' }, value: { en: 'v0.4.0-beta.1', zh: 'v0.4.0-beta.1' } },
      { label: { en: 'Network', zh: '网络依赖' }, value: { en: 'None during study', zh: '学习时完全离线' } },
      { label: { en: 'Interaction', zh: '交互' }, value: { en: 'Keyboard-first TUI', zh: '纯键盘 TUI' } },
    ],
    why: [
      {
        en: 'I already spend most of the day inside a terminal. Keeping a five-word review window one keystroke away turned English practice into a calm, frictionless habit.',
        zh: '我本来一天绝大多数时间都在终端里。把五词一组的复习窗口放在顺手敲一下命令就能打开的地方，比任何打卡激励都管用。',
      },
    ],
    highlights: [
      {
        en: 'Compact five-word learning view with keyboard navigation, hiding mastered words and scheduling spaced review.',
        zh: '克制的五词视图，纯键盘切换、自动隐藏已掌握词条并按间隔召回复习。',
      },
      {
        en: 'Packaged standalone Apple Silicon release with explicit install, backup, rollback, and uninstall documentation.',
        zh: '提供 Apple Silicon 独立打包发行版，并附清晰的 install / backup / rollback / uninstall 文档。',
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
      { label: { en: 'Website', zh: '项目官网' }, shortLabel: { en: 'Website', zh: '官网' }, href: 'https://sideword.vercel.app/', kind: 'web', external: true },
      { label: { en: 'GitHub repository', zh: 'GitHub 仓库' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/shanezchang/sideword', kind: 'github', external: true },
    ],
  },
  {
    slug: 'sayly',
    name: { en: 'Sayly', zh: 'Sayly' },
    logo: { src: '/assets/brands/sayly.svg', mode: 'bleed' },
    tagline: {
      en: 'Describe a situation, get the English a native speaker actually says',
      zh: '描述一个生活或工作场景，返回母语者真正会说的地道英文',
    },
    teaser: {
      en: 'Dictionaries translate words, not awkward moments. Sayly wraps your existing local Claude CLI so you get idiomatic phrasing with zero extra API keys.',
      zh: '词典只翻单个词，不翻具体语境。直接复用本机已登录 CLI，无需额外 API Key 就能拿到不带教科书腔的说法。',
    },
    summary: {
      en: 'Companion tool to Sideword and Duologue. Next.js 16 frontend over a FastAPI backend that invokes your local Claude CLI via subprocess — reusing an existing subscription with no extra API key.',
      zh: '与 Sideword、Duologue 同属个人英语小工具。Next.js 16 前端配 FastAPI 后端，通过子进程调用本机 Claude CLI，直接复用已有订阅、无需额外 API Key，并附简短中文用法提示。',
    },
    category: 'ai',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'Open Source', zh: '开源' },
    stack: ['Next.js 16', 'TypeScript', 'FastAPI', 'Claude CLI'],
    role: { en: 'Creator & sole maintainer', zh: '作者与唯一维护者' },
    proof: {
      en: 'Zero API key setup · subprocess wrapper over local coding-agent subscription',
      zh: '免配 API Key · 子进程复用本地订阅 CLI',
    },
    specs: [
      { label: { en: 'Frontend', zh: '前端' }, value: { en: 'Next.js 16 + Tailwind 4', zh: 'Next.js 16 + Tailwind 4' } },
      { label: { en: 'Backend', zh: '后端' }, value: { en: 'FastAPI + uv', zh: 'FastAPI + uv' } },
      { label: { en: 'Model billing', zh: '模型调用' }, value: { en: 'Local CLI subscription', zh: '复用本地 CLI 订阅' } },
    ],
    why: [
      {
        en: 'Dictionaries translate words, not awkward social situations. Sayly takes a plain description of the moment and returns phrasing that does not sound like a textbook.',
        zh: '词典只翻单个词，不翻具体语境。Sayly 接受一句普通的中文场景描述，吐出母语者真会脱口而出的说法，而不是教科书腔。',
      },
    ],
    highlights: [
      {
        en: 'Reuses a local authenticated CLI over subprocess instead of provisioning separate API billing for a tiny personal app.',
        zh: '为轻量个人工具省略单独申请 API 计费的麻烦，直接通过 subprocess 复用本机已登录 CLI。',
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
      en: 'Source-built watchOS app for browsing and displaying Apple Watch faces',
      zh: '开源 watchOS 表盘浏览与全屏显示应用',
    },
    teaser: {
      en: 'A weekend curiosity project in Objective-C and Xcode — exploring how watchOS renders built-in watch faces, with clean preview, switching, and persisted selection.',
      zh: '一次周末 Objective-C 好奇心实验：深入 watchOS 系统渲染器，在手表上分类浏览、切换并记住内置表盘样式。',
    },
    summary: {
      en: 'A weekend curiosity project in Objective-C and Xcode: renders built-in watchOS faces through the system renderer with categories, preview, switching, and persisted selection on Apple Watch.',
      zh: '一次周末好奇心实验（Objective-C + Xcode）：通过 watchOS 系统渲染器呈现设备内置表盘样式，提供分类、预览、切换，并在手表上记住所选样式。',
    },
    category: 'systems',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'Source-built · Open Source', zh: '源码构建 · 开源' },
    stack: ['Objective-C', 'watchOS', 'Xcode'],
    role: { en: 'Creator', zh: '作者' },
    proof: {
      en: 'Source-built watchOS companion with simulator and device install documentation',
      zh: '含完整模拟器与真机安装文档的开源 watchOS 应用',
    },
    specs: [
      { label: { en: 'Language', zh: '语言' }, value: { en: 'Objective-C', zh: 'Objective-C' } },
      { label: { en: 'Platform', zh: '平台' }, value: { en: 'watchOS', zh: 'watchOS' } },
      { label: { en: 'Updated', zh: '更新' }, value: { en: '2026-11-19', zh: '2026-11-19' } },
    ],
    why: [
      {
        en: 'Occasionally stepping outside Python and backend systems to inspect how Apple renders a watch face keeps engineering fun.',
        zh: '偶尔跳出 Python 和后端，钻进 watchOS 看看系统怎么渲染一块表盘，能让写代码这件事一直保持好玩。',
      },
    ],
    highlights: [
      {
        en: 'Includes reproducible xcodebuild simulator commands and an agent skill file describing the physical Apple Watch install flow.',
        zh: '附带可复现的 xcodebuild 模拟器构建命令，以及描述真机安装步骤的 Agent Skill 文件。',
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
    slug: 'lessie-developer-surfaces',
    name: { en: 'Lessie CLI, MCP & Skill', zh: 'Lessie CLI / MCP / Skill' },
    logo: { src: '/assets/brands/lessie.svg', mode: 'mono' },
    tagline: {
      en: 'Lessie AI packaged for terminals, Claude Desktop, and coding agents',
      zh: '把 Lessie AI 找人能力封装为终端 CLI、MCP Server 与 Skill',
    },
    teaser: {
      en: 'One production people-search agent shipped straight into the places developers already live — prebuilt CLI binaries, an MCP server, and an agent skill.',
      zh: '把同一套生产级找人 Agent 能力直接送进开发者每天停驻的地方：跨端 CLI、MCP Server 与 Agent Skill。',
    },
    summary: {
      en: 'Shipped the developer-facing surfaces for Lessie AI so both humans and coding agents can run people search and enrichment directly: @lessie/cli (prebuilt macOS/Linux/Windows binaries), @lessie/mcp-server, and lessie-skill.',
      zh: '为 Lessie AI 封装面向开发者与编程助手的三种分发形态：@lessie/cli（含三端预编译二进制）、@lessie/mcp-server（适配 Claude Desktop）与 lessie-skill（适配 Claude Code / Codex）。',
    },
    category: 'ai',
    homeCard: 'tool',
    year: '2026',
    status: { en: 'Published on npm & GitHub', zh: '已发布 npm 与 GitHub' },
    stack: ['TypeScript', 'Node.js', 'MCP', 'Python', 'CLI'],
    role: { en: 'Core engineer · Superlinear', zh: '核心研发 · 超线性科技' },
    proof: {
      en: '@lessie/cli 5,242 downloads (14 releases) · @lessie/mcp-server 2,525 · lessie-skill 36 stars',
      zh: '@lessie/cli 5,242 次下载（14 版）· @lessie/mcp-server 2,525 次 · lessie-skill 36 Stars',
    },
    specs: [
      { label: { en: '@lessie/cli', zh: '@lessie/cli' }, value: { en: 'v0.11.0 · 14 releases', zh: 'v0.11.0 · 14 个版本' } },
      { label: { en: '@lessie/mcp-server', zh: '@lessie/mcp-server' }, value: { en: 'v0.1.4 · 11 releases', zh: 'v0.1.4 · 11 个版本' } },
      { label: { en: 'lessie-skill', zh: 'lessie-skill' }, value: { en: '36 GitHub stars', zh: '36 GitHub Stars' } },
    ],
    why: [
      {
        en: 'Users increasingly work inside terminals and coding agents rather than switching to a browser tab. Packaging the same backend as a CLI, MCP server, and agent skill removes the copy-paste boundary.',
        zh: '越来越多用户直接待在终端和编程助手里工作，而不是切去浏览器。把同一套后端同时封装为 CLI、MCP 与 Skill，消除了来回复制粘贴的割裂感。',
      },
    ],
    highlights: [
      {
        en: 'Natural-language-first find-people interface with cost-aware help text and docstrings, plus email unlock subcommands.',
        zh: '自然语言优先的找人入口，配套成本感知的 HELP 与 docstring，以及邮箱解锁子命令。',
      },
      {
        en: 'Prebuilt binaries across macOS, Linux, and Windows shipped across 14 npm releases starting 2026-03-28.',
        zh: '自 2026-03-28 起发布 14 个 npm 版本，提供 macOS / Linux / Windows 预编译二进制。',
      },
    ],
    caveat: {
      en: 'npm download totals cover 2025-06-19 to 2026-12-19 and include CI runners and registry mirrors.',
      zh: 'npm 下载量统计窗口为 2025-06-19 至 2026-12-19，包含 CI 与镜像拉取。',
    },
    links: [
      { label: { en: '@lessie/cli on npm', zh: '@lessie/cli (npm)' }, shortLabel: { en: 'npm', zh: 'npm' }, href: 'https://www.npmjs.com/package/@lessie/cli', kind: 'npm', external: true },
      { label: { en: '@lessie/mcp-server', zh: '@lessie/mcp-server' }, href: 'https://www.npmjs.com/package/@lessie/mcp-server', kind: 'npm', external: true },
      { label: { en: 'lessie-skill on GitHub', zh: 'lessie-skill' }, shortLabel: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/LessieAI/lessie-skill', kind: 'github', external: true },
    ],
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
