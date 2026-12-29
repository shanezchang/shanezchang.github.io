/**
 * Resume data — English (`en`) and Chinese (`zh`) share the same `ResumeData` shape.
 *
 * Highlight rule for `strengths`:
 *   `highlight: true` is reserved for items that map to the *current* primary line
 *   of work (right now: AI Agent / Multi-Agent / LangChain ecosystem). Everything
 *   else stays unhighlighted, even if it's a deep skill — Java is real, but it's
 *   not the current focus, so it does not get the visual emphasis. When you change
 *   primary lines later, sweep this rule rather than spot-toggling tags.
 */

export interface ProjectLink {
  /** Short user-facing label (e.g. 'lessie.ai', 'GitHub', 'arXiv'). */
  label: string;
  url: string;
}

export interface ExperienceProject {
  name: string;
  /** External resources for this project (website, repo, paper, demo, …). */
  links?: ProjectLink[];
  details: string[];
}

export interface ExperienceEntry {
  company: string;
  /** Company website; when set, the company name renders as a clickable link. */
  companyUrl?: string;
  companyLogo?: string;
  /** Set to true for monochrome dark logos that need inversion in dark mode. */
  monoLogo?: boolean;
  role: string;
  date: string;
  /** Org unit within the company (e.g. "CSIG · Security Product Dept. II"). Optional; only rendered when set. */
  department?: string;
  /** Two-sentence context: company scale/credibility + personal remit. */
  overview?: string;
  /** Tech / capability tags that span the whole tenure at this company. */
  tags: string[];
  /** One or more projects shipped at this company, listed in importance order. */
  projects: ExperienceProject[];
}

export interface StrengthCategory {
  label: string;
  tags: { text: string; highlight?: boolean }[];
}

export interface ResumeContact {
  type: 'email' | 'phone' | 'linkedin' | 'github';
  /** For social types: handle only (e.g. 'shanezchang'); URL is constructed in the view. */
  value: string;
}

/**
 * One numbered "highlight": a strength claim backed by concrete evidence
 * pointing at the experience timeline. Keeps the resume's claim density honest.
 */
export interface Highlight {
  /** Rendered only when true. Keep exactly three featured per language — the
   *  three that match the roles currently being targeted (now: AI / Agent
   *  engineering). Unfeatured entries stay as a bench for future retargeting. */
  featured?: boolean;
  /** Short, scannable title (e.g. "Learning Agility"). */
  title: string;
  /** One-line statement of what this strength looks like in practice. */
  tagline: string;
  /** Evidence bullets, each pointing at a concrete project / metric. */
  evidence: string[];
}

/**
 * A paper or open-source artifact that deserves its own section. Job-search
 * rule: peer-reviewed / open work is surfaced as a top-level section, never
 * buried inside one employer's project list.
 */
export interface Publication {
  title: string;
  /** Where it landed — a venue for papers, the distribution channel for code. */
  venue?: string;
  /** Role stated plainly — authorship position, or contribution to a repo. */
  authorship?: string;
  summary: string;
  links?: ProjectLink[];
}

export interface ResumeData {
  name: string;
  /** Short factoids rendered first in the hero strip (e.g. years of experience). */
  meta: string[];
  /** One-paragraph positioning statement: who I am, what I do now, what backs it. */
  summary: string;
  /** Structured contacts rendered with mail/phone icons. */
  contacts: ResumeContact[];
  education: {
    school: string;
    schoolLogo: string;
    college: string;
    /** Specific major within the college (e.g. "Mathematics and Applied Mathematics"). */
    major?: string;
    degree: string;
    date: string;
  };
  sectionTitles: {
    education: string;
    experience: string;
    strengths: string;
    highlights: string;
    publications: string;
  };
  experience: ExperienceEntry[];
  /**
   * `strengths` and `highlights` are RETAINED BUT NOT RENDERED. The resume is
   * deliberately plain: hero → experience → publications → education. The tech
   * keywords they used to carry already live on each experience entry's `tags`.
   * Kept as a bench for retargeting (LinkedIn skills, JD-tailored variants);
   * restore the sections in ResumeBody.astro to bring them back.
   */
  strengths: StrengthCategory[];
  /** Optional evidence-backed strength signals; rendered between Strengths and Experience. */
  highlights?: Highlight[];
  /** Papers / open-source artifacts, rendered as their own section. */
  publications?: Publication[];
}

