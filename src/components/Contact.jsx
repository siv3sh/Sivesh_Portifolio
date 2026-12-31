import { useState, useEffect, useRef } from "react";
import SectionHeading from "./SectionHeading";
import { contactAssurances, profile } from "../data/content";
import { riseOnScroll } from "../lib/animeMotion";
import { copyText, useToast } from "./Toast";

const CONTACT_EMAIL = "hello@sivesh-pb.com";
// From web3forms.com, created for the email above. Web3Forms keys are meant to be public.
const WEB3FORMS_KEY = "d4e7fb20-c35e-4c4f-916b-f0a63be4251c";

const SEND_TIMEOUT_MS = 15000;

/** Sends the message through our own function (api/contact.js). False if it did not go out. */
async function sendFromSite(data) {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok && (await res.json()).success === true;
  } catch {
    return false;
  }
}

const inputClass =
  "w-full border border-border bg-ink px-4 py-3 text-base text-cream transition-colors placeholder:text-muted focus:border-accent disabled:opacity-60";

const contactInfo = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: "✉",
  },
  {
    label: "GitHub",
    value: "github.com/siv3sh",
    href: "https://github.com/siv3sh",
    icon: "⌥",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/siv3sh",
    href: "https://linkedin.com/in/siv3sh",
    icon: "◈",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { push } = useToast();

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await copyText(CONTACT_EMAIL);
      push("Email copied", "accent");
    } catch {
      push("Could not copy — use mailto instead");
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stops = [
      riseOnScroll(section, section.querySelectorAll(".contact-channel"), {
        y: 18,
        duration: 700,
        staggerMs: 80,
      }),
      riseOnScroll(formRef.current, formRef.current, { y: 22, duration: 800 }),
    ];

    return () => stops.forEach((stop) => stop());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    setStatus("sending");
    setErrorMsg("");

    if (await sendFromSite({ name, email, message })) {
      setStatus("success");
      return;
    }

    // Backup: Web3Forms
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: "Portfolio website",
          subject: `Portfolio inquiry from ${name}`,
          name,
          email,
          message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) {
        throw new Error("Not accepted");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        controller.signal.aborted
          ? "This is taking too long, so your message may not have arrived. Try again, or email me:"
          : err instanceof TypeError
            ? "Could not reach the mail service. Check your connection and try again, or email me:"
            : "Your message could not be sent. Try again, or email me:"
      );
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="immersive-section relative px-6 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          sectionKey="contact"
          title="Tell me about your project"
          subtitle="You'll get a reply within 1–2 days, with honest feedback on fit, scope and timeline."
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="min-w-0 space-y-4 lg:col-span-2">
            {contactInfo.map((item) =>
              item.label === "Email" ? (
                <div
                  key={item.label}
                  className="contact-channel glass interactive-card flex items-center gap-4 border border-border p-5 hover:border-accent"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tech text-[11px] tracking-widest text-muted uppercase">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      className="mt-0.5 block truncate text-sm text-cream transition-colors hover:text-accent"
                    >
                      {item.value}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 border border-border px-2.5 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    Copy
                  </button>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel glass interactive-card group flex items-center gap-4 border border-border p-5 hover:border-accent"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] tracking-widest text-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-cream transition-colors group-hover:text-accent">
                      {item.value}
                    </p>
                  </div>
                </a>
              )
            )}

            <div className="contact-channel glass mt-2 border border-border p-5">
              <p className="font-mono-tech text-xs tracking-widest text-accent uppercase">
                What you can expect
              </p>
              <ul className="mt-4 space-y-2.5">
                {contactAssurances.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-cream-muted">
                    <span className="shrink-0 text-accent">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div ref={formRef} className="min-w-0 lg:col-span-3">
            <form onSubmit={handleSubmit} className="gradient-border h-full">
              <div className="gradient-border-inner p-6 md:p-8">
                {status === "success" ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-none border border-accent text-xl text-accent">
                      ✓
                    </div>
                    <p className="font-heading text-2xl font-medium tracking-[-0.03em] text-cream">
                      Message received
                    </p>
                    <p className="mt-3 max-w-sm text-sm text-cream-muted">
                      Thanks for reaching out. {profile.firstName} will review your note and get
                      back to you within 1–2 days with next steps.
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="mb-2 font-heading text-xl font-medium tracking-[-0.03em] text-cream">
                      Message {profile.firstName}
                    </p>
                    <p className="mb-6 text-sm text-muted">
                      A few sentences on your goal, timeline, and budget range is enough to start.
                    </p>

                    <div className="mb-5">
                      <label
                        htmlFor="name"
                        className="mb-2 block font-mono-tech text-[11px] tracking-widest text-muted uppercase"
                      >
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        disabled={status === "sending"}
                        className={inputClass}
                        placeholder="Jane Smith"
                      />
                    </div>

                    <div className="mb-5">
                      <label
                        htmlFor="email"
                        className="mb-2 block font-mono-tech text-[11px] tracking-widest text-muted uppercase"
                      >
                        Work email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={status === "sending"}
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="message"
                        className="mb-2 block font-mono-tech text-[11px] tracking-widest text-muted uppercase"
                      >
                        Project details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        disabled={status === "sending"}
                        className={`${inputClass} resize-none`}
                        placeholder="What problem are you solving? What's your ideal timeline? Any tech constraints?"
                      />
                    </div>

                    {status === "error" && (
                      <p className="mb-4 text-center text-sm text-red-600" role="alert">
                        {errorMsg}{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="link-underline">
                          {CONTACT_EMAIL}
                        </a>
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-neon w-full py-4 disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === "sending"
                        ? "Sending…"
                        : "Send message"}
                    </button>
                    <p className="mt-4 text-center text-xs text-muted">
                      Prefer email?{" "}
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="link-underline"
                      >
                        Copy {CONTACT_EMAIL}
                      </button>
                    </p>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
