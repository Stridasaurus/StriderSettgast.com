import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    dateLabel: z.string().optional(),
    description: z.string(),
    tags: z.array(z.string()).optional(),
    pdf: z.string().optional(),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    link: z.string().url().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { blog, projects };
