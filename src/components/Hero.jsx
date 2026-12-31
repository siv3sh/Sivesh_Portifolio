import { useEffect, useRef } from "react";
import {
  animate,
  createTimeline,
  stagger,
  splitText,
  scrambleText,
  utils,
} from "animejs";
import { prefersReducedMotion, revealOnScroll } from "../lib/animeMotion";
import { socialLinks, heroStats, profile, heroCopy, resume } from "../data/content";
import { brand } from "../data/brand";
import Portrait from "./Portrait";
import ResumeActions from "./ResumeActions";

const GitHubIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const MailIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const iconMap = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: MailIcon };

function runStatCounters(statNodes) {
  statNodes.forEach((stat) => {
    const valueEl = stat.querySelector("[data-metric]");
    if (!valueEl) return;
    const raw = valueEl.dataset.metric || valueEl.textContent.trim();
    const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2] || "";
    const state = { v: 0 };

    animate(state, {
      v: target,
      ease: "outExpo",
      duration: 1400,
      onUpdate: () => {
        valueEl.textContent = `${utils.round(state.v, 0)}${suffix}`;
      },
    });
  });
}

export default function Hero() {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const portraitRef = useRef(null);
  const statsRef = useRef(null);
  const splitRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reveals = section.querySelectorAll(".hero-reveal");
    const stats = section.querySelectorAll(".hero-stat");
    const nameEl = nameRef.current;
    const roleEl = roleRef.current;
    const portrait = portraitRef.current;

    if (prefersReducedMotion()) {
      animate([...reveals, ...stats, roleEl, portrait].filter(Boolean), {
        opacity: 1,
        y: 0,
        duration: 1,
      });
      return undefined;
    }

    let split = null;
    if (nameEl) {
      split = splitText(nameEl, { chars: true, accessible: true });
      splitRef.current = split;
      nameEl.style.opacity = "1";
      animate(split.chars, { opacity: 0, y: 36, rotateX: -60, duration: 1 });
    }

    const tl = createTimeline({ defaults: { ease: "outExpo" } });

    if (portrait) {
      tl.add(portrait, {
        opacity: [0, 1],
        y: [32, 0],
        duration: 1000,
      });
    }

    tl.add(
      reveals,
      {
        opacity: [0, 1],
        y: [22, 0],
        duration: 800,
        delay: stagger(65),
      },
      "-=650"
    );

    if (split?.chars?.length) {
      tl.add(
        split.chars,
        {
          opacity: [0, 1],
          y: [36, 0],
          rotateX: [-60, 0],
          duration: 920,
          delay: stagger(26),
        },
        "-=700"
      );
    }

    if (roleEl) {
      tl.add(roleEl, { opacity: [0, 1], duration: 180 }, "-=480");
      tl.add(
        roleEl,
        {
          text: scrambleText({
            chars: "uppercase",
            from: "left",
            cursor: false,
          }),
          duration: 1100,
          ease: "outExpo",
        },
        "<"
      );
    }

    if (stats.length) {
      tl.add(
        stats,
        {
          opacity: [0, 1],
          y: [14, 0],
          duration: 650,
          delay: stagger(55),
        },
        "-=300"
      );
    }

    const stopStats = revealOnScroll(statsRef.current, (_el, reduced) => {
      if (!reduced) runStatCounters(stats);
    });

    return () => {
      tl.pause();
      tl.cancel?.();
      split?.revert?.();
      stopStats();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="tech-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-[-10%] right-[-8%] -z-10 h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent)_14%,transparent)_0%,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-40 w-full bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pt-32 lg:pb-12">
        <div className="order-1">
          <div className="hero-reveal flex flex-wrap items-center gap-2 opacity-0 sm:gap-3">
            <span className="crosshair shrink-0" aria-hidden="true" />
            <p className="label-mono text-accent">[{brand.monogram}]</p>
            <span className="rule-strong hidden max-w-12 flex-1 sm:block" />
            <p className="label-mono bracket w-full sm:w-auto">{brand.line}</p>
          </div>

          <h1 className="mt-5 sm:mt-6" style={{ perspective: "800px" }}>
            <span
              ref={nameRef}
              className="hero-name-split block font-heading text-[clamp(2.5rem,11vw,5.5rem)] leading-[0.9] font-medium tracking-[-0.045em] text-cream"
            >
              {profile.fullName}
            </span>
            <span
              ref={roleRef}
              className="mt-3 block font-mono-tech text-[11px] tracking-[0.28em] text-accent uppercase opacity-0 sm:mt-4 sm:text-[12px] sm:tracking-[0.34em]"
            >
              {profile.role}
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-md font-heading text-lg leading-snug font-medium tracking-[-0.025em] text-cream opacity-0 sm:mt-7 sm:text-xl md:text-2xl">
            {heroCopy.lines[0]}{" "}
            <span className="text-cream-muted">{heroCopy.lines[1]}</span>
          </p>

          <p className="hero-reveal mt-4 max-w-lg text-[15px] leading-relaxed text-cream-muted opacity-0 sm:mt-5 sm:text-base">
            {profile.tagline}
          </p>

          <div className="hero-reveal mt-7 flex flex-col gap-3 opacity-0 sm:mt-9 sm:flex-row sm:items-center">
            <a href="#contact" className="btn-neon px-6 py-3.5 text-center sm:px-10">
              Book a free discovery call
            </a>
            <a href="#projects" className="btn-ghost px-6 py-3.5 text-center sm:px-10">
              View my work
            </a>
          </div>

          <div className="hero-reveal mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 opacity-0">
            <ResumeActions className="!gap-2" />
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center border border-border text-cream-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="order-2 flex justify-center lg:justify-end">
          <div
            ref={portraitRef}
            className="hero-portrait-frame relative mx-auto w-full max-w-[15rem] opacity-0 sm:max-w-xs lg:ml-auto lg:max-w-[26rem]"
          >
            <div
              className="pointer-events-none absolute -inset-4 -z-10 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_70%)] sm:-inset-6"
              aria-hidden="true"
            />

            <div className="absolute -inset-2 border border-[var(--color-border-strong)] sm:-inset-3" aria-hidden="true">
              <div className="corner-frame absolute inset-0" />
              <div className="corner-frame-alt absolute inset-0" />
            </div>

            <div className="absolute top-0 left-0 z-20 -translate-y-full pb-2 sm:pb-3">
              <p className="font-mono-tech text-[9px] tracking-[0.16em] text-accent uppercase sm:text-[10px] sm:tracking-[0.2em]">
                [{brand.monogram} · PORTRAIT]
              </p>
            </div>

            <div className="absolute top-0 right-0 z-20 -translate-y-full pb-2 text-right sm:pb-3">
              <p className="inline-flex max-w-[9.5rem] items-center gap-1.5 border border-border bg-ink/90 px-2 py-1 font-mono-tech text-[9px] leading-tight tracking-[0.1em] text-muted uppercase backdrop-blur-sm sm:max-w-none sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                <span className="signal-dot shrink-0" aria-hidden="true" />
                <span className="truncate sm:whitespace-normal">Open to work</span>
              </p>
            </div>

            <Portrait
              sizes="(min-width: 1024px) 416px, (min-width: 640px) 320px, 240px"
              alt={`${profile.fullName}, ${profile.role}`}
              className="hero-portrait-img relative"
              width={682}
              height={1024}
              decoding="async"
              fetchPriority="high"
            />

            <div className="scanlines pointer-events-none absolute inset-0 z-[2] opacity-35" aria-hidden="true" />

            <div className="absolute right-0 bottom-0 z-20 translate-y-full pt-2 text-right sm:pt-3">
              <p className="font-mono-tech text-[9px] tracking-[0.14em] text-muted uppercase sm:text-[10px] sm:tracking-[0.16em]">
                Remote · Ideaelan
              </p>
              <a
                href={resume.href}
                download={resume.fileName}
                className="mt-1 inline-block font-mono-tech text-[9px] tracking-[0.14em] text-accent uppercase transition-opacity hover:opacity-70 sm:text-[10px] sm:tracking-[0.16em]"
              >
                ↓ Resume PDF
              </a>
            </div>
          </div>
        </div>
      </div>

      <div ref={statsRef} className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-6 sm:px-6 sm:pb-8 lg:pb-10">
        <div className="rule-strong" />
        <dl className="grid grid-cols-2 sm:grid-cols-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="hero-stat border-b border-[var(--color-border-strong)] px-1 py-5 opacity-0 sm:border-b-0 sm:border-r sm:px-6 sm:py-7 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt
                data-metric={stat.value}
                className="font-heading text-2xl leading-none font-medium tracking-[-0.03em] text-cream sm:text-3xl md:text-4xl"
              >
                {stat.value}
              </dt>
              <dd className="mt-2 font-mono-tech text-[9px] leading-snug tracking-[0.1em] text-muted uppercase sm:text-[10px] sm:tracking-[0.12em]">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
        <div className="rule-strong" />

        <a
          href="#trust"
          className="hero-reveal mt-5 flex items-center justify-center gap-3 opacity-0 font-mono-tech text-[10px] tracking-[0.2em] text-muted uppercase transition-colors hover:text-accent sm:mt-6"
        >
          <span className="h-6 w-px bg-accent/50 sm:h-8" aria-hidden="true" />
          Scroll · continue
          <span className="h-6 w-px bg-accent/50 sm:h-8" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
