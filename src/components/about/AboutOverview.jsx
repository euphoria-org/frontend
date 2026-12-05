import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../landing/PageShell";
import TestMark from "../landing/TestMark";
import { Card, ClosingCta, Container, LightLink, Section } from "./AboutKit";

const tests = [
  { key: "mbti", name: "MBTI", title: "Personality type", text: "How you prefer to direct energy, take in information, decide and plan.", to: "/about/mbti" },
  { key: "perma", name: "PERMA", title: "Wellbeing", text: "How you're doing across five pillars that help people flourish.", to: "/about/perma" },
  { key: "iq", name: "IQ", title: "Reasoning", text: "How you work through logic, pattern, verbal, number and spatial problems.", to: "/about/iq" },
  { key: "eq", name: "EQ", title: "Emotional intelligence", text: "How you understand and handle emotions in yourself and others.", to: "/about/eq" },
];

const AboutOverview = () => (
  <PageShell>
    <section className="border-b border-line">
      <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h1 className="animate-rise max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl">
          Self-knowledge you can actually use
        </h1>
        <p className="animate-rise text-lg leading-relaxed text-muted [animation-delay:80ms]">
          Euphoria brings together well-known psychology tests, explains your results in plain language and keeps them
          in one place, so you can see patterns across your personality, wellbeing and thinking, and how they change.
        </p>
      </Container>
    </section>

    <Section title="The tests" intro="Each one looks at a different side of you. Read how a test works before you take it." tone="white">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {tests.map((t) => (
          <Link
            key={t.key}
            to={t.to}
            className="group flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow hover:shadow-[0_20px_50px_-28px_rgba(20,35,42,0.35)]"
          >
            <TestMark test={t.key} className="h-12 w-12" rounded="rounded-xl" />
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{t.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{t.text}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal transition-all group-hover:gap-2.5">
              About {t.name}
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </Section>

    <Section title="What we believe">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Plain language" accent="var(--color-teal)">
          Results should make sense without a psychology degree. We explain what scores mean and what to do with them.
        </Card>
        <Card title="Honest about limits" accent="var(--color-marigold)">
          Every test page says what the test can and can't tell you. None of them is a diagnosis, and none should be used to judge people.
        </Card>
        <Card title="Your results are yours" accent="var(--color-sage)">
          Results are saved to your account so you can come back to them. If you want your data removed, ask us on the contact page.
        </Card>
      </div>
    </Section>

    <ClosingCta
      title="Not sure where to start?"
      text="Most people begin with MBTI. It takes no special preparation and gives you a lot to think about."
      cta={<LightLink to="/test">Take the MBTI test</LightLink>}
    />
  </PageShell>
);

export default AboutOverview;
