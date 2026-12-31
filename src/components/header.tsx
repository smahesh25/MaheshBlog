import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl">
      <div className="container-page container-wide flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-[var(--fg)] text-[11px] font-bold tracking-wider text-[var(--bg)] transition group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
            {site.initials}
          </span>
          <span className="hidden text-[15px] sm:block">{site.name}</span>
          <span className="text-[15px] sm:hidden">Writing</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav className="flex items-center gap-1" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.portfolioUrl}
              className="hidden rounded-full px-3 py-2 text-sm text-muted transition hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] sm:inline-flex"
            >
              Portfolio ↗
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
