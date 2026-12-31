import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO — YYYY-MM-DD
  tags: string[];
  readingTime: string;
  draft: boolean;
  /** Set when the post was first published elsewhere; points search engines there. */
  canonicalUrl?: string;
};

export type Post = PostMeta & { content: string };

function readPostFile(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  if (!data.title || !data.date) {
    throw new Error(`Post "${fileName}" is missing a required "title" or "date" field.`);
  }

  // Dates are authored as YYYY-MM-DD. gray-matter may parse them into a Date;
  // normalise back to a plain ISO day string so no timezone shifts the display.
  const date =
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);

  return {
    slug,
    title: String(data.title),
    description: String(data.description ?? ""),
    date,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: readingTime(content).text,
    draft: data.draft === true,
    canonicalUrl: data.canonicalUrl ? String(data.canonicalUrl) : undefined,
    content,
  };
}

/** All publishable posts, newest first. Drafts are excluded in production. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPostFile)
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Tag slug → display label, with post counts. */
export function getAllTags(): { tag: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, slug: tagToSlug(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostsByTag(tagSlug: string): Post[] {
  return getAllPosts().filter((p) => p.tags.some((t) => tagToSlug(t) === tagSlug));
}

export function tagToSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Extracts `##` / `###` headings for the table of contents. */
export function extractHeadings(content: string) {
  const headings: { depth: number; text: string; id: string }[] = [];
  // Ignore anything inside fenced code blocks.
  const withoutCode = content.replace(/```[\s\S]*?```/g, "");

  for (const line of withoutCode.split("\n")) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const text = match[2].replace(/[*_`]/g, "").trim();
    headings.push({ depth: match[1].length, text, id: tagToSlug(text) });
  }
  return headings;
}
