import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Topics",
  description: "Browse writing by topic.",
  alternates: { canonical: "/tags" },
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <div className="container-page">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Topics</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Browse by topic</h1>

        {tags.length ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {tags.map(({ tag, slug, count }) => (
              <li key={slug}>
                <Link
                  href={`/tags/${slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {tag}
                  <span className="font-mono text-xs text-subtle">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 text-sm text-muted">No topics yet.</p>
        )}
      </div>
    </div>
  );
}
