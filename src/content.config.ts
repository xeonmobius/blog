import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entry = z.object({
  title: z.string(),
  publishedAt: z.coerce.date(),
  summary: z.string(),
});

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
    schema: entry.extend({ tag: z.string() }),
  }),
  work: defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
    schema: entry,
  }),
};
