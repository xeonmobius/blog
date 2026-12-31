# shannonchowdhury.com

Astro, MDX and Tailwind CSS.

```bash
npm install
npm run dev
```

## Publish a blog post

Add one file to `src/content/blog/`. The file name becomes the URL.

```mdx
---
title: "Post title"
publishedAt: "2026-01-31"
summary: "One or two sentences."
tag: "Product Management"
---

Write the post here.
```

Case studies work the same way in `src/content/work/`, without `tag`.
