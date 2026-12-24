import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { enOnePage } from '../data/resume';
import { SITE_EMAIL, SITE_ORIGIN } from '../data/site';

export const GET: APIRoute = async () => {
  const lines = [
    '# Shane Chang (张帅)',
    '',
    '> AI agent engineer at Superlinear (Lessie AI & hiCreator) in Shenzhen. Building multi-agent systems, MCP surfaces, open benchmarks, and local tools in Rust and Python.',
    '',
    `- Website (EN): ${SITE_ORIGIN}/`,
    `- Website (ZH): ${SITE_ORIGIN}/cn/`,
    `- Resume (EN): ${SITE_ORIGIN}/resume/en/`,
    `- Resume (ZH): ${SITE_ORIGIN}/resume/zh/`,
    `- GitHub: https://github.com/shanezchang`,
    `- X: https://x.com/shanezchang`,
    `- LinkedIn: https://www.linkedin.com/in/shanezchang/`,
    `- Email: ${SITE_EMAIL}`,
    '',
    '## Experience',
    '',
    ...enOnePage.experience.map(
      (job) => `- **${job.company}** — ${job.role} (${job.date}): ${job.scope ?? ''}`,
    ),
    `- **${enOnePage.education.school}** — ${enOnePage.education.detail} (${enOnePage.education.date})`,
    '',
    '## Research',
    '',
    '- [PeopleSearchBench](https://aclanthology.org/2026.emnlp-industry.66/): Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification — EMNLP 2026 Industry Track (ACL Anthology 2026.emnlp-industry.66, arXiv:2603.27476), co-author.',
    '- [Unshill](https://github.com/shanezchang/unshill): Defending Search-Augmented LLMs Against Link-less Astroturfing via Cross-Thread Behavioral Provenance — Preprint v5.7 (2026), sole author. PDF: https://github.com/shanezchang/unshill/blob/main/paper/Unshill_Preprint_v5.7.pdf · Live demo: https://unshill-web.pages.dev',
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name.en}](${SITE_ORIGIN}/projects/${p.slug}/): ${p.tagline.en} (${p.status.en})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
