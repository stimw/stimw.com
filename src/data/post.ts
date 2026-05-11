import { type CollectionEntry, getCollection } from "astro:content";

export type Lang = "en" | "zh";

/** strip leading en/ or zh/ from a content entry id to get the shared translation slug */
export function stripLangPrefix(id: string): string {
  return id.replace(/^(en|zh)\//, "");
}

/** URL path for a post, with locale prefix when not the default locale */
export function postUrl(post: CollectionEntry<"post">): string {
  const slug = stripLangPrefix(post.id);
  return post.data.lang === "en" ? `/posts/${slug}/` : `/zh/posts/${slug}/`;
}

/** URL path for a tag detail page in a given locale */
export function tagUrl(tag: string, lang: Lang): string {
  return lang === "en" ? `/tags/${tag}/` : `/zh/tags/${tag}/`;
}

/** filter out draft posts based on the environment, and (optionally) by language */
export async function getAllPosts(lang?: Lang): Promise<CollectionEntry<"post">[]> {
  return await getCollection("post", ({ data }) => {
    if (lang && data.lang !== lang) return false;
    return import.meta.env.PROD ? !data.draft : true;
  });
}

/** find the translation of a post in the other language, if it exists */
export function getTranslation(
  post: CollectionEntry<"post">,
  allPosts: CollectionEntry<"post">[],
  targetLang: Lang,
): CollectionEntry<"post"> | undefined {
  if (post.data.lang === targetLang) return post;
  const slug = stripLangPrefix(post.id);
  return allPosts.find((p) => p.data.lang === targetLang && stripLangPrefix(p.id) === slug);
}

/** Get tag metadata by tag name */
export async function getTagMeta(tag: string): Promise<CollectionEntry<"tag"> | undefined> {
  const tagEntries = await getCollection("tag", (entry) => {
    return entry.id === tag;
  });
  return tagEntries[0];
}

/** Resolve a tag's localized title for a given language, falling back across fields. */
export function getTagTitle(tagMeta: CollectionEntry<"tag"> | undefined, lang: Lang) {
  if (!tagMeta) return undefined;
  const d = tagMeta.data;
  if (lang === "zh") return d.title_zh ?? d.title;
  return d.title;
}

export function getTagDescription(tagMeta: CollectionEntry<"tag"> | undefined, lang: Lang) {
  if (!tagMeta) return undefined;
  const d = tagMeta.data;
  if (lang === "zh") return d.description_zh ?? d.description;
  return d.description;
}

/** groups posts by year (based on option siteConfig.sortPostsByUpdatedDate), using the year as the key
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 */
export function groupPostsByYear(posts: CollectionEntry<"post">[]) {
  return Object.groupBy(posts, (post) => post.data.publishDate.getFullYear().toString());
}

/** returns all tags created from posts (inc duplicate tags)
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getAllTags(posts: CollectionEntry<"post">[]) {
  return posts.flatMap((post) => [...post.data.tags]);
}

/** returns all unique tags created from posts
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getUniqueTags(posts: CollectionEntry<"post">[]) {
  return [...new Set(getAllTags(posts))];
}

/** returns a count of each unique tag - [[tagName, count], ...]
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getUniqueTagsWithCount(posts: CollectionEntry<"post">[]): [string, number][] {
  return [
    ...getAllTags(posts).reduce(
      (acc, t) => acc.set(t, (acc.get(t) ?? 0) + 1),
      new Map<string, number>(),
    ),
  ].sort((a, b) => b[1] - a[1]);
}
