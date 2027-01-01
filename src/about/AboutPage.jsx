import { PageFooter, PageHeader } from "../components/PageFrame";
import Portrait from "../components/Portrait";
import { profile, socialLinks } from "../data/content";
import { resumeDoc } from "../data/resumeDoc";
import { body, h2, label } from "../lib/pageStyles";
import { about } from "./data";

// Built to plain HTML by scripts/prerender.mjs, like the case studies.

const link = "text-cream underline decoration-accent underline-offset-4 hover:text-accent";

function Section({ title, children }) {
  return (
    <section className="border-t border-border py-12 md:grid md:grid-cols-12 md:gap-8 md:py-16">
      <h2 className={`${h2} md:col-span-4`}>{title}</h2>
      <div className="mt-6 min-w-0 md:col-span-8 md:mt-0">{children}</div>
    </section>
  );
}

function Timeline({ items }) {
  return (
    <ul className="space-y-7">
      {items.map(({ title, place, period }) => (
        <li key={title + period} className="border-l-2 border-accent pl-5">
          <h3 className="font-heading text-lg font-medium text-cream">{title}</h3>
          <p className="mt-1 text-base text-cream-muted">{place}</p>
          <p className="mt-1 text-sm text-muted">{period}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const roles = resumeDoc.experience.map(({ role, company, place, period }) => ({
    title: `${role}, ${company}`,
    place,
    period,
  }));
  const education = resumeDoc.education.map(({ school, degree, place, period }) => ({
    title: degree,
    place: `${school}, ${place}`,
    period,
  }));

  return (
    <div className="min-h-screen bg-ink">
      <PageHeader />

      <main className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 py-10 md:grid-cols-12 md:items-center md:py-16">
          <div className="md:col-span-8">
            <nav aria-label="Breadcrumb">
              <ol className={`${label} flex flex-wrap gap-2 text-muted`}>
                <li><a href="/" className="hover:text-accent">Home</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-cream">About</li>
              </ol>
            </nav>
            <h1 className="mt-8 font-heading text-[2rem] leading-[1.08] font-medium tracking-[-0.035em] text-cream md:text-5xl">
              {about.heading}
            </h1>
            {about.intro.map((text) => (
              <p key={text} className={`${body} mt-5 max-w-2xl`}>{text}</p>
            ))}
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/#contact" className="btn-neon px-5 py-3">Get in touch</a>
              <a href="/#projects" className="btn-ghost px-5 py-3">See my work</a>
            </div>
          </div>
          <div className="border border-border bg-surface-raised px-6 pt-6 md:col-span-4">
            <Portrait
              sizes="(min-width: 768px) 300px, 260px"
              alt={`${profile.fullName}, ${profile.role}`}
              width={682}
              height={1024}
              fetchPriority="high"
              className="mx-auto block h-auto w-full max-w-[260px] md:max-w-none"
            />
          </div>
        </div>

        <Section title="What I've built">
          <ul className="space-y-7">
            {about.work.map(({ name, href, text }) => (
              <li key={name}>
                <h3 className="font-heading text-lg font-medium"><a href={href} className={link}>{name}</a></h3>
                <p className="mt-1 text-base leading-relaxed text-cream-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience"><Timeline items={roles} /></Section>
        <Section title="Education"><Timeline items={education} /></Section>

        <Section title="Research and awards">
          <ul className="space-y-4">
            {resumeDoc.achievements.map((text) => (
              <li key={text} className="text-base leading-relaxed text-cream-muted">{text}</li>
            ))}
          </ul>
        </Section>

        <Section title={`Find ${profile.firstName} online`}>
          <ul className="grid gap-6 sm:grid-cols-2">
            {[...socialLinks, { label: "Nuential", href: "https://nuential.com" }].map(({ label: name, href }) => (
              <li key={name}>
                <a href={href} rel={href.startsWith("mailto:") ? undefined : "me"} className={`font-heading text-lg ${link}`}>{name}</a>
                <p className="mt-1 text-base text-cream-muted">{about.profiles[name] ?? "My studio for apps and websites"}</p>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <PageFooter />
    </div>
  );
}
