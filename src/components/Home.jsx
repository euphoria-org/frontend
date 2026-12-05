import React from "react";
import { Link } from "react-router-dom";
import SiteHeader from "./landing/SiteHeader";
import SiteFooter from "./landing/SiteFooter";
import ResultsBento from "./landing/ResultsBento";
import ParallaxShowcase from "./landing/ParallaxShowcase";
import ProductTour from "./landing/ProductTour";
import TestMark from "./landing/TestMark";
import useParallax from "./landing/useParallax";
import useSmoothScroll from "./landing/useSmoothScroll";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const tests = [
  {
    key: "mbti",
    name: "MBTI",
    title: "Personality type",
    text: "Find your four-letter type across 16 personalities.",
    time: "No time limit",
    to: "/test",
    color: "var(--color-teal)",
  },
  {
    key: "perma",
    name: "PERMA",
    title: "Wellbeing",
    text: "Score the five pillars of a flourishing life, 0 to 10.",
    time: "No time limit",
    to: "/perma-test",
    color: "var(--color-marigold)",
  },
  {
    key: "iq",
    name: "IQ",
    title: "Reasoning",
    text: "Timed logic, pattern, verbal, number and spatial problems.",
    time: "60-min limit",
    to: "/iq-test",
    color: "var(--color-indigo)",
  },
  {
    key: "eq",
    name: "EQ",
    title: "Emotional intelligence",
    text: "Self-awareness, regulation and empathy.",
    time: "No time limit",
    to: "/eq-test",
    color: "var(--color-rose)",
  },
];

