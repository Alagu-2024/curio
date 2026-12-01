import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/posts",
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),

    contentType: z.enum([
      "Article",
      "Video",
      "Social Post",
      "Podcast",
      "Infographic",
    ]),

    author: z.string(),
    authorUrl: z.string().optional(),
    source: z.string(),
    sourceUrl: z.string().url(),
    dateAdded: z.coerce.date(),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
  }),
});

export const collections = {
  posts,
};