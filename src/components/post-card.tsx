import Link from "next/link";
import { formatDate, tagToSlug, type Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group border-b border-[var(--border)] py-7 last:border-b-0">
      <div className="flex flex-wrap items-center gap-3 text-xs text-subtle">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
        {post.draft ? (
          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-400">
            Draft
          </span>
        ) : null}
      </div>

      <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-balance">
        <Link href={`/${post.slug}`} className="transition group-hover:text-[var(--accent)]">
          {post.title}
        </Link>
      </h2>

      {post.description ? (
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{post.description}</p>
      ) : null}

      {post.tags.length ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/tags/${tagToSlug(tag)}`}
                className="inline-block rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-muted transition hover:text-[var(--accent)]"
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
