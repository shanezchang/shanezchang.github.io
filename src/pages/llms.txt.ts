import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { projects } from '../data/projects';
import { SITE_EMAIL, SITE_ORIGIN } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('writing')).sort((a, b) => b.data.date.localeCompare(a.data.date));
  const enPosts = posts.filter((p) => p.data.lang === 'en');
  const zhPosts = posts.filter((p) => p.data.lang === 'zh');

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
    `- RSS: ${SITE_ORIGIN}/rss.xml`,
    '',
    '## Research',
    '',
    '- [PeopleSearchBench](https://aclanthology.org/2026.emnlp-industry.66/): Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification — EMNLP 2026 Industry Track (ACL Anthology 2026.emnlp-industry.66, arXiv:2603.27476), co-author.',
    '- [Unshill](https://github.com/shanezchang/unshill): Auditing and Defending LLM Market Intelligence Against Undisclosed Astroturfing on Reddit — Preprint v3.0 (2026), sole author. Live demo: https://unshill-web.pages.dev',
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name.en}](${SITE_ORIGIN}/projects/${p.slug}/): ${p.tagline.en} (${p.status.en})`),
    '',
    '## Writing (English)',
    '',
    ...enPosts.map((p) => `- [${p.data.title}](${SITE_ORIGIN}/writing/${p.data.slug}/) (${p.data.date}): ${p.data.summary}`),
    '',
    '## Writing (Chinese)',
    '',
    ...zhPosts.map((p) => `- [${p.data.title}](${SITE_ORIGIN}/cn/writing/${p.data.slug}/) (${p.data.date}): ${p.data.summary}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
