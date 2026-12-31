import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm tracking-[0.2em] text-[var(--accent)]">404</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        The link may be out of date, or the post may have moved.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex items-center rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-85"
      >
        All writing
      </Link>
    </div>
  );
}
