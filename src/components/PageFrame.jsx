import { brand } from "../data/brand";
import { profile } from "../data/content";
import { label } from "../lib/pageStyles";

// Header and footer of the plain HTML pages. No JavaScript runs there.

export function PageHeader() {
  return (
    <header className="border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4" aria-label="Main">
        <a href="/" className="flex items-center gap-3">
          <span className={`${label} flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-border-strong)] text-accent`} aria-hidden="true">
            {brand.monogram}
          </span>
          <span className="font-heading text-base font-medium tracking-[-0.03em] text-cream sm:text-lg">
            {profile.fullName}
          </span>
        </a>
        <a href="/#contact" className="btn-neon px-4 py-2.5">Hire me</a>
      </nav>
    </header>
  );
}

export function PageFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
        <a href="/about" className="hover:text-accent">About {profile.fullName}</a>
        <a href="https://nuential.com" className="hover:text-accent">Nuential</a>
      </div>
    </footer>
  );
}
