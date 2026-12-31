import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const normalizeEntryId = ({ entry }: { entry: string }) =>
  entry.replace(/\\/g, '/').replace(/\.mdx?$/i, '');

const writingSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  pdf: z.string().optional(),
  draft: z.boolean().default(false),
});

const about = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/about',
    generateId: normalizeEntryId,
  }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

const essays = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/essays',
    generateId: normalizeEntryId,
  }),
  schema: writingSchema,
});

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
    generateId: normalizeEntryId,
  }),
  schema: writingSchema,
});

const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    generateId: normalizeEntryId,
  }),
  schema: writingSchema,
});

export const collections = {
  about,
  essays,
  notes,
  articles,
};
