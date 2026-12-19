import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/writing',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    lang: z.enum(['en', 'zh']),
    date: z.string(),
    summary: z.string(),
    teaser: z.string().optional(),
    tags: z.array(z.string()),
    readingMinutes: z.number(),
    evidence: z.string().default('L1 · PUBLIC'),
    pair: z.string(),
  }),
});

export const collections = { writing };
