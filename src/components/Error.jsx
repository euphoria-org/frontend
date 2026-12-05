import React from "react";
import { Link, useLocation } from "react-router-dom";
import PageShell from "./landing/PageShell";
import TestMark from "./landing/TestMark";

const destinations = [
  { key: "mbti", label: "MBTI personality test", to: "/test" },
  { key: "perma", label: "PERMA wellbeing test", to: "/perma-test" },
  { key: "iq", label: "IQ reasoning test", to: "/iq-test" },
  { key: "eq", label: "EQ emotional intelligence test", to: "/eq-test" },
];

export default function Error() {
  const { pathname } = useLocation();
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 60% 55% at 50% 40%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 50% 40%, #000 20%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:py-32">
          <p
            className="animate-rise bg-gradient-to-b from-ink to-ink/30 bg-clip-text text-[7rem] font-bold leading-none tracking-[-0.06em] text-transparent sm:text-[10rem]"
            aria-hidden="true"
          >
            404
          </p>
          <h1 className="animate-rise mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink [animation-delay:60ms] sm:text-4xl">
            This page doesn't exist
          </h1>
          <p className="animate-rise mt-3 max-w-md text-[15px] leading-relaxed text-muted [animation-delay:120ms]">
            We couldn't find <span className="break-all font-medium text-ink">{pathname}</span>. The link may be old or
            mistyped.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap justify-center gap-3 [animation-delay:180ms]">
            <Link to="/" className="rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
              Go to the home page
            </Link>
            <Link to="/contact" className="rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:border-muted/40">
              Report a broken link
            </Link>
          </div>

          <div className="mt-14 w-full">
            <p className="text-sm text-muted">Or pick up a test</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {destinations.map((d) => (
                <li key={d.to}>
                  <Link
                    to={d.to}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white p-3 text-left text-sm font-medium text-ink transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(20,35,42,0.35)]"
                  >
                    <TestMark test={d.key} className="h-9 w-9" />
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
