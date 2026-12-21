import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { load } from 'cheerio';

const origin = 'https://shanezchang.github.io';

const projectSlugs = [
  'unshill',
  'osko',
  'duologue',
  'hicreator',
  'lessie',
  'people-search-bench',
  'plotip',
  'sideword',
  'sayly',
  'watchface-lab',
  'walle-wiki',
];

const writingSlugs = [
  'compiled-llm-wiki-instead-of-rag',
  'why-we-stopped-holistic-llm-judge',
  'building-osko-flight-recorder-in-rust',
];

const paired = [
  ['/', '/cn/'],
  ['/projects/', '/cn/projects/'],
  ['/writing/', '/cn/writing/'],
  ['/now/', '/cn/now/'],
  ['/about/', '/cn/about/'],
  ['/resume/en/', '/resume/zh/'],
  ...projectSlugs.map((slug) => [`/projects/${slug}/`, `/cn/projects/${slug}/`]),
  ...writingSlugs.map((slug) => [`/writing/${slug}/`, `/cn/writing/${slug}/`]),
];

const formal = paired.flatMap(([enPath, zhPath]) => [
  [enPath, 'en', enPath, zhPath],
  [zhPath, 'zh', enPath, zhPath],
]);

const html = async (path) => load(await readFile(new URL(`../dist${path}index.html`, import.meta.url), 'utf8'));

for (const [path, lang] of formal) {
  test(`${path}: self canonical, language and real public metadata`, async () => {
    const $ = await html(path);
    assert.equal($('html').attr('lang'), lang);
    assert.equal($('link[rel="canonical"]').length, 1);
    assert.equal($('link[rel="canonical"]').attr('href'), origin + path);
    assert.ok($('title').text().trim());
    assert.ok($('meta[name="description"]').attr('content')?.trim());
    assert.doesNotMatch($('meta[name="robots"]').attr('content') ?? '', /noindex|none/);
  });
}

for (const [path, , enPath, zhPath] of formal) {
  test(`${path}: complete reciprocal hreflang`, async () => {
    const $ = await html(path);
    const expected = [
      ['en', origin + enPath],
      ['zh', origin + zhPath],
      ['x-default', origin + enPath],
    ];
    assert.deepEqual(
      $('link[rel="alternate"][hreflang]').map((_, el) => [[$(el).attr('hreflang'), $(el).attr('href')]]).get(),
      expected,
    );
  });
}

const excluded = ['/en/', '/zh/', '/resume/', '/resume/en-1p/', '/resume/zh-1p/', '/preview/v3/', '/preview/v5/'];
for (const path of excluded) {
  test(`${path}: intentionally unindexed; never a language alternate`, async () => {
    const $ = await html(path);
    assert.match($('meta[name="robots"]').attr('content') ?? '', /(?:^|[,\s])noindex(?:$|[,\s])/);
    assert.equal($('link[hreflang]').length, 0);
  });
}

for (const [path, target] of [['/en/', '/resume/en/'], ['/zh/', '/resume/zh/'], ['/resume/', '/resume/en/']]) {
  test(`${path}: backward-compatible redirect has a working fallback`, async () => {
    const $ = await html(path);
    assert.equal($('meta[http-equiv="refresh"]').attr('content'), `0;url=${target}`);
    assert.equal($('link[rel="canonical"]').attr('href'), origin + target);
    assert.equal($(`a[href="${target}"]`).length, 1);
  });
}

test('sitemap includes exactly the formal canonical pages', async () => {
  const $ = load(await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8'), { xml: true });
  assert.equal($('urlset').attr('xmlns'), 'http://www.sitemaps.org/schemas/sitemap/0.9');
  const locations = $('urlset > url > loc').map((_, el) => $(el).text()).get();
  assert.deepEqual(locations.sort(), formal.map(([path]) => origin + path).sort());
  assert.equal($('urlset > url').length, formal.length);
});

test('robots advertises the sitemap and allows HTML noindex to be read', async () => {
  const robots = await readFile(new URL('../dist/robots.txt', import.meta.url), 'utf8');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/shanezchang\.github\.io\/sitemap\.xml$/m);
  const disallows = robots.split('\n').filter((line) => line.startsWith('Disallow:')).map((line) => line.slice(9).trim());
  assert.deepEqual(disallows.sort(), ['/resume/en-1p.txt', '/resume/zh-1p.txt']);
  assert.doesNotMatch(robots, /^Noindex:/im);
});

