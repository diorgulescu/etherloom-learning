import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const learn = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learn' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    track: z.enum([
      '00-unix-and-terminal',
      '01-foundations',
      '02-engineering',
      '03-systems-and-routing',
      '04-security-and-whitehat',
    ]),
    chapterOrder: z.number().int().min(1).max(6),
    difficulty: z.enum(['Absolute Beginner', 'Beginner', 'Intermediate', 'Advanced']),
    estimatedMinutes: z.number().int().min(10).max(60),
    linkedLabId: z.string().optional(),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/labs' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    labId: z.string(),
    number: z.number().int().min(0).max(13),
    difficulty: z.enum(['Absolute Beginner', 'Beginner', 'Intermediate', 'Advanced']),
    estimatedMinutes: z.number().int().min(10).max(60),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    order: z.number().int().default(1),
  }),
});

export const collections = { learn, labs, docs };
