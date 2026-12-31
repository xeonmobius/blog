import { type CollectionEntry, getCollection } from "astro:content";

export const email = "shannon.chow@live.com";
export const linkedin = "https://www.linkedin.com/in/shannonchowdhury/";
export const github = "https://github.com/xeonmobius";

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export async function newestFirst<C extends "blog" | "work">(name: C) {
  const entries: CollectionEntry<C>[] = await getCollection(name);
  return entries.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}