const foundations = [
  "Myers–Briggs type theory",
  "Seligman's PERMA model",
  "Fluid reasoning research",
  "Emotional intelligence research",
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const GridBackdrop = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 ${className}`}
    style={{
      backgroundImage:
        "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
      backgroundSize: "64px 64px",
      maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 25%, transparent 75%)",
      WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 25%, transparent 75%)",
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

const Hero = () => (
  <section className="relative overflow-hidden">
    <GridBackdrop />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-24 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full opacity-40 blur-3xl"
      style={{ background: "radial-gradient(closest-side, var(--color-sage), transparent)" }}
    />
    <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
      <h1 className="animate-rise text-balance text-[2.6rem] font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-6xl md:text-7xl">
        Understand how{" "}
        <span className="bg-gradient-to-r from-teal to-sage bg-clip-text text-transparent">your mind</span>{" "}
        works.
      </h1>
      <p className="animate-rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted [animation-delay:80ms]">
        Research-based tests for personality, wellbeing and reasoning. Free to
        take, explained in plain language, and saved to your dashboard.
      </p>
      <div className="animate-rise mt-9 flex flex-wrap justify-center gap-3 [animation-delay:160ms]">
        <Link
          to="/test"
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-teal"
        >
          Start the MBTI test <Arrow />
        </Link>
        <a
          href="#tests"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:border-muted/40"
        >
          Browse all tests
        </a>
      </div>
    </div>
  </section>
);

const TestStrip = () => (
  <section id="tests" className="scroll-mt-16 border-y border-line bg-white">
    <div className="mx-auto grid max-w-[1600px] gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
      {tests.map((t) => {
        const inner = (
          <>
            <div className="flex items-start justify-between">
              <TestMark test={t.key} className="h-10 w-10" rounded="rounded-xl" />
              <span className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{t.time}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{t.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.text}</p>
            <span
              className={`mt-6 inline-flex items-center gap-1.5 text-sm font-medium ${
                t.to ? "text-teal group-hover:gap-2.5" : "text-muted"
              } transition-all`}
            >
              {t.to ? <>{t.cta || `Take the ${t.name} test`} <Arrow /></> : "We'll let you know when it's ready"}
            </span>
          </>
        );
        const cls = "group block bg-white p-6 sm:p-7";
        return t.to ? (
          <Link key={t.key} to={t.to} className="group block bg-white p-6 transition-colors hover:bg-paper sm:p-7">
            {inner}
          </Link>
        ) : (
          <div key={t.key} className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  </section>
);

const Foundations = () => (
  <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
    <div className="flex flex-col items-center gap-5 md:flex-row md:justify-between">
      <p className="shrink-0 text-sm text-muted">Built on established psychology</p>
      <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[15px] font-semibold tracking-tight text-ink/55">
        {foundations.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  </section>
);

/* --- How it works (LangChain-style flow) --------------------------- */

const steps = [
  {
    title: "Answer honestly",
    text: "Short statements, no right or wrong answers. Go with your first instinct.",
    ui: (
      <div className="grid gap-2">
        <p className="text-sm font-medium text-ink">I feel energised after time alone.</p>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`flex h-8 flex-1 items-center justify-center rounded-md border text-xs ${
                n === 4 ? "border-teal bg-teal text-white" : "border-line bg-white text-muted"
              }`}
            >
              {n}
            </span>
          ))}
        </div>
        <div className="flex justify-between text-[11px] text-muted">
          <span>Disagree</span>
          <span>Agree</span>
        </div>
      </div>
    ),
  },
  {
    title: "Read your report",
    text: "Scores, strengths, blind spots and what they mean day to day.",
    ui: (
      <div className="grid gap-2 text-sm">
        {[
          ["Strength", "Reads people well"],
          ["Watch for", "Over-committing"],
          ["At work", "Thrives with purpose"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 rounded-md border border-line bg-white px-3 py-2">
            <span className="text-muted">{k}</span>
            <span className="text-right font-medium text-ink">{v}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Ask the guide",
    text: "Turn results into next steps for work, study and relationships.",
    ui: (
      <div className="grid gap-2 text-sm">
        <div className="ml-auto rounded-xl rounded-br-sm bg-ink px-3 py-2 text-white">Careers that suit INFJs?</div>
        <div className="rounded-xl rounded-bl-sm border border-line bg-white px-3 py-2 text-ink">
          Counselling, writing, design research…
        </div>
      </div>
    ),
  },
];

const HowItWorks = () => (
  <section id="how-it-works" className="scroll-mt-16 border-t border-line bg-white">
    <div className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28">
      <h2 className="text-center text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.6rem]">
        From questions to clarity
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted">
        Every test follows the same three steps, so you always know where you are.
      </p>
      <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
        <div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-5 hidden border-t border-dashed border-line md:block"
        />
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex flex-col">
            <span className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-sm font-semibold text-ink">
              {i + 1}
            </span>
            <h3 className="mt-5 text-center text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
            <p className="mx-auto mt-1.5 max-w-xs text-center text-sm leading-relaxed text-muted">{s.text}</p>
            <div className="mt-6 flex-1 rounded-xl border border-line bg-paper p-4">{s.ui}</div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* --- Dashboard band (Linear-style dark section) -------------------- */

const DashboardBand = () => {
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const vals = [6.9, 7.1, 7.0, 7.4, 7.6, 7.8];
  const W = 760, H = 190, pad = 8;
  const px = (i) => pad + (i / (vals.length - 1)) * (W - pad * 2);
  const py = (v) => H - ((v - 6) / 2.5) * H;
  const line = vals.map((v, i) => `${i ? "L" : "M"}${px(i)},${py(v)}`).join(" ");
  const parallaxRef = useParallax();
  return (
    <section ref={parallaxRef} className="relative overflow-hidden bg-night text-white [--p:0]">
      {/* Parallax layers: glow drifts slowest, headline lags a little, dashboard rises into place. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[55%] h-[28rem] w-[60rem] max-w-[140%] rounded-full opacity-40 blur-3xl will-change-transform"
        style={{
          background: "radial-gradient(closest-side, var(--color-teal-2), transparent)",
          transform: "translate3d(-50%, calc(var(--p) * -140px), 0)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] will-change-transform"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%)",
          transform: "translate3d(0, calc(var(--p) * -60px), 0)",
        }}
      />
      <div className="relative mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <div
          className="grid gap-6 will-change-transform md:grid-cols-2 md:items-end"
          style={{ transform: "translate3d(0, calc(var(--p) * 40px), 0)" }}
        >
          <h2 className="text-balance bg-gradient-to-b from-white to-white/60 bg-clip-text text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-transparent sm:text-6xl">
            Track how you change over time.
          </h2>
          <div className="md:pb-2">
            <p className="max-w-md text-[17px] leading-relaxed text-white/65">
              Retake tests whenever you like. Your dashboard keeps every result, so
              you can see your wellbeing move month by month.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-night hover:bg-mist"
            >
              Open your dashboard <Arrow />
            </Link>
          </div>
        </div>

        <div
          className="mt-14 overflow-hidden rounded-2xl border border-night-line bg-night-2 shadow-[0_30px_100px_-30px_rgba(141,181,150,0.45)] will-change-transform"
          style={{
            transform:
              "perspective(1400px) translate3d(0, calc(max(var(--p), 0) * 110px), 0) rotateX(calc(max(var(--p), 0) * 10deg)) scale(calc(1 - max(var(--p), 0) * 0.05))",
            transformOrigin: "50% 0%",
          }}
        >
          <div className="flex items-center gap-1.5 border-b border-night-line px-4 py-3">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/15" />
            ))}
            <span className="ml-3 text-xs text-white/40">Dashboard</span>
          </div>
          <div className="grid md:grid-cols-[200px_1fr]">
            <aside className="hidden border-r border-night-line p-4 text-sm text-white/55 md:grid md:content-start md:gap-1">
              {["Overview", "MBTI · INFJ", "PERMA history", "IQ results", "Guide chats"].map((x, i) => (
                <span key={x} className={`rounded-md px-2.5 py-1.5 ${i === 2 ? "bg-white/8 text-white" : ""}`}>
                  {x}
                </span>
              ))}
            </aside>
            <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[1.6fr_1fr]">
              <div className="rounded-xl border border-night-line p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="text-white/70">PERMA overall, last 6 months</span>
                  <span className="font-medium text-sage">+0.9 since July</span>
                </div>
                <svg viewBox={`0 0 ${W} ${H + 24}`} className="mt-4 w-full" role="img" aria-label="Sample wellbeing score rising from 6.9 in July to 7.8 in December">
                  {[6.5, 7, 7.5, 8].map((g) => (
                    <line key={g} x1="0" x2={W} y1={py(g)} y2={py(g)} stroke="rgba(255,255,255,0.07)" />
                  ))}
                  <path d={`${line} L${px(vals.length - 1)},${H} L${px(0)},${H} Z`} fill="var(--color-sage)" fillOpacity="0.12" />
                  <path d={line} fill="none" stroke="var(--color-sage)" strokeWidth="2.2" strokeLinejoin="round" />
                  <circle cx={px(vals.length - 1)} cy={py(vals[vals.length - 1])} r="4.5" fill="var(--color-sage)" />
                  {months.map((m, i) => (
                    <text key={m} x={px(i)} y={H + 18} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.45)">
                      {m}
                    </text>
                  ))}
                </svg>
              </div>
              <div className="grid gap-4">
                <div className="rounded-xl border border-night-line p-5">
                  <div className="text-sm text-white/55">Personality</div>
                  <div className="mt-1 text-2xl font-semibold tracking-tight">INFJ</div>
                  <div className="text-sm text-white/55">Taken 14 Oct</div>
                </div>
                <div className="rounded-xl border border-night-line p-5">
                  <div className="text-sm text-white/55">Reasoning</div>
                  <div className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">118</div>
                  <div className="text-sm text-white/55">Higher than about 88% of people</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCta = () => (
  <section className="relative overflow-hidden">
    <GridBackdrop />
    <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
        Start with the question on your mind.
      </h2>
      <p className="mt-4 max-w-lg text-muted">
        Curious who you are? Take MBTI. Wondering how you're doing? Take PERMA.
        Want a challenge? Try the IQ test.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/test" className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
          Start the MBTI test <Arrow />
        </Link>
        <Link to="/signup" className="inline-flex items-center rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:border-muted/40">
          Create a free account
        </Link>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */

const Home = () => {
  useSmoothScroll();
  return (
  <div className="min-h-screen bg-paper text-ink antialiased">
    <SiteHeader />
    <main>
      <Hero />
      <TestStrip />
      <Foundations />
      <ProductTour />
      <ParallaxShowcase />
      <ResultsBento />
      <HowItWorks />
      <DashboardBand />
      <FinalCta />
    </main>
    <SiteFooter />
  </div>
  );
};

export default Home;
