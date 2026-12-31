export function TableOfContents({
  headings,
}: {
  headings: { depth: number; text: string; id: string }[];
}) {
  if (headings.length < 3) return null; // not worth it on short posts

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">On this page</p>
      <ol className="mt-3 space-y-2 text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-4" : undefined}>
            <a
              href={`#${h.id}`}
              className="text-muted transition hover:text-[var(--accent)]"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
