import { projectSlugs } from './projects';

export interface PublicPage {
  path: string;
  lang: 'en' | 'zh';
  enPair?: string;
  zhPair?: string;
}

const paired: [string, string][] = [
  ['/', '/cn/'],
  ['/projects/', '/cn/projects/'],
  ['/now/', '/cn/now/'],
  ['/about/', '/cn/about/'],
  ['/resume/en/', '/resume/zh/'],
  ...projectSlugs.map((slug): [string, string] => [`/projects/${slug}/`, `/cn/projects/${slug}/`]),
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
