import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { getAllTags, getPostsByTag } from "@/lib/posts";

type Params = { tag: string };

export function generateStaticParams(): Params[] {
  return getAllTags().map(({ slug }) => ({ tag: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { tag } = await params;
  const match = getAllTags().find((t) => t.slug === tag);
  if (!match) return { title: "Not found" };

  return {
    title: match.tag,
    description: `Writing tagged “${match.tag}”.`,
    alternates: { canonical: `/tags/${match.slug}` },
  };
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
  const { tag } = await params;
  const match = getAllTags().find((t) => t.slug === tag);
  if (!match) notFound();

  const posts = getPostsByTag(tag);

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <div className="container-page">
        <Link
          href="/tags"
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
          All topics
        </Link>

        <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">{match.tag}</h1>
        <p className="mt-4 text-sm text-muted">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>

        <div className="mt-10 border-t border-[var(--border)]">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
