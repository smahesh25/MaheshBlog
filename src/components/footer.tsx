import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="container-page container-wide flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-tight">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.tagline}</p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Footer">
          <a
            href={site.portfolioUrl}
            className="text-muted transition hover:text-[var(--fg)]"
          >
            Portfolio
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition hover:text-[var(--fg)]"
          >
            LinkedIn
          </a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition hover:text-[var(--fg)]"
          >
            GitHub
          </a>
          <a href="/rss.xml" className="text-muted transition hover:text-[var(--fg)]">
            RSS
          </a>
        </nav>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="container-page container-wide py-5 text-xs text-subtle">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