export const en: ResumeData = {
  name: 'Shane Chang',
  meta: ['4 Years Experience'],
  summary:
    'AI Agent engineer with end-to-end depth across backend, data systems, and production agents. At Superlinear I lead hiCreator\'s platform-wide MCP transformation, post-contract payout workflows, and internal eval platform (Hi Agent Lab), alongside Lessie AI\'s multi-agent core. Co-author of PeopleSearchBench (EMNLP 2026) and solo author of Unshill. Previously: WMS at Yangteng; data & risk at Tencent.',
  contacts: [
    { type: 'email', value: 'shane.z.chang@gmail.com' },
    { type: 'phone', value: '185-5557-3888' },
    { type: 'linkedin', value: 'shanezchang' },
    { type: 'github', value: 'shanezchang' },
  ],
  education: {
    school: 'Shenzhen University',
    schoolLogo: '/assets/szu-logo.png',
    college: 'School of Mathematical Sciences',
    major: 'Mathematics and Applied Mathematics',
    degree: "Bachelor's",
    date: '2018 - 2022',
  },
  sectionTitles: {
    education: 'Education',
    experience: 'Experience',
    strengths: 'Strengths',
    highlights: 'Highlights',
    publications: 'Open Source & Publications',
  },
  experience: [
    {
      company: 'Superlinear Technology Pte. Ltd.',
      companyLogo: '/assets/superlinear-logo.svg',
      monoLogo: true,
      role: 'AI Agent Engineer',
      date: 'May 2025 - Present',
      department: 'R&D Team',
      overview:
        'Singapore-headquartered AI Agent startup behind hiCreator (creator marketing) and Lessie AI (people search), backed by VCs including Alpha Startups with EMNLP 2026 Industry Track research. As a core R&D engineer, I lead hiCreator\'s platform MCP rollout, post-contract fulfillment & payouts, internal eval/observability (Hi Agent Lab), and Lessie AI\'s multi-agent architecture.',
      tags: ['LangGraph', 'LangChain', 'Multi-Agent', 'MCP', 'OAuth 2.1', 'Payment Workflows', 'Agent Evaluation', 'Context Engineering', 'Multica'],
      projects: [
        {
          name: 'hiCreator — Platform MCP Transformation & Fulfillment Workflows',
          links: [
            { label: 'hicreator.ai', url: 'https://hicreator.ai/' },
            { label: 'hicreator-agent', url: 'https://github.com/Archivev/hicreator-agent' },
          ],
          details: [
            'Led the company-wide MCP rollout (288 live tools, OAuth 2.1 multi-workspace auth, read-only financial guardrails), turning full web workflows into agent-ready capabilities via the zero-dependency hicreator-agent CLI for Codex, Claude Code, and Cursor',
            'Owned post-contract state machines from deliverable review and sample shipping to multi-currency Airwallex / PayPal payouts, unifying cross-repo currency precision and backing changes with a local payment test sandbox',
            'Built bidirectional CRM sync and operational guardrails across contract fulfillment so finance and ops teams track payout status without manual reconciliation',
          ],
        },
        {
          name: 'Hi Agent Lab & PeopleSearchBench — Evaluation & Observability',
          details: [
            'Built Hi Agent Lab, the internal experimentation and monitoring platform with 11 live dashboards (payout health, MCP latency), a 29-tool read-only diagnostic MCP for agent self-triage, and automated 5-scenario LLM-judge evaluation',
            'Co-built PeopleSearchBench from zero: designed Criteria-Grounded Verification — decomposing open-world queries into independently verifiable criteria against external web sources, reaching Cohen\'s \u03ba = 0.84 against human annotators',
            'Wired evaluation into daily regression checks so agent quality became a repeatable metric rather than ad-hoc review — directly validating the tool-calling gains below',
          ],
        },
        {
          name: 'Lessie AI — Core People-Search Multi-Agent System',
          links: [{ label: 'lessie.ai', url: 'https://lessie.ai/' }],
          details: [
            'Led tool-calling optimization — restructuring tool organization, applying progressive disclosure to skill knowledge, and injecting runtime context via middleware — lifting KOL search tool-calling pass rate from 26% to 63%',
            'Architected the migration from procedural workflows to LangChain / LangGraph multi-agent collaboration across KOL outreach, B2B prospecting, and academic discovery, plus @lessie/cli, @lessie/mcp-server, and lessie-skill',
            'Shipped end-to-end B2B acquisition workflows across 50+ clients, connecting prospecting with multi-channel outreach and iterating on live customer feedback',
          ],
        },
        {
          name: 'Model Reliability & Multi-Cloud Routing',
          details: [
            'Own model evaluation and vendor failover routing across Claude, Gemini, GPT, and Chinese frontier models over GCP Vertex AI, AWS Bedrock, and OpenRouter, continuously rebalancing cost, latency, and quality',
            'Built model-level fallback on LangChain ReAct agents so a backup agent takes over in-flight tasks on timeout or API error, materially improving production stability',
          ],
        },
        {
          name: 'Internal R&D Productivity & Knowledge Agents',
          details: [
            'Built the team\'s internal agent platform on Multica (wiring Codex, Claude Code, and Hermes) to connect code management, deployment, log triage, and issue follow-up into one workflow',
            'Maintained an internal knowledge harness and Skill layer so engineers and new hires query and dispatch routine ops directly through agents instead of hunting across silos',
          ],
        },
      ],
    },
    {
      company: 'Shenzhen Yangteng Digital Technology Co., Ltd.',
      companyUrl: 'https://www.yangtenginnovation.com/',
      companyLogo: '/assets/yangteng-logo.svg',
      role: 'Backend Engineer',
      date: 'Aug 2023 - May 2025',
      department: 'IT Department',
      overview:
        'Leading China cross-border automotive aftermarket e-commerce company (A-Premium, Frankberg; multi-billion RMB annual revenue, 150K+ SKUs, ~200K m² overseas warehouses across 8 countries, backed by Tencent, Hillhouse, and Shunwei and preparing for IPO). As core backend engineer in IT, I led replacing open-source Odoo with an in-house WMS, picking-path optimization, German warehouse robotics integration, slow-SQL remediation, and Deloitte IPO audit compliance.',
      tags: ['SpringBoot', 'MyBatis', 'MySQL', 'Distributed Transactions', 'Floyd-Warshall', 'PDA', 'RBAC/ABAC'],
      projects: [
        {
          name: 'WMS Platform — Self-built Replacement for Odoo',
          details: [
            'Led the migration from Odoo, an open-source ERP, to a self-built WMS, grown to 30K+ daily operations; owned the data model and the full flow — inbound, putaway, cycle count, picking, shipping — with inventory consistency under distributed transactions',
            'Led the picking-path optimization engine on Floyd-Warshall across 5,000+ storage locations for millisecond scheduling, shortening average picking paths by 37%; also shipped the handheld PDA app frontline operators use daily',
            'Integrated third-party GPS-guided warehouse robotics at the German site, designing the cross-system scheduling layer between WMS and hardware to lift inbound and picking throughput',
          ],
        },
        {
          name: 'IPO Audit Compliance & Engineering Quality',
          details: [
            'Supported the company\'s Deloitte IPO audit: redesigned the RBAC + ABAC hybrid authorization model to meet GDPR, and implemented unified structured logging across inbound → outbound for audit-grade traceability',
            'Drove slow-SQL remediation against large warehousing tables (index misses, awkward business SQL), cutting slow queries by 80% and critical response time from 3.2s to 0.8s; set up SonarQube, CI/CD and branch conventions',
          ],
        },
      ],
    },
    {
      company: 'Tencent Technology (Shenzhen) Co., Ltd.',
      companyUrl: 'https://www.tencent.com/',
      companyLogo: '/assets/tencent-logo.avif',
      role: 'Backend / Data Engineer',
      date: 'Jul 2022 - Jul 2023',
      department: 'CSIG · Security Product Dept. II',
      overview:
        'Leading internet and cloud technology giant; CSIG Security Product Dept. II delivers internet-wide content safety and brand protection data products to government regulators, financial risk teams, and Tencent Cloud enterprise clients. As backend and data engineer, I built the 100M+/day ad-collection and legal-evidence pipeline, Trie-based financial fraud entity matching over 100M+ companies, and the Go backend for Tencent Cloud Brand Protection.',
      tags: ['Selenium', 'Airtest', 'MitmProxy', 'Kafka', 'K8s', 'Redis', 'Hive', 'PySpark', 'Go'],
      projects: [
        {
          name: 'Internet Ad Monitoring',
          details: [
            'Built the ad-collection backbone on Kafka + K8s dynamic scaling, ingesting tens of GB/hour and sustaining 100M+ daily records across web, app and Mini Program; also shipped the screenshot-evidence service (watermark + timestamp for legal admissibility) delivered to government regulators',
            'Built the mobile / Mini Program collection cluster: Airtest + ADB across 50+ concurrent devices with MitmProxy HTTPS decryption, automating VM restart, APK install, login persistence and WeChat account-pool scheduling — 500 app ads and 1,500 Mini Program ads per day',
            'Tuned a Redis Bloom filter over 100M+ daily unique URLs (m/n ≈ 14.4, k=10, sharded per source to stay under the 512MB per-key limit), holding false positives under 0.1%',
          ],
        },
        {
          name: 'Financial Risk Control & Brand Protection',
          details: [
            'Built an enterprise-entity matching service on a Trie over 100M+ company records, extracting entities from violation text in milliseconds and joining them to regulatory rules — lifting fraud lead detection from 50 to 2,000 records/day and valid-advertiser identification from 30% to 95%',
            'Owned big-data governance for financial sentiment monitoring (a complex DAG of SQL and PySpark on Tencent Cloud), and built the Go backend of Tencent Cloud Brand Protection, porting Mini Program ad monitoring into brand protection at ~50 effective infringement leads per brand per day',
          ],
        },
      ],
    },
  ],
  strengths: [
    {
      label: 'Industries',
      tags: [
        { text: 'AI Agents', highlight: true },
        { text: 'People Discovery' },
        { text: 'Cross-border Supply Chain' },
        { text: 'Internet Ad Monitoring' },
        { text: 'Financial Compliance' },
      ],
    },
    {
      label: 'AI Engineering',
      tags: [
        { text: 'Context Engineering', highlight: true },
        { text: 'Multi-Agent Systems', highlight: true },
        { text: 'AI Native', highlight: true },
        { text: 'Progressive Disclosure' },
        { text: 'Agent Reliability' },
        { text: 'Model Evaluation' },
        { text: 'Model Routing & Strategy' },
      ],
    },
    {
      label: 'Languages',
      tags: [
        { text: 'Python', highlight: true },
        { text: 'Java' },
        { text: 'Go' },
      ],
    },
    {
      label: 'Frameworks & Infra',
      tags: [
        { text: 'LangChain', highlight: true },
        { text: 'LangSmith', highlight: true },
        { text: 'LangGraph' },
        { text: 'ReAct' },
        { text: 'SpringBoot' },
        { text: 'SpringCloud' },
        { text: 'Kafka' },
        { text: 'K8s' },
        { text: 'Redis' },
        { text: 'Hive' },
      ],
    },
    {
      label: 'Work Style',
      tags: [
        { text: 'Team Collaboration', highlight: true },
        { text: 'Continuous Learning', highlight: true },
        { text: '0-to-1 Builder' },
        { text: 'Platform-First' },
        { text: 'Result-oriented' },
        { text: 'Self-driven' },
      ],
    },
  ],
  publications: [
    {
      title: 'PeopleSearchBench — the first open benchmark for AI people-search agents',
      venue: 'EMNLP 2026, Industry Track',
      authorship: 'Co-author; core engineer end-to-end',
      summary:
        'Introduces Criteria-Grounded Verification: decompose a query into independently checkable criteria and verify each against external sources instead of asking a model for a verdict \u2014 Cohen\'s \u03ba = 0.84 against human annotators across 119 multilingual queries.',
      links: [
        { label: 'arXiv', url: 'https://arxiv.org/abs/2603.27476' },
        { label: 'GitHub', url: 'https://github.com/LessieAI/people-search-bench' },
      ],
    },
    {
      title: 'Unshill — zero-LLM provenance defense against link-less RAG astroturfing',
      venue: 'Preprint v5.7 (2026) · MIT & Remote MCP',
      authorship: 'Sole author',
      summary:
        'Exposes URL-filter backfire on link-less wild Hacker News threads (46.9% → 57.3% shill rate, p = 0.0114) and ships a deterministic cross-thread provenance gate cutting wild hijacking 82.2% (86.7% clean Top-1) at 0.95 ms / $0 API across 3,504 RAG trials & 146k items.',
      links: [
        { label: 'PDF', url: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf' },
        { label: 'GitHub', url: 'https://github.com/shanezchang/unshill' },
        { label: 'Live Demo', url: 'https://unshill-web.pages.dev' },
      ],
    },
    {
      title: 'hiCreator & Lessie CLI / MCP / Skill — shipped developer surfaces',
      venue: 'npm & GitHub · hicreator-agent, @lessie/cli, @lessie/mcp-server, lessie-skill',
      summary:
        'Zero-dependency hicreator-agent CLI/Skill exposing hiCreator\'s 288-tool OAuth 2.1 remote MCP, alongside @lessie/cli (14 releases, cross-platform binaries), @lessie/mcp-server, and lessie-skill for Codex, Claude Code, and Cursor.',
      links: [
        { label: 'hicreator-agent', url: 'https://www.npmjs.com/package/hicreator-agent' },
        { label: '@lessie/cli', url: 'https://www.npmjs.com/package/@lessie/cli' },
        { label: '@lessie/mcp-server', url: 'https://www.npmjs.com/package/@lessie/mcp-server' },
        { label: 'lessie-skill', url: 'https://github.com/LessieAI/lessie-skill' },
      ],
    },
  ],
  highlights: [
    {
      title: 'Agent Engineering & Reliability',
      tagline: 'Multi-agent systems that hold up in production, not demos.',
      featured: true,
      evidence: [
        'Rebuilt Lessie AI from procedural workflow orchestration into a LangChain / LangGraph multi-agent system \u2014 the architecture the product runs on today',
        'Model-level fallback on ReAct agents: a backup agent takes over the in-flight task when a model times out or errors',
        'Own model evaluation and vendor routing across Claude, Gemini, GPT and Chinese frontier models over OpenRouter / Bedrock / Vertex, rebalanced on cost, latency and quality',
      ],
    },
    {
      title: 'Learning Agility',
      tagline: 'Three production backend languages and entirely new domains, each shipped within months of starting.',
      evidence: [
        'Java + SpringBoot at Yangteng → 30K-ops/day WMS shipped in 3 months by a 3-person team',
        'Picked up Go mid-tenure at Tencent for the Brand Protection backend',
        'Joined Superlinear in May 2025 and shipped a multi-agent migration on LangChain / LangGraph the same year',
      ],
    },
    {
      title: 'Algorithm-to-Production Fluency',
      featured: true,
      tagline: 'CS algorithms operationalized at production scale, not whiteboarded.',
      evidence: [
        'Floyd-Warshall picking-path engine across 5,000+ storage locations — sub-millisecond scheduling, average paths −37%',
        'Trie tree over 100M+ Tianyancha company names for real-time fraud-entity matching from violation text',
        'Redis Bloom-Filter URL dedup at m/n ≈ 14.4, k=10 — FPR under 0.1% on 100M+ daily entries',
      ],
    },
    {
      title: 'Platform & 0-to-1 Builder',
      featured: true,
      tagline: 'Default to building the floor, not just the room on top of it.',
      evidence: [
        'Built Yangteng\'s WMS from scratch to replace Odoo — 3-person team delivered in 3 months',
        'Stood up Superlinear\'s AI Infrastructure & Tooling Layer as a cross-product platform: model evaluation, vendor strategy, fallback, AI Native ops',
        'Authored an internal Skill platform powering team dashboards and KPI visibility',
      ],
    },
    {
      title: 'Engineering for Scale & Reliability',
      tagline: 'Production systems that don\'t fall over under pressure.',
      evidence: [
        'Sustained 100M+ daily ad records on Kafka + K8s with the Bloom Filter dedup layer',
        'Designed inventory consistency under distributed transactions across the WMS data flow',
        'Built model-level fallback on LangChain ReAct agents — backup agent takes over on model timeout or error',
      ],
    },
    {
      title: 'Multi-Language Backend Stack',
      tagline: 'Python, Java, Go — each in production, not just exposure.',
      evidence: [
        'Python: Tencent ad-collection backbone + Lessie multi-agent core',
        'Java + SpringBoot: Yangteng WMS + PDA + audit standardization',
        'Go: Tencent Cloud Brand Protection backend',
      ],
    },
    {
      title: 'Compliance-Grade Engineering',
      tagline: 'Work that has held up under external audit.',
      evidence: [
        'Tencent screenshot-evidence service with watermarks + timestamps, accepted as legal evidence by government regulators',
        'Yangteng RBAC + ABAC redesign passed Deloitte IPO audit and met GDPR',
        'Yangteng full-chain unified logging for audit-grade traceability across inbound, putaway, picking, count, and outbound',
      ],
    },
    {
      title: 'End-to-End Data → AI Pipeline',
      tagline: 'Whole-pipeline ownership: ingest → governance → model → product.',
      evidence: [
        'Tencent Financial Sentiment: data-canvas governance + Trie matching + fraud model + cloud delivery in one stack',
        'Lessie: model evaluation + vendor strategy + agent reliability + vertical product flows',
        '"AI Native" auto-detection and governance feel like a natural extension of the data work, not a buzzword',
      ],
    },
  ],
};

export const zh: ResumeData = {
  name: '张帅',
  meta: ['男 / 25岁', '4年工作经验'],
  summary:
    'AI Agent 研发工程师，具备后端、数据系统与生产级智能体全链路能力。现于超线性科技主导 hiCreator 全局 MCP 化转型、交付物审核与多币种支付履约、以及内部评测观测平台（Hi Agent Lab），同时负责 Lessie AI 多 Agent 核心架构。EMNLP 2026 论文 PeopleSearchBench 合著者、Unshill 独立作者；此前在扬腾自研仓储 WMS、在腾讯做亿级数据采集与风控。',
  contacts: [
    { type: 'email', value: 'shane.z.chang@gmail.com' },
    { type: 'phone', value: '185-5557-3888' },
    { type: 'linkedin', value: 'shanezchang' },
    { type: 'github', value: 'shanezchang' },
  ],
  education: {
    school: '深圳大学',
    schoolLogo: '/assets/szu-logo.png',
    college: '数学科学学院',
    major: '数学与应用数学',
    degree: '本科',
    date: '2018 - 2022',
  },
  sectionTitles: {
    education: '教育经历',
    experience: '工作经历',
    strengths: '个人优势',
    highlights: '亮点',
    publications: '开源与论文',
  },
  experience: [
    {
      company: '深圳超线性科技有限公司',
      companyLogo: '/assets/superlinear-logo.svg',
      monoLogo: true,
      role: 'AI Agent 研发工程师',
      date: '2025.05 - 至今',
      department: '研发组',
      overview:
        '总部位于新加坡的全球化 AI Agent 初创公司，打造达人营销平台 hiCreator 与 AI 找人引擎 Lessie AI（获阿尔法公社等机构投资，开源基准入选 EMNLP 2026 Industry Track）。作为核心研发，主导 hiCreator 全局 MCP 化、交付履约与放款链路、内部评测观测平台（Hi Agent Lab）及 Lessie AI 多 Agent 架构。',
      tags: ['LangGraph', 'LangChain', '多 Agent', 'MCP', 'OAuth 2.1', '支付履约', 'Agent 评测', '上下文工程', 'Multica'],
      projects: [
        {
          name: 'hiCreator —— 全局 MCP 化转型与支付履约链路',
          links: [
            { label: 'hicreator.ai', url: 'https://hicreator.ai/' },
            { label: 'hicreator-agent', url: 'https://github.com/Archivev/hicreator-agent' },
          ],
          details: [
            '主导公司级 MCP 化转型：将核心业务能力抽象为 288 个生产级工具（OAuth 2.1 多 Workspace 鉴权与财务只读安全边界），通过零依赖 hicreator-agent 接入 Codex、Claude Code 与 Cursor',
            '负责合同后交付物审核、样品物流与 Airwallex / PayPal 多币种放款全状态机，统一跨仓币种精度并搭建本地支付测试沙箱保障资金链路稳定',
            '打通履约状态与 CRM 双向同步及异常护栏，帮助运营与财务实时追踪放款进度、减少人工对账',
          ],
        },
        {
          name: 'Hi Agent Lab 与 PeopleSearchBench —— 评测与观测体系',
          details: [
            '自建内部实验观测平台 Hi Agent Lab：上线 11 张实时监控看板（放款健康度、MCP 延迟）、29 个只读诊断 MCP 工具供 Agent 自查，以及 5 场景自动化 LLM 评测流水线',
            '从 0 参与构建开源评测基准 PeopleSearchBench，提出判据拆分外部验证法（Criteria-Grounded Verification），在 119 条多语言查询上与人工标注一致性达 Cohen\'s \u03ba = 0.84',
            '将评测接入日常回归，让 Agent 效果成为可量化、可复现的工程指标，直接支撑下述工具调用优化',
          ],
        },
        {
          name: 'Lessie AI —— 找人多 Agent 核心系统',
          links: [{ label: 'lessie.ai', url: 'https://lessie.ai/' }],
          details: [
            '主导工具调用效果优化：重构工具组织、渐进式披露 Skill 知识并通过 middleware 注入运行时上下文，将 KOL 找人评测通过率从 26% 提升至 63%',
            '主导架构从流程编排演进至 LangChain / LangGraph 多 Agent 协作，覆盖 KOL 达人、科技 B 端与学术三条垂直搜索，并交付 @lessie/cli、@lessie/mcp-server 与 lessie-skill',
            '落地 B 端客户 AI 获客工作流，服务 50+ 家客户，打通寻源到多渠道触达并随一线反馈持续迭代',
          ],
        },
        {
          name: '模型可靠性与多云路由',
          details: [
            '负责 Claude、Gemini、GPT 与国产前沿模型的成本/延迟/效果评测，统筹 GCP Vertex AI、AWS Bedrock 与 OpenRouter 多云路由并随性价比动态调整',
            '基于 LangChain ReAct Agent 设计模型级兜底机制，模型超时或报错时由备用 Agent 自动接管任务，提升线上稳定性',
          ],
        },
        {
          name: '内部研发效能与知识 Agent 体系',
          details: [
            '基于 Multica 搭建内部 Agent 平台，接入 Codex、Claude Code 与 Hermes，串联代码管理、部署、日志排查与问题跟进',
            '持续维护内部知识库与 Skill 层，让团队成员与新人直接通过 Agent 查询与派活，缩短上手周期',
          ],
        },
      ],
    },
    {
      company: '深圳扬腾数智科技有限公司',
      companyUrl: 'https://www.yangtenginnovation.com/',
      companyLogo: '/assets/yangteng-logo.svg',
      role: '后端工程师',
      date: '2023.08 - 2025.05',
      department: 'IT 技术部',
      overview:
        '国内头部跨境汽配出海企业（旗下 A-Premium、Frankberg 等自有品牌，年营收数十亿元、15 万+ SKU、布局美德等 8 国近 20 万 m² 海外仓，获腾讯、高瓴、顺为等机构投资并推进上市）。担任 IT 技术部核心后端研发，主导从开源 Odoo 迁移至自建 WMS 仓储系统，负责拣货路径算法、德国仓机器人跨系统调度、慢 SQL 治理及德勤 IPO 审计合规改造。',
      tags: ['SpringBoot', 'MyBatis', 'MySQL', '分布式事务', 'Floyd-Warshall', 'PDA', 'RBAC/ABAC'],
      projects: [
        {
          name: 'WMS 仓储系统 — 自建替换 Odoo',
          details: [
            '主导从开源 ERP 系统 Odoo 到自建 WMS 的迁移，支撑日均 3 万+ 仓储操作；负责数据模型与采购入库、上架、盘点、拣货出库全链路，在分布式事务下保障库存一致性',
            '主导拣货路径优化引擎，基于 Floyd-Warshall 在 5000+ 库位下实现毫秒级调度，拣货路径平均缩短 37%；同时交付一线使用的手持 PDA 作业端',
            '对接德国站点的三方智能仓储机器人（GPS 导航），设计 WMS 与硬件之间的跨系统调度层，提升入库与拣货出库效率',
          ],
        },
        {
          name: '上市审计合规与工程质量',
          details: [
            '支持公司上市德勤审计：重构 RBAC + ABAC 混合鉴权模型满足 GDPR 合规，并落地覆盖入库到出库全环节的统一日志，提供审计级可追溯性',
            '主导慢 SQL 专项治理（大数据量、索引失效、业务语法不当），慢查询减少 80%，关键响应从 3.2s 降至 0.8s；搭建 SonarQube + CI/CD 与分支规范',
          ],
        },
      ],
    },
    {
      company: '腾讯科技（深圳）有限公司',
      companyUrl: 'https://www.tencent.com/',
      companyLogo: '/assets/tencent-logo.avif',
      role: '后端 / 数据开发',
      date: '2022.07 - 2023.07',
      department: 'CSIG · 安全产品二部',
      overview:
        '国内领先的互联网与云计算科技公司，云与智慧产业事业群（CSIG）安全产品线面向政府监管机构、金融风控及腾讯云企业客户交付全网内容安全与品牌保护数据产品。担任后端与数据研发，负责日均亿级全网广告采集与司法取证主链路、亿级企业实体匹配风控服务及腾讯云品牌保护 Go 后端建设。',
      tags: ['Selenium', 'Airtest', 'MitmProxy', 'Kafka', 'K8s', 'Redis', 'Hive', 'PySpark', 'Go'],
      projects: [
        {
          name: '互联网广告监测',
          details: [
            '搭建广告采集主链路（Kafka + K8s 动态扩容），承接每小时数十 GB 数据流，支撑日均 1 亿级广告数据采集，覆盖 Web、APP 与小程序多端；并交付落地页截图存证服务（水印 + 时间戳确保证据链法律效力），对接政府监管平台',
            '建设移动端 / 小程序采集集群：Airtest + ADB 50+ 设备并发 + MitmProxy 解密 HTTPS，自动化处理虚拟机重启、APK 安装、登录态与微信账号池调度，稳定输出 APP 广告 500 条/天、小程序 1500 条/天',
            '针对日均 1 亿+ 唯一 URL 调优 Redis 布隆过滤器（m/n ≈ 14.4、k=10，按数据源分片规避单 key 512MB 限制），误判率稳控 0.1% 以内',
          ],
        },
        {
          name: '金融风控与品牌保护',
          details: [
            '基于天眼查 1 亿+ 企业主体数据构建 Trie 匹配服务，从违规文本中毫秒级提取企业实体并与监管规则联动；金融传销线索检出从 50 条/天 提升至 2000 条/天，有效广告主体识别率从 30% 提升至 95%',
            '负责金融舆情大数据治理——由 SQL 与 PySpark 脚本构成的复杂数据画布与依赖编排，运行于腾讯云；并用 Go 开发维护腾讯云品牌保护平台后端，将小程序广告监测能力迁移至品牌保护场景，平均每品牌产出有效侵权线索 50 条/天',
          ],
        },
      ],
    },
  ],
  strengths: [
    {
      label: '行业经验',
      tags: [
        { text: 'AI Agent', highlight: true },
        { text: '找人 / People Discovery' },
        { text: '跨境供应链' },
        { text: '互联网广告监测' },
        { text: '金融合规' },
      ],
    },
    {
      label: 'AI 工程能力',
      tags: [
        { text: '上下文工程', highlight: true },
        { text: '多 Agent 协作架构', highlight: true },
        { text: 'AI Native', highlight: true },
        { text: '渐进式披露能力' },
        { text: 'Agent 兜底机制' },
        { text: '模型测评' },
        { text: '模型路由与策略' },
      ],
    },
    {
      label: '核心语言',
      tags: [
        { text: 'Python', highlight: true },
        { text: 'Java' },
        { text: 'Go' },
      ],
    },
    {
      label: '框架 & 中间件',
      tags: [
        { text: 'LangChain', highlight: true },
        { text: 'LangSmith', highlight: true },
        { text: 'LangGraph' },
        { text: 'ReAct' },
        { text: 'SpringBoot' },
        { text: 'SpringCloud' },
        { text: 'Kafka' },
        { text: 'K8s' },
        { text: 'Redis' },
        { text: 'Hive' },
      ],
    },
    {
      label: '工作风格',
      tags: [
        { text: '高效协作', highlight: true },
        { text: '持续学习', highlight: true },
        { text: '从 0 到 1 架构' },
        { text: '平台思维' },
        { text: '结果导向' },
        { text: '独立解决问题' },
      ],
    },
  ],
  publications: [
    {
      title: 'PeopleSearchBench —— 首个面向 AI 找人智能体的开源评测基准',
      venue: 'EMNLP 2026 Industry Track',
      authorship: '合著者；核心工程与评测主导',
      summary:
        '提出 Criteria-Grounded Verification：把一个查询拆成若干可独立核查的判据，逐条对外部信源验证，而不是让模型直接打分；在 119 条多语言查询上与人工标注的一致性达到 Cohen\'s \u03ba = 0.84。',
      links: [
        { label: 'arXiv', url: 'https://arxiv.org/abs/2603.27476' },
        { label: 'GitHub', url: 'https://github.com/LessieAI/people-search-bench' },
      ],
    },
    {
      title: 'Unshill —— 面向无外链 RAG 软广劫持的零 LLM 跨帖溯源防线',
      venue: '独立预印本 v5.7（2026）· MIT 与远程 MCP',
      authorship: '独立作者',
      summary:
        '在 3,504 次四家族 RAG 实测与 146k Hacker News 数据上揭示常规过滤反噬效应（46.9% → 57.3%，p = 0.0114），以 0.95 ms / $0 API 零 LLM 跨帖溯源削减野生劫持 82.2% 并守住 86.7% 纯净 Top-1 共识（3 人盲审校准 κ = 0.875）。',
      links: [
        { label: 'PDF', url: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf' },
        { label: 'GitHub', url: 'https://github.com/shanezchang/unshill' },
        { label: '在线演示', url: 'https://unshill-web.pages.dev' },
      ],
    },
    {
      title: 'hiCreator 与 Lessie CLI / MCP / Skill —— 已发布开发者入口',
      venue: 'npm & GitHub · hicreator-agent、@lessie/cli、@lessie/mcp-server、lessie-skill',
      summary:
        '零依赖 hicreator-agent 接入 hiCreator 288 工具 OAuth 2.1 远端 MCP，配合 @lessie/cli（14 个版本、三端预编译二进制）、@lessie/mcp-server 与 lessie-skill，覆盖 Codex、Claude Code 与 Cursor。',
      links: [
        { label: 'hicreator-agent', url: 'https://www.npmjs.com/package/hicreator-agent' },
        { label: '@lessie/cli', url: 'https://www.npmjs.com/package/@lessie/cli' },
        { label: '@lessie/mcp-server', url: 'https://www.npmjs.com/package/@lessie/mcp-server' },
        { label: 'lessie-skill', url: 'https://github.com/LessieAI/lessie-skill' },
      ],
    },
  ],
  highlights: [
    {
      title: 'Agent 工程与可靠性',
      tagline: '能在生产环境里活下来的多智能体系统，不是 demo。',
      featured: true,
      evidence: [
        '把 Lessie AI 的核心从流程编排重构为 LangChain / LangGraph 多智能体架构，是产品现在运行的底层',
        'ReAct agent 的模型级 fallback：模型超时或报错时，备用 agent 自动接管进行中的任务',
        '负责模型评测与供应商路由 \u2014\u2014 Claude / Gemini / GPT 与国产前沿模型，经 OpenRouter / Bedrock / Vertex 按成本、延迟、质量持续调整',
      ],
    },
    {
      title: '快速学习与适配能力',
      tagline: '三门生产级后端语言、跨度极大的业务领域，每段都能在数月内交付。',
      evidence: [
        '扬腾 入职即上手 Java + SpringBoot，3 人团队 3 个月落地 30K+ 仓储日操作的 WMS',
        '腾讯任期内切换到 Go，承接腾讯云品牌保护后端',
        '2025 年 5 月加入超线性，同年内完成多 Agent 架构在 LangChain / LangGraph 上的迁移',
      ],
    },
    {
      title: '算法到工程的落地能力',
      featured: true,
      tagline: '把 CS 算法跑到生产规模，不是停在白板。',
      evidence: [
        'Floyd-Warshall 拣货路径引擎跨 5000+ 库位，毫秒级调度、路径平均缩短 37%',
        '基于 1 亿+ 天眼查企业主体的 Trie 前缀树，毫秒级从违规文本中匹配企业实体',
        'Redis 布隆过滤器（m/n ≈ 14.4、k=10）在日均 1 亿+ URL 流量下将误判率稳控 0.1% 以内',
      ],
    },
    {
      title: '平台型 0-to-1 builder',
      featured: true,
      tagline: '更倾向于建"地板"，而不是只盖上面的房间。',
      evidence: [
        '扬腾 WMS 从 0 自建替代 Odoo，3 人团队 3 个月上线',
        '在超线性 把 AI 基础设施与工具层独立出来作为跨产品平台（模型测评 / 供应商策略 / 兜底 / AI Native）',
        '搭建并维护内部 Skill 平台，支撑团队数据看板与 KPI 可视化',
      ],
    },
    {
      title: '面向规模与可靠性的工程能力',
      tagline: '能在压力下稳住的生产系统。',
      evidence: [
        'Kafka + K8s + 布隆过滤器去重，日均 1 亿+ 广告数据稳定运行',
        'WMS 全链路在分布式事务下保障库存一致性',
        'LangChain ReAct Agent 的模型兜底层——超时 / 报错时备用 Agent 自动接替',
      ],
    },
    {
      title: '多语言后端实战栈',
      tagline: 'Python / Java / Go——都跑过生产，不是"听说过"。',
      evidence: [
        'Python：腾讯广告采集主链路 + Lessie 多 Agent 核心',
        'Java + SpringBoot：扬腾 WMS + PDA + 审计标准化',
        'Go：腾讯云品牌保护后端',
      ],
    },
    {
      title: '可经受审计的工程审美',
      tagline: '做的事经得住外部第三方审查。',
      evidence: [
        '腾讯截图存证服务带水印与时间戳，作为法律证据交付政府监管平台',
        '扬腾 RBAC + ABAC 重构通过德勤上市审计，满足 GDPR',
        '扬腾 全环节统一日志治理（入库 / 上架 / 拣货 / 盘点 / 出库），审计级可追溯',
      ],
    },
    {
      title: '从数据到 AI 的端到端思路',
      tagline: '整条 pipeline 的 ownership：接入 → 治理 → 模型 → 产品。',
      evidence: [
        '腾讯金融舆情：大数据画布治理 + Trie 匹配 + 传销模型 + 腾讯云交付，在同一套体系里跑通',
        'Lessie：模型测评 + 供应商策略 + Agent 兜底 + 垂直场景产品化',
        '让 "AI Native 自动诊断 / 治理" 成为数据工程的自然延伸，而不是 buzzword',
      ],
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────────
 * One-page variant — the version you actually send.
 *
 * An editorial rewrite of the full resume above, not a filtered view of it:
 * merge, cut, lead with the number. The full resume stays the archive; this is
 * the pitch. When a fact changes, update both.
 *
 * Narrative arc the page is built around (so the three jobs read as one path,
 * not three unrelated stints): data & backend at Tencent → backend systems at
 * Yangteng → AI Agent at Superlinear. Each job's `scope` line carries that arc.
 *
 * `**text**` inside a bullet renders bold — the lead-in, plus at most one
 * number per bullet a reader must not miss.
 * ────────────────────────────────────────────────────────────────────────── */

export interface OnePageProject {
  name: string;
  /** Tech actually used on this project, in this period — not a global skills list. */
  stack: string;
  bullets: string[];
}

export interface OnePageResume {
  name: string;
  meta: string[];
  contacts: { label: string; href?: string; icon?: 'mail' | 'phone' | 'linkedin' | 'github' }[];
  /** Profile paragraph: identity → capability → current remit → earlier depth. */
  summary: string;
  sectionTitles: { summary: string; education: string; openSource: string; experience: string };
  education: { school: string; logo: string; detail: string; date: string };
  openSource: {
    title: string;
    inline?: string;
    meta?: string;
    detail?: string;
    links: ProjectLink[];
  }[];
  experience: {
    company: string;
    logo?: string;
    mono?: boolean;
    role: string;
    date: string;
    /** Company-level stack, for roles described with flat bullets. */
    stack?: string;
    /** Existing business-context line, shared by HTML and plain-text exports. */
    scope?: string;
    /** Flat bullets — used by earlier roles. */
    bullets?: string[];
    /** Project breakdown — used where depth matters (the current role). */
    projects?: OnePageProject[];
  }[];
}

export const zhOnePage: OnePageResume = {
  name: '张帅',
  meta: ['男 / 25岁', '4 年工作经验', '深圳'],
  contacts: [
    { icon: 'mail', label: 'shane.z.chang@gmail.com', href: 'mailto:shane.z.chang@gmail.com' },
    { icon: 'phone', label: '185-5557-3888' },
    { icon: 'linkedin', label: 'LinkedIn · shanezchang', href: 'https://www.linkedin.com/in/shanezchang/' },
    { icon: 'github', label: 'GitHub · shanezchang', href: 'https://github.com/shanezchang' },
  ],
  summary:
    'AI Agent 研发工程师，具备后端、数据系统与生产智能体全链路能力。现于超线性科技主导 hiCreator 全局 MCP、支付履约与内部评测平台，及 Lessie AI 多 Agent 核心（EMNLP 2026 合著者）；此前在扬腾自研 WMS、在腾讯做亿级采集与风控。',
  sectionTitles: { summary: '个人简介', education: '教育经历', openSource: '开源与论文', experience: '工作经历' },
  education: {
    school: '深圳大学',
    logo: '/assets/szu-logo.png',
    detail: '数学与应用数学 · 本科',
    date: '2018 – 2022',
  },
  openSource: [
    {
      title: 'PeopleSearchBench',
      inline: '首个 AI 找人智能体开源评测基准',
      meta: 'EMNLP 2026 Industry Track · 合著者',
      links: [
        { label: 'arXiv', url: 'https://arxiv.org/abs/2603.27476' },
        { label: 'GitHub', url: 'https://github.com/LessieAI/people-search-bench' },
      ],
    },
    {
      title: 'Unshill',
      inline: '零 LLM 反水军溯源防线（0.95 ms，劫持 −82.2%）',
      meta: '预印本 v5.7 · 独立作者',
      links: [
        { label: 'PDF', url: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf' },
        { label: 'GitHub', url: 'https://github.com/shanezchang/unshill' },
      ],
    },
    {
      title: 'hicreator-agent · @lessie/cli · lessie-skill',
      inline: '288 工具 MCP / CLI / Skill 入口',
      meta: 'npm',
      links: [
        { label: 'npm', url: 'https://www.npmjs.com/package/hicreator-agent' },
        { label: 'Skill', url: 'https://github.com/LessieAI/lessie-skill' },
      ],
    },
  ],
  experience: [
    {
      company: '深圳超线性科技有限公司',
      logo: '/assets/superlinear-logo.svg',
      mono: true,
      role: 'AI Agent 研发工程师 · 研发组',
      date: '2025.05 – 至今',
      scope:
        '新加坡全球化 AI Agent 初创公司（hiCreator / Lessie AI，获阿尔法公社等投资，EMNLP 2026 录用）。核心研发：主导 hiCreator 全局 MCP 化、交付放款与内部评测平台，及 Lessie AI 多 Agent 架构。',
      projects: [
        {
          name: 'hiCreator — 全局 MCP 化与支付履约',
          stack: 'Streamable HTTP MCP、OAuth 2.1、支付状态机、Airwallex / PayPal、PostgreSQL',
          bullets: [
            '主导全局 MCP 化转型，上线 **288 个生产工具**（OAuth 2.1 与财务只读边界），经 [hiCreator](https://hicreator.ai/) MCP 接入主流 AI 客户端',
            '负责交付物审核、样品物流与 **Airwallex / PayPal** 多币种放款全链路，配本地支付沙箱保障资金稳定',
          ],
        },
        {
          name: 'Hi Agent Lab & PeopleSearchBench — 评测与观测',
          stack: 'PostgreSQL、实时看板、诊断 MCP、Criteria-Grounded Verification',
          bullets: [
            '自建内部实验平台 Hi Agent Lab：**11 张实时看板**（放款/MCP 延迟）、**29 工具**只读诊断 MCP 及 5 场景自动评测',
            '共建开源评测基准 PeopleSearchBench，以判据拆分外部验证法达成 **κ = 0.84**，接入日常回归量化效果',
          ],
        },
        {
          name: 'Lessie AI — 多 Agent 核心与 B 端交付',
          stack: 'Python、LangGraph、Tool Calling、上下文工程、GCP Vertex AI / Bedrock / OpenRouter',
          bullets: [
            '主导 LangGraph 多 Agent 架构与工具调用优化（通过率 **26% → 63%**），统筹多云路由兜底并交付 **50+** B 端客户工作流',
          ],
        },
        {
          name: '内部研发效能 Agent',
          stack: 'Multica、Codex、Claude Code、Hermes、Skill、知识库',
          bullets: [
            '基于 Multica 接入 Codex / Claude Code / Hermes 串联代码、部署与日志排查，配合知识库缩短新人上手周期',
          ],
        },
      ],
    },
    {
      company: '深圳扬腾数智科技有限公司',
      logo: '/assets/yangteng-logo.svg',
      role: '后端工程师 · IT 技术部',
      date: '2023.08 – 2025.05',
      scope:
        '国内头部跨境汽配出海企业（A-Premium 等品牌，年营收数十亿、15 万+ SKU、8 国近 20 万 m² 海外仓，腾讯/高瓴/顺为投资并推进上市）。核心后端：主导自建 WMS 替掉 Odoo、拣货算法、德国仓机器人调度及德勤 IPO 合规改造。',
      stack: 'Java、SpringBoot、MyBatis、MySQL、分布式事务、Floyd-Warshall、RBAC / ABAC',
      bullets: [
        '**自研 WMS 与拣货算法**：主导从 [Odoo](https://www.odoo.com/) 迁移至自研 WMS，支撑日均 **3 万+** 作业并保分布式事务一致；Floyd-Warshall 覆 5000+ 库位，路径缩短 **37%**',
        '**海外机器人与 IPO 审计**：对接德国仓机器人跨系统调度；RBAC+ABAC 与全链路日志过德勤 IPO 审计，慢 SQL 治理使响应 **3.2s → 0.8s**',
      ],
    },
    {
      company: '腾讯科技（深圳）有限公司',
      logo: '/assets/tencent-logo.avif',
      role: '后端 / 数据开发 · CSIG 安全产品二部',
      date: '2022.07 – 2023.07',
      scope:
        '国内领先互联网与云计算科技公司，CSIG 安全产品线服务政府监管、金融风控与腾讯云企业品牌保护。后端与数据研发：负责日均亿级全网广告采集与司法取证主链路、亿级企业实体匹配风控及品牌保护 Go 后端建设。',
      stack: 'Python、Go、Kafka、K8s、Redis、Airtest、MitmProxy、PySpark、SQL',
      bullets: [
        '**违规广告采集与司法取证**：Kafka + K8s 日均采集 **1 亿+** 条（Airtest 50+ 并发抓移动端、布隆过滤去重），落地页水印时间戳证据链直供监管平台',
        '**金融风控与品牌保护**：Trie 关联 1 亿+ 企业主体，有效主体识别率 **30% → 95%**；用 Go 落到腾讯云品牌保护，日更可处置侵权线索',
      ],
    },
  ],
};

/** English one-page — same structure and claims as `zhOnePage`, written for an
 *  English reader rather than translated line by line. No age / gender. */
export const enOnePage: OnePageResume = {
  name: 'Shane Chang',
  meta: ['4 years of experience', 'Shenzhen, China'],
  contacts: [
    { icon: 'mail', label: 'shane.z.chang@gmail.com', href: 'mailto:shane.z.chang@gmail.com' },
    { icon: 'phone', label: '+86 185-5557-3888' },
    { icon: 'linkedin', label: 'shanezchang', href: 'https://www.linkedin.com/in/shanezchang/' },
    { icon: 'github', label: 'shanezchang', href: 'https://github.com/shanezchang' },
  ],
  summary:
    'AI Agent engineer across backend, data systems, and production agents. At Superlinear I lead hiCreator\'s MCP platform, payout workflows & Hi Agent Lab, plus Lessie AI\'s multi-agent core (EMNLP 2026 co-author); previously WMS at Yangteng and data/risk at Tencent.',
  sectionTitles: {
    summary: 'Summary',
    education: 'Education',
    openSource: 'Open Source & Publications',
    experience: 'Experience',
  },
  education: {
    school: 'Shenzhen University',
    logo: '/assets/szu-logo.png',
    detail: 'B.Sc. in Mathematics and Applied Mathematics',
    date: '2018 – 2022',
  },
  openSource: [
    {
      title: 'PeopleSearchBench',
      inline: 'people-search agent benchmark',
      meta: 'EMNLP 2026 (Industry) · Co-author',
      links: [
        { label: 'arXiv', url: 'https://arxiv.org/abs/2603.27476' },
        { label: 'GitHub', url: 'https://github.com/LessieAI/people-search-bench' },
      ],
    },
    {
      title: 'Unshill',
      inline: 'zero-LLM RAG provenance gate (−82.2%, 0.95 ms)',
      meta: 'Preprint v5.7 · Sole author',
      links: [
        { label: 'PDF', url: 'https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf' },
        { label: 'GitHub', url: 'https://github.com/shanezchang/unshill' },
      ],
    },
    {
      title: 'hicreator-agent · @lessie/cli · lessie-skill',
      inline: '288-tool MCP, CLI & Skill surfaces',
      meta: 'npm',
      links: [
        { label: 'npm', url: 'https://www.npmjs.com/package/hicreator-agent' },
        { label: 'Skill', url: 'https://github.com/LessieAI/lessie-skill' },
      ],
    },
  ],
  experience: [
    {
      company: 'Superlinear Technology Pte. Ltd.',
      logo: '/assets/superlinear-logo.svg',
      mono: true,
      role: 'AI Agent Engineer · R&D',
      date: 'May 2025 – Present',
      scope:
        'Singapore-HQ AI Agent startup (hiCreator & Lessie AI; VC-backed incl. Alpha Startups, EMNLP 2026 published). Core R&D: lead hiCreator MCP rollout, payout workflows & Hi Agent Lab, plus Lessie AI\'s multi-agent core.',
      projects: [
        {
          name: 'hiCreator — Platform MCP & Payment Fulfillment',
          stack: 'Streamable HTTP MCP, OAuth 2.1, Payment State Machines, Airwallex / PayPal, PostgreSQL',
          bullets: [
            'Led company-wide MCP rollout (**288 live tools**, OAuth 2.1 multi-workspace auth, read-only financial guardrails) via [hiCreator](https://hicreator.ai/) MCP & CLI',
            'Owned post-contract workflows from deliverable review and shipping to multi-currency **Airwallex / PayPal** payouts with a local payment sandbox',
          ],
        },
        {
          name: 'Hi Agent Lab & PeopleSearchBench — Eval & Observability',
          stack: 'PostgreSQL, Live Dashboards, Diagnostic MCP, Criteria-Grounded Verification',
          bullets: [
            'Built Hi Agent Lab: **11 live dashboards** (payout health, MCP latency), a **29-tool** read-only diagnostic MCP, and 5-scenario LLM-judge evals',
            'Co-built PeopleSearchBench with external per-criterion verification (**κ = 0.84** vs. humans), wired into daily regression gating',
          ],
        },
        {
          name: 'Lessie AI — Multi-Agent Core & B2B Delivery',
          stack: 'Python, LangGraph, Tool Calling, Context Engineering, GCP Vertex AI / Bedrock / OpenRouter',
          bullets: [
            'Architected LangGraph multi-agent core & tool-calling optimization (**26% → 63%** pass rate), multi-cloud failover, and workflows for **50+** B2B clients',
          ],
        },
        {
          name: 'Internal R&D Productivity Agents',
          stack: 'Multica, Codex, Claude Code, Hermes, Skills, knowledge base',
          bullets: [
            'Built Multica internal agent system (Codex / Claude Code / Hermes for code, deploys, logs) + knowledge harness shortening ramp-up',
          ],
        },
      ],
    },
    {
      company: 'Shenzhen Yangteng Digital Technology Co., Ltd.',
      logo: '/assets/yangteng-logo.svg',
      role: 'Backend Engineer · IT Department',
      date: 'Aug 2023 – May 2025',
      scope:
        'Leading cross-border auto-parts e-commerce company (A-Premium; multi-billion RMB revenue, 150K+ SKUs, ~200K m² warehouses across 8 countries, backed by Tencent/Hillhouse/Shunwei, pre-IPO). Core backend: led in-house WMS, picking engine, German robotics and IPO audit.',
      stack: 'Java, SpringBoot, MyBatis, MySQL, distributed transactions, Floyd-Warshall, RBAC / ABAC',
      bullets: [
        '**In-house WMS & picking engine**: migrated from [Odoo](https://www.odoo.com/) to a distributed-transaction WMS (**30K+** daily ops); Floyd-Warshall over 5,000+ slots cut paths **37%**',
        '**Robotics & IPO audit**: integrated German warehouse robots; RBAC + ABAC and audit logs passed Deloitte IPO audit; slow-SQL fixes cut latency **3.2s → 0.8s**',
      ],
    },
    {
      company: 'Tencent Technology (Shenzhen) Co., Ltd.',
      logo: '/assets/tencent-logo.avif',
      role: 'Backend / Data Engineer · CSIG',
      date: 'Jul 2022 – Jul 2023',
      scope:
        'Leading internet & cloud giant; CSIG Security delivers content-safety and brand-protection data products to regulators, risk teams and Tencent Cloud clients. Backend/data: owned 100M+/day ad capture & legal evidence, 100M+ entity fraud matching and Go Brand Protection.',
      stack: 'Python, Go, Kafka, K8s, Redis, Airtest, MitmProxy, PySpark, SQL',
      bullets: [
        '**Regulatory ad evidence**: Kafka + K8s collection (**100M+** records/day across web, app & Mini Program; 50+ Airtest devices, Bloom dedup) producing watermarked legal evidence',
        '**Risk & brand protection**: Trie matching over **100M+** companies lifted valid identification **30% → 95%**; shipped Go backend for Tencent Cloud Brand Protection',
      ],
    },
  ],
};
