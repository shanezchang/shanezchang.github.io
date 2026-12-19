import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_ORIGIN } from '../data/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('writing')).sort((a, b) => b.data.date.localeCompare(a.data.date));
  const items = posts.map((post) => {
    const url = `${SITE_ORIGIN}${post.data.lang === 'zh' ? '/cn' : ''}/writing/${post.data.slug}/`;
    const pubDate = new Date(`${post.data.date}T00:00:00+08:00`).toUTCString();
    return [
      '    <item>',
      `      <title>${esc(post.data.title)}</title>`,
      `      <link>${esc(url)}</link>`,
      `      <guid isPermaLink="true">${esc(url)}</guid>`,
      `      <pubDate>${pubDate}</pubDate>`,
      `      <description>${esc(post.data.summary)}</description>`,
      '    </item>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Shane Chang — Writing</title>',
    `    <link>${SITE_ORIGIN}/</link>`,
    '    <description>First-hand notes on AI agent evaluation, local tools, and minimal systems.</description>',
    `    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
