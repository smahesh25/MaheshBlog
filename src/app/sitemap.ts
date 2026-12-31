import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllPosts, getAllTags } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/tags`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    ...getAllPosts()
      // Posts canonicalised elsewhere should not be submitted as originals.
      .filter((p) => !p.draft && !p.canonicalUrl)
      .map((post) => ({
        url: `${site.url}/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "yearly" as const,
        priority: 0.8,
      })),
    ...getAllTags().map(({ slug }) => ({
      url: `${site.url}/tags/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}