test('llms.txt and rss.xml are generated with real content', async () => {
  const llms = await readFile(new URL('../dist/llms.txt', import.meta.url), 'utf8');
  assert.match(llms, /# Shane Chang/);
  assert.match(llms, /PeopleSearchBench/);
  assert.match(llms, /Unshill/);
  assert.match(llms, /hiCreator/);
  assert.match(llms, /Osko/);
  assert.doesNotMatch(llms, /L1 publicly verifiable|pozoo|破竹/i);
  const rss = await readFile(new URL('../dist/rss.xml', import.meta.url), 'utf8');
  assert.match(rss, /<rss version="2\.0"/);
  assert.equal((rss.match(/<item>/g) ?? []).length, writingSlugs.length * 2);
});

test('404 artifact is unindexed and provides real recovery links', async () => {
  const $ = load(await readFile(new URL('../dist/404.html', import.meta.url), 'utf8'));
  assert.match($('meta[name="robots"]').attr('content') ?? '', /noindex/);
  assert.equal($('link[rel="canonical"], link[hreflang]').length, 0);
  assert.match($('h1').text(), /404/);
  for (const path of ['/', '/resume/en/', '/resume/zh/']) assert.equal($(`a[href="${path}"]`).length, 1);
});

test('homepage identifies the actual canonical site', async () => {
  const $ = await html('/');
  assert.match($('.hero .hero-meta').text(), /shanezchang\.github\.io/);
  assert.equal($('h1').text().trim(), 'Shane Chang');
});

test('homepages use official brand marks, fold secondary tools, avoid raw stat dumps/internal jargon/private projects, and never nest links', async () => {
  for (const path of ['/', '/cn/']) {
    const $ = await html(path);
    const text = $('main').text();
    assert.doesNotMatch(text, /κ\s*=\s*0\.84|86\.5%|47,735/, `${path}: keep granular metrics inside detail pages`);
    assert.doesNotMatch(text, /L1\s*·\s*PUBLIC|L1\s*publicly|L1\s*可实名|pozoo|破竹|auto_mail|moonlanding\.cc/i, `${path}: do not expose internal labels or private projects`);
    assert.ok($('img[src="/assets/brands/emnlp-2026.png"]').length >= 2, `${path}: missing EMNLP 2026 official logo`);
    assert.ok($('img[src="/assets/brands/unshill.svg"]').length >= 2, `${path}: missing Unshill logo`);
    assert.ok($('img[src="/assets/brands/osko.png"]').length >= 2, `${path}: missing Osko logo`);
    assert.ok($('img[src="/assets/brands/duologue.svg"]').length >= 1, `${path}: missing Duologue logo`);
    assert.ok($('img[src="/assets/brands/lessie.svg"]').length >= 2, `${path}: missing Lessie AI logo`);
    assert.ok($('img[src="/assets/brands/hicreator.svg"]').length >= 2, `${path}: missing hiCreator logo`);
    assert.ok($('img[src="/assets/github.svg"]').length >= 6, `${path}: missing GitHub icon buttons`);
    assert.equal($('details.more-projects').length, 1, `${path}: secondary tools should live in one collapsible details block`);
    assert.equal($('details.more-projects').attr('open'), undefined, `${path}: secondary tools should stay collapsed by default`);
    assert.equal($('#research a[href="https://aclanthology.org/2026.emnlp-industry.66/"]').length, 1);
    assert.equal($('#research a[href="https://github.com/shanezchang/unshill"]').length, 1);
    assert.equal($('a a').length, 0, `${path}: nested anchor tags found`);
  }
  for (const [path] of formal) {
    const $p = await html(path);
    assert.doesNotMatch($p('body').text(), /L1\s*·\s*PUBLIC|L1\s*publicly|L1\s*可实名|pozoo|破竹|auto_mail|moonlanding\.cc/i, `${path}: internal or hidden-project leak`);
    assert.equal($p('a a').length, 0, `${path}: nested anchor tags found`);
  }
});

test('every generated HTML route has an explicit indexing classification', async () => {
  const files = (await readdir(new URL('../dist/', import.meta.url), { recursive: true }))
    .map((f) => f.replaceAll('\\', '/'))
    .filter((file) => file.endsWith('.html'))
    .sort();
  assert.deepEqual(
    files,
    ['404.html', ...formal.map(([path]) => `${path.slice(1)}index.html`), ...excluded.map((path) => `${path.slice(1)}index.html`)].sort(),
  );
});

test('built local navigation, fragments, styles, scripts and images resolve', async () => {
  const rawFiles = await readdir(new URL('../dist/', import.meta.url), { recursive: true });
  const files = new Set(rawFiles.map((f) => f.replaceAll('\\', '/')));
  let checked = 0;
  for (const file of [...files].filter((name) => name.endsWith('.html'))) {
    const $ = load(await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8'));
    const base = new URL(file === 'index.html' ? '/' : '/' + file.replace(/index\.html$/, ''), origin);
    for (const el of $('[href], [src]').toArray()) {
      const value = $(el).attr('href') ?? $(el).attr('src');
      assert.ok(value, `${file}: empty link or asset`);
      const target = new URL(value, base);
      assert.ok(['https:', 'mailto:', 'tel:', 'data:'].includes(target.protocol), `${file}: unsupported URL ${value}`);
      if (target.origin !== origin) continue;
      const path = decodeURIComponent(target.pathname).slice(1);
      const targetFile = target.pathname.endsWith('/') ? `${path}index.html` : path;
      assert.ok(files.has(targetFile), `${file}: missing local target ${value}`);
      if (target.hash) {
        const destination = load(await readFile(new URL(`../dist/${targetFile}`, import.meta.url), 'utf8'));
        assert.ok(destination('[id]').toArray().some((node) => destination(node).attr('id') === decodeURIComponent(target.hash.slice(1))), `${file}: missing fragment ${value}`);
      }
      checked++;
    }
  }
  assert.ok(checked > 200, 'coverage must include assets, essays, projects, redirects and resume navigation');
});

for (const [path] of formal) {
  test(`${path}: no experimental placeholders, tracking scripts or external fonts`, async () => {
    const $ = await html(path);
    for (const el of $('a[href]').toArray()) assert.doesNotMatch($(el).attr('href'), /example\.(com|org)|^#$/);
    assert.equal($('script[data-sdkn], script[src*="analytics"], script[src*="googletagmanager"]').length, 0);
    assert.equal($('link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]').length, 0);
    assert.equal($('link[rel="preload"][as="font"]').attr('href'), '/fonts/maple-latin.woff2');
  });
}
