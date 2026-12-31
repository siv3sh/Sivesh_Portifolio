import { resumeDoc } from "../data/resume";
import { useNow } from "../hooks/useNow";
import { useScrollReveal } from "../hooks/useScrollReveal";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Mar 2025" -> months since year 0; "Present" -> now */
function toMonths(label, now) {
  if (/present/i.test(label)) {
    return now.getUTCFullYear() * 12 + now.getUTCMonth();
  }
  const [mon, year] = label.trim().split(/\s+/);
  return Number(year) * 12 + Math.max(0, MONTHS.indexOf(mon));
}

function parsePeriod(period, now) {
  const [start, end] = period.split(/\s*[–-]\s*/);
  const ongoing = /present/i.test(end);
  // A finished period runs to the end of its last month
  return { start: toMonths(start, now), end: toMonths(end, now) + (ongoing ? 0 : 1), ongoing };
}

const ROWS = [
  ...resumeDoc.education.map((e) => ({
    kind: "study",
    title: e.degree.replace("M.Sc. Artificial Intelligence and Machine Learning", "MSc AI & ML"),
    org: e.school.replace(" (Deemed to be University)", " University"),
    period: e.period,
  })),
  ...resumeDoc.experience.map((x) => ({
    kind: "work",
    title: x.role,
    org: x.company,
    period: x.period,
  })),
];

function buildTimeline(now) {
  const rows = ROWS.map((row) => ({ ...row, ...parsePeriod(row.period, now) })).sort(
    (a, b) => a.start - b.start
  );
  const axisStart = Math.floor(rows[0].start / 12) * 12;
  const axisEnd = (Math.floor(Math.max(...rows.map((r) => r.end)) / 12) + 1) * 12;
  const span = axisEnd - axisStart;
  return {
    rows,
    years: Array.from({ length: span / 12 }, (_, i) => axisStart / 12 + i),
    pct: (m) => `${((m - axisStart) / span) * 100}%`,
  };
}

/**
 * Career at a glance — study and work on one shared time axis.
 * Built from resume.js so it stays in step with the resume.
 */
export default function CareerTimeline() {
  const { ref, visible } = useScrollReveal(0.15);
  const { rows, years, pct } = buildTimeline(useNow());

  return (
    <figure ref={ref} className="mt-10 border-t border-border pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <figcaption className="font-mono-tech text-[11px] tracking-[0.2em] text-accent uppercase">
          [Path at a glance]
        </figcaption>
        <div className="flex items-center gap-4 font-mono-tech text-[11px] tracking-[0.14em] text-muted uppercase">
          <span className="flex items-center gap-2">
            <span className="h-2 w-4 bg-[var(--color-border-strong)]" aria-hidden="true" /> Study
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-4 bg-accent" aria-hidden="true" /> Work
          </span>
        </div>
      </div>

      <div className="relative mt-6">
        {/* Year gridlines */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {years.map((y) => (
            <span
              key={y}
              className="absolute top-0 bottom-6 w-px bg-border"
              style={{ left: pct(y * 12) }}
            />
          ))}
        </div>

        <ol className="relative space-y-4">
          {rows.map((row, i) => (
            <li key={`${row.title}-${row.org}`}>
              <p className="text-sm leading-snug text-cream">
                <span className="font-medium">{row.title}</span>
                <span className="text-cream-muted"> · {row.org}</span>
              </p>
              <p className="mt-0.5 font-mono-tech text-[11px] tracking-[0.12em] text-muted uppercase">
                {row.period}
              </p>
              <div className="relative mt-2 h-2.5" aria-hidden="true">
                <span
                  className={`absolute inset-y-0 origin-left transition-transform duration-700 ease-out ${
                    row.kind === "work" ? "bg-accent" : "bg-[var(--color-border-strong)]"
                  }`}
                  style={{
                    left: pct(row.start),
                    width: `calc(${pct(row.end)} - ${pct(row.start)})`,
                    transform: visible ? "scaleX(1)" : "scaleX(0)",
                    transitionDelay: `${i * 120}ms`,
                  }}
                />
                {row.ongoing && (
                  <span
                    className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 border-2 border-accent bg-ink transition-opacity duration-300 ${
                      visible ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ left: `calc(${pct(row.end)} - 5px)`, transitionDelay: `${i * 120 + 600}ms` }}
                  />
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Year labels */}
        <div className="relative mt-3 h-4" aria-hidden="true">
          {years.map((y) => (
            <span
              key={y}
              className="absolute -translate-x-1/2 font-mono-tech text-[11px] tracking-[0.08em] text-muted first:translate-x-0"
              style={{ left: pct(y * 12) }}
            >
              {y}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
