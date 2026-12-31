import { BrandMark, BrandWordmark } from "./brand";
import { brand } from "../data/brand";
import { venture } from "../data/content";
import { useNow } from "../hooks/useNow";

function scrollToTop(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  const year = useNow().getUTCFullYear();

  return (
    <footer className="relative px-6 py-12">
      <div className="section-line absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-6xl">
        <div className="rule-strong mx-auto mb-10 max-w-md" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="flex items-center gap-4">
            <BrandMark size="md" />
            <div>
              <BrandWordmark size="sm" showTag />
              <p className="mt-2 font-mono-tech text-[11px] tracking-widest text-muted uppercase">
                © {year} · {brand.descriptor}
              </p>
              <a
                href={venture.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-cream-muted transition-colors hover:text-accent"
              >
                {venture.title} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <a
            href="#hero"
            onClick={scrollToTop}
            className="btn-ghost px-6 py-2.5"
          >
            ↑ Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
