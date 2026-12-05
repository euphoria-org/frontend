import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import TestMark from "./TestMark";

/*
  Scroll-driven parallax section. The section is tall; an inner stage is pinned to the
  screen while you scroll through it. Scroll progress is written to the CSS variable --t
  (0 → 1, eased), and every layer moves at its own speed from that one value, so React
  never re-renders while scrolling. With reduced motion, --t stays at 1 (the final layout).
*/

const cards = [
  { key: "mbti", label: "Personality", value: "INFJ", note: "The Advocate", from: ["-42vw", "-34vh", "-14deg"], depth: 1 },
  { key: "perma", label: "Wellbeing", value: "7.8 / 10", note: "+0.9 since July", from: ["40vw", "-38vh", "12deg"], depth: 1.25 },
  { key: "iq", label: "Reasoning", value: "118", note: "Above average", from: ["-38vw", "40vh", "10deg"], depth: 0.85 },
  { key: "eq", label: "Emotional intelligence", value: "72 / 100", note: "Strong", from: ["44vw", "36vh", "-12deg"], depth: 1.1 },
];

const ease = (x) => 1 - Math.pow(1 - x, 3);

const ParallaxShowcase = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--t", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      // Finish the motion at 80% of the scroll so the settled layout holds for a moment.
      const raw = span > 0 ? Math.min(1, Math.max(0, -r.top / (span * 0.8))) : 1;
      el.style.setProperty("--t", ease(raw).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="relative h-[260vh] bg-paper [--t:0]" aria-label="All four tests in one profile">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden pt-16">
        {/* Layer 1: expanding rings */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute rounded-full border border-teal/15"
              style={{
                width: `${i * 22}rem`,
                height: `${i * 22}rem`,
                transform: `scale(calc(0.6 + var(--t) * ${0.35 + i * 0.12}))`,
                opacity: `calc(0.25 + var(--t) * 0.6)`,
              }}
            />
          ))}
        </div>
        {/* Layer 2: soft glow, drifts slower than the content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] rounded-full opacity-50 blur-3xl"
          style={{
            background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-sage) 45%, transparent), transparent)",
            transform: "translate3d(-50%, calc(-50% + (1 - var(--t)) * 18vh), 0)",
          }}
        />

        <div className="relative z-10 flex w-full max-w-[1600px] flex-col items-center px-4 sm:px-6 lg:px-10">
          {/* Layer 3: heading rises into place */}
          <h2
            className="max-w-3xl text-balance text-center text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl"
            style={{ transform: "translate3d(0, calc((1 - var(--t)) * 6vh), 0)" }}
          >
            Four tests. One picture of you.
          </h2>
          <p
            className="mt-3 max-w-xl text-center text-[15px] text-muted sm:mt-5 sm:text-lg"
            style={{ transform: "translate3d(0, calc((1 - var(--t)) * 9vh), 0)" }}
          >
            Each test shows a different side of you. Together they show how your personality, wellbeing and
            thinking fit together.
          </p>

          {/* Layer 4: cards fly in from the corners, each at its own depth */}
          <ul className="mt-6 grid w-full max-w-5xl grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-4">
            {cards.map((c) => (
              <li
                key={c.key}
                className="rounded-2xl border border-line bg-white p-3 shadow-[0_24px_60px_-28px_rgba(20,35,42,0.4)] will-change-transform sm:p-5"
                style={{
                  transform: `translate3d(calc((1 - var(--t)) * ${c.from[0]} * ${c.depth}), calc((1 - var(--t)) * ${c.from[1]} * ${c.depth}), 0) rotate(calc((1 - var(--t)) * ${c.from[2]}))`,
                  opacity: "calc(0.15 + var(--t) * 0.85)",
                }}
              >
                <div className="flex items-center justify-between">
                  <TestMark test={c.key} className="h-8 w-8 sm:h-10 sm:w-10" />
                  <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] text-muted">Sample</span>
                </div>
                <p className="mt-3 text-xs text-muted sm:mt-4">{c.label}</p>
                <p className="text-xl font-semibold tabular-nums tracking-tight text-ink sm:text-2xl">{c.value}</p>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">{c.note}</p>
              </li>
            ))}
          </ul>

          {/* Layer 5: closing line appears once the cards have landed */}
          <div
            className="mt-6 flex flex-col items-center gap-3 sm:mt-10 sm:gap-4"
            style={{
              opacity: "clamp(0, calc((var(--t) - 0.75) * 4), 1)",
              transform: "translate3d(0, calc((1 - var(--t)) * 4vh), 0)",
            }}
          >
            <p className="text-center text-sm text-muted">All saved to your dashboard, and Aura can see how they connect.</p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-teal"
            >
              Create your free account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParallaxShowcase;
