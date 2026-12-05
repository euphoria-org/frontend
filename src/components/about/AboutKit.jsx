import React from "react";
import { Link } from "react-router-dom";
import TestMark from "../landing/TestMark";
import { testColors } from "../landing/testColors";

/* Shared building blocks for the About pages of each test. */

export const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
);

export const AboutHero = ({ test, title, intro, facts, cta, secondary }) => {
  const c = testColors[test];
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
        style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${c} 35%, transparent), transparent)` }}
      />
      <Container className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div className="animate-rise">
          <TestMark test={test} className="h-14 w-14" rounded="rounded-2xl" />
          <h1 className="mt-8 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {cta}
            {secondary}
          </div>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-white p-5">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="mt-1 font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};

export const PrimaryLink = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-teal"
  >
    {children}
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </Link>
);

export const SecondaryLink = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:border-muted/40"
  >
    {children}
  </Link>
);

export const Section = ({ title, intro, children, tone = "paper", id }) => (
  <section id={id} className={`scroll-mt-16 border-b border-line ${tone === "white" ? "bg-white" : "bg-paper"}`}>
    <Container className="py-16 sm:py-24">
      <div className="max-w-3xl">
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.4rem]">{title}</h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </Container>
  </section>
);

export const Card = ({ title, children, accent, className = "" }) => (
  <div className={`rounded-2xl border border-line bg-white p-6 ${className}`}>
    {accent && <span className="mb-4 block h-1 w-10 rounded-full" style={{ background: accent }} aria-hidden="true" />}
    {title && <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>}
    <div className={`text-[15px] leading-relaxed text-muted ${title ? "mt-2" : ""}`}>{children}</div>
  </div>
);

export const HonestNotes = ({ items }) => (
  <Section title="What this test can and can't tell you" tone="white">
    <div className="grid gap-4 md:grid-cols-2">
      {items.map(([title, text]) => (
        <div key={title} className="flex gap-4 rounded-2xl border border-line bg-paper p-6">
          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 7v4M8 4.5h.01" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <h3 className="font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export const ClosingCta = ({ title, text, cta }) => (
  <section className="bg-night text-white">
    <Container className="flex flex-col items-start justify-between gap-8 py-16 sm:py-20 md:flex-row md:items-center">
      <div className="max-w-xl">
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
        <p className="mt-3 text-white/65">{text}</p>
      </div>
      {cta}
    </Container>
  </section>
);

export const LightLink = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-night hover:bg-mist"
  >
    {children}
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </Link>
);
