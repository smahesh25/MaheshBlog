import { PostCard } from "@/components/post-card";
import { site } from "@/content/site";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: site.title,
    description: site.description,
    url: site.url,
    author: { "@type": "Person", name: site.name, url: site.portfolioUrl },
  };

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <div className="container-page">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          {site.tagline}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Writing
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{site.description}</p>

        {posts.length ? (
          <div className="mt-12 border-t border-[var(--border)]">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6 text-sm text-muted">
            No posts yet. Add an <code className="font-mono">.mdx</code> file to{" "}
            <code className="font-mono">content/posts/</code> to publish one.
          </p>
        )}
      </div>
    </div>
  );
}
