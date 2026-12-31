import { brand } from "../data/brand";
import { profile } from "../data/content";
import { caseStudies } from "./data";

// Built to plain HTML by scripts/prerender.mjs. No JavaScript runs on these pages,
// so links are ordinary links and nothing here can use effects or handlers.

const label = "font-mono-tech text-[11px] tracking-[0.16em] uppercase";
const h2 = "font-heading text-2xl leading-tight font-medium tracking-[-0.03em] text-cream md:text-[2rem]";
const body = "text-base leading-relaxed text-cream-muted md:text-lg";

function Section({ section }) {
  return (
    <section className="border-t border-border py-12 md:grid md:grid-cols-12 md:gap-8 md:py-16">
      <h2 className={`${h2} md:col-span-4`}>{section.title}</h2>
      <div className="mt-6 min-w-0 space-y-5 md:col-span-8 md:mt-0">
        {section.paragraphs?.map((text) => (
          <p key={text} className={body}>{text}</p>
        ))}
        {section.steps && (
          <ol className="space-y-6">
            {section.steps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className={`${label} mt-1.5 shrink-0 text-accent`} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-medium text-cream">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-cream-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
        {section.points?.map(([title, text]) => (
          <div key={title} className="border-l-2 border-accent pl-5">
            <h3 className="font-heading text-lg font-medium text-cream">{title}</h3>
            <p className="mt-1 text-base leading-relaxed text-cream-muted">{text}</p>
          </div>
        ))}
        {section.example && (
          <figure className="border border-border bg-surface-raised">
            <figcaption className={`${label} border-b border-border px-5 py-3 text-muted`}>
              {section.example.label}
            </figcaption>
            <p className="px-5 py-4 font-mono-tech text-sm leading-relaxed text-cream">{section.example.text}</p>
            <dl className="border-t border-border px-5 py-2">
              {section.example.rows.map(([name, value]) => (
                <div key={name} className="flex justify-between gap-4 py-2 text-sm">
                  <dt className="text-cream-muted">{name}</dt>
                  <dd className="text-right font-medium text-cream">{value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        )}
      </div>
    </section>
  );
}

export default function CaseStudyPage({ study }) {
  const others = caseStudies.filter((other) => other.slug !== study.slug);

  return (
    <div className="min-h-screen bg-ink">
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

      <main className="mx-auto max-w-6xl px-6">
        <div className="py-10 md:py-16">
          <nav aria-label="Breadcrumb">
            <ol className={`${label} flex flex-wrap gap-2 text-muted`}>
              <li><a href="/" className="hover:text-accent">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/#projects" className="hover:text-accent">Case studies</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-cream">{study.name}</li>
            </ol>
          </nav>

          <h1 className="mt-8 max-w-4xl font-heading text-[2rem] leading-[1.08] font-medium tracking-[-0.035em] text-cream md:text-5xl">
            {study.heading}
          </h1>
          <p className={`${body} mt-6 max-w-3xl`}>{study.summary}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={study.live} className="btn-neon px-5 py-3">Open {study.name}</a>
            <a href={study.source} className="btn-ghost px-5 py-3">View source</a>
          </div>

          <figure className="mt-10 md:mt-14">
            <picture>
              <source
                media="(max-width: 639px)"
                srcSet={`/work/${study.slug}-phone.webp`}
                width="780"
                height="1120"
              />
              <img
                src={`/work/${study.slug}-1280.webp`}
                srcSet={`/work/${study.slug}-1280.webp 1280w, /work/${study.slug}-2200.webp 2200w`}
                sizes="(min-width: 1152px) 1104px, calc(100vw - 48px)"
                width="1280"
                height="800"
                fetchPriority="high"
                alt={study.imageAlt}
                className="h-auto w-full border border-border"
              />
            </picture>
            <figcaption className="mt-3 text-sm text-muted">{study.imageNote}</figcaption>
          </figure>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {study.facts.map(([name, value]) => (
              <div key={name} className="border-t border-[var(--color-border-strong)] pt-4">
                <dt className={`${label} text-muted`}>{name}</dt>
                <dd className="mt-2 text-base leading-snug text-cream">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {study.sections.map((section) => (
          <Section key={section.title} section={section} />
        ))}

        <section className="border-t border-border py-12 md:py-16">
          <h2 className={h2}>{study.cta}</h2>
          <p className={`${body} mt-4 max-w-2xl`}>
            I&apos;m {profile.fullName}, an AI engineer. Tell me about the problem, and we can go through it in a free
            30-minute call.
          </p>
          <a href="/#contact" className="btn-neon mt-6 px-5 py-3">Book a free call</a>
        </section>

        <section className="border-t border-border py-12">
          <h2 className={`${label} text-muted`}>More work</h2>
          <ul className="mt-5 space-y-3">
            {others.map((other) => (
              <li key={other.slug}>
                <a href={`/work/${other.slug}`} className="font-heading text-lg text-cream underline decoration-accent underline-offset-4 hover:text-accent">
                  {other.heading}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
          <a href="/" className="hover:text-accent">{profile.fullName}, {profile.role}</a>
          <a href="https://nuential.com" className="hover:text-accent">Nuential</a>
        </div>
      </footer>
    </div>
  );
}
