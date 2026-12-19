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
    '> AI Agent engineer in Shenzhen. Focused on external verification, evaluation harnesses, minimal backend foundations, and quiet local developer tools.',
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
    '## Publication',
    '',
    '- [PeopleSearchBench](https://aclanthology.org/2026.emnlp-industry.66/): Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification — EMNLP 2026 Industry Track (ACL Anthology 2026.emnlp-industry.66, arXiv:2603.27476), corresponding author (4th of 13). First open benchmark for AI people-search agents.',
    '',
    '## Selected Projects',
    '',
    ...projects.map((p) => `- [${p.name.en}](${SITE_ORIGIN}/projects/${p.slug}/): ${p.tagline.en} (${p.status.en})`),
    '',
    '## Essays (English)',
    '',
    ...enPosts.map((p) => `- [${p.data.title}](${SITE_ORIGIN}/writing/${p.data.slug}/) (${p.data.date}): ${p.data.summary}`),
    '',
    '## Essays (Chinese)',
    '',
    ...zhPosts.map((p) => `- [${p.data.title}](${SITE_ORIGIN}/cn/writing/${p.data.slug}/) (${p.data.date}): ${p.data.summary}`),
    '',
    '## Notes on Scope',
    '',
    'All projects and metrics listed here are L1 publicly verifiable facts. npm and GitHub release download counts include CI runners, mirrors, and author testing.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
