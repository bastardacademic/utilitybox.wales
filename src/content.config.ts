import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts: one Markdown file per post in src/content/blog/.
 * The file name (without .md) is the post's address: /blog/<file name>/.
 * Set `draft: true` to keep a post off the live site while you write it.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** First published. */
    date: z.coerce.date(),
    /** Last real change, if any. */
    updated: z.coerce.date().optional(),
    /** 120 to 160 characters, for search results. */
    description: z.string(),
    draft: z.boolean().default(false),
    /** The post's address on the old Listed blog, for the redirects. */
    listedUrl: z.url().optional()
  })
});

export const collections = { blog };
