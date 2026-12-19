import { projectSlugs } from './projects';

export const writingSlugs = [
  'compiled-llm-wiki-instead-of-rag',
  'why-we-stopped-holistic-llm-judge',
  'building-osko-flight-recorder-in-rust',
] as const;

export interface PublicPage {
  path: string;
  lang: 'en' | 'zh';
  enPair?: string;
  zhPair?: string;
}

const paired: [string, string][] = [
  ['/', '/cn/'],
  ['/projects/', '/cn/projects/'],
  ['/writing/', '/cn/writing/'],
  ['/now/', '/cn/now/'],
  ['/about/', '/cn/about/'],
  ['/resume/en/', '/resume/zh/'],
  ...projectSlugs.map((slug): [string, string] => [`/projects/${slug}/`, `/cn/projects/${slug}/`]),
  ...writingSlugs.map((slug): [string, string] => [`/writing/${slug}/`, `/cn/writing/${slug}/`]),
];

/** Explicit search allowlist. Public access does not imply indexability. */
export const publicPages: PublicPage[] = paired.flatMap(([enPath, zhPath]) => [
  { path: enPath, lang: 'en', enPair: enPath, zhPair: zhPath },
  { path: zhPath, lang: 'zh', enPair: enPath, zhPair: zhPath },
]);

export const resumeAlternates = [
  { lang: 'en', path: '/resume/en/' },
  { lang: 'zh', path: '/resume/zh/' },
  { lang: 'x-default', path: '/resume/en/' },
] as const;

export function getAlternates(path: string): readonly { lang: string; path: string }[] {
  const entry = publicPages.find((p) => p.path === path);
  if (!entry || !entry.enPair || !entry.zhPair) return [];
  return [
    { lang: 'en', path: entry.enPair },
    { lang: 'zh', path: entry.zhPair },
    { lang: 'x-default', path: entry.enPair },
  ];
}
