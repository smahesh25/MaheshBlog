import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { TableOfContents } from "@/components/toc";
import { site } from "@/content/site";
import { mdxOptions } from "@/lib/mdx";
import {
  extractHeadings,
  formatDate,
  getAllPosts,
  getPostBySlug,
  tagToSlug,
} from "@/lib/posts";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: post.description,
    // A canonicalUrl in frontmatter means this was published elsewhere first.
    alternates: { canonical: post.canonicalUrl ?? `/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === slug);
  const next = all[index + 1]; // older
  const headings = extractHeadings(post.content);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: site.name, url: site.portfolioUrl },
    mainEntityOfPage: post.canonicalUrl ?? `${site.url}/${post.slug}`,
  };

  return (
    <article className="pb-8 pt-16 sm:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="container-page">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-[var(--accent)]"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          All writing
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-subtle">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>

          {post.description ? (
            <p className="mt-5 text-lg leading-relaxed text-muted">{post.description}</p>
          ) : null}

          {post.tags.length ? (
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={`/tags/${tagToSlug(tag)}`}
                    className="inline-block rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {headings.length >= 3 ? (
          <div className="mt-10">
            <TableOfContents headings={headings} />
          </div>
        ) : null}

        <div className="prose-post mt-10 border-t border-[var(--border)] pt-10">
          <MDXRemote source={post.content} options={mdxOptions} />
        </div>

        {post.canonicalUrl ? (
          <p className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-sm text-subtle">
            Originally published at{" "}
            <a href={post.canonicalUrl} className="text-[var(--accent)] underline">
              {new URL(post.canonicalUrl).hostname}
            </a>
            .
          </p>
        ) : null}

        {next ? (
          <nav className="mt-14 border-t border-[var(--border)] pt-8">
            <Link href={`/${next.slug}`} className="group block">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Read next
              </span>
              <span className="mt-2 flex items-center justify-between gap-4">
                <span className="text-lg font-semibold tracking-tight text-balance transition group-hover:text-[var(--accent)]">
                  {next.title}
                </span>
                <svg
                  className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
