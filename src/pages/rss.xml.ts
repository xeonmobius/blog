import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { newestFirst } from "../lib/site";

export async function GET(context: APIContext) {
  const posts = await newestFirst("blog");
  return rss({
    title: "Shannon Chowdhury: Writing",
    description: "Articles on product management, agile teams and education.",
    site: context.site!,
    trailingSlash: false,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.publishedAt,
      categories: [data.tag],
      link: `/blog/${id}`,
    })),
  });
}
