import React from "react";
import PageShell from "../landing/PageShell";
import { AboutHero, Card, ClosingCta, HonestNotes, LightLink, PrimaryLink, Section, SecondaryLink } from "./AboutKit";

const areas = [
  ["Logical reasoning", "Following rules and drawing valid conclusions from what you're given."],
  ["Pattern recognition", "Spotting the rule behind a sequence and predicting what comes next."],
  ["Verbal comprehension", "Understanding words, analogies and the relationships between ideas."],
  ["Numerical ability", "Working with numbers, series and quantities quickly and accurately."],
  ["Spatial reasoning", "Picturing shapes and how they rotate, fold or fit together."],
];

// Share of people in each range on a scale with mean 100 and standard deviation 15.
const bands = [
  ["Below 70", "about 2%"],
  ["70–84", "about 14%"],
  ["85–115", "about 68%"],
  ["116–130", "about 14%"],
  ["Above 130", "about 2%"],
];

// Bell curve with the ranges shaded.
const Curve = () => {
  const W = 640, H = 170;
  const xs = Array.from({ length: 121 }, (_, i) => 40 + i);
  const y = (x) => Math.exp(-((x - 100) ** 2) / (2 * 15 * 15));
  const px = (x) => ((x - 40) / 120) * W;
  const py = (x) => H - y(x) * (H - 10);
  const path = (from, to) =>
    xs.filter((x) => x >= from && x <= to).map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(x).toFixed(1)}`).join(" ");
  const area = (from, to) => `${path(from, to)} L${px(to)},${H} L${px(from)},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full" role="img" aria-label="Bell curve of scores: about 68% of people score between 85 and 115">
      <path d={area(40, 70)} fill="var(--color-indigo)" fillOpacity="0.08" />
      <path d={area(70, 85)} fill="var(--color-indigo)" fillOpacity="0.16" />
      <path d={area(85, 115)} fill="var(--color-indigo)" fillOpacity="0.28" />
      <path d={area(115, 130)} fill="var(--color-indigo)" fillOpacity="0.16" />
      <path d={area(130, 160)} fill="var(--color-indigo)" fillOpacity="0.08" />
      <path d={path(40, 160)} fill="none" stroke="var(--color-indigo)" strokeWidth="2" />
      <line x1="0" x2={W} y1={H} y2={H} stroke="var(--color-line)" />
      {[55, 70, 85, 100, 115, 130, 145].map((t) => (
        <text key={t} x={px(t)} y={H + 18} textAnchor="middle" fontSize="12" fill="var(--color-muted)">{t}</text>
      ))}
      <text x={px(100)} y={py(100) + 40} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-indigo)">68%</text>
    </svg>
  );
};

const AboutIq = () => (
  <PageShell>
    <AboutHero
      test="iq"
      title="How you reason through problems"
      intro="Euphoria's IQ test is a set of multiple-choice problems across five areas of reasoning. Your answers are turned into an estimated score on the familiar IQ scale, where 100 is average."
      facts={[
        ["Measures", "Five areas of reasoning"],
        ["Time", "60-minute limit"],
        ["You get", "An estimated score and how you did in each area"],
      ]}
      cta={<PrimaryLink to="/iq-test">Take the IQ test</PrimaryLink>}
      secondary={<SecondaryLink to="/faq">Read the FAQ</SecondaryLink>}
    />

    <Section title="What the test covers" intro="Questions vary in difficulty and come from five areas. Your report shows how you did in each one." tone="white">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {areas.map(([name, text], i) => (
          <Card key={name} title={name} accent={i % 2 ? "var(--color-teal)" : "var(--color-indigo)"}>
            {text}
          </Card>
        ))}
      </div>
    </Section>

    <Section
      title="How the IQ scale works"
      intro="IQ scores are set so that the average is 100 and most people fall close to it. Each 15 points is one standard deviation from the average."
    >
      <div className="grid gap-8 rounded-3xl border border-line bg-white p-6 lg:grid-cols-[1.6fr_1fr] lg:p-8">
        <Curve />
        <table className="w-full self-center text-sm">
          <caption className="sr-only">Share of people in each score range</caption>
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="pb-2 font-medium">Score</th>
              <th className="pb-2 text-right font-medium">Share of people</th>
            </tr>
          </thead>
          <tbody>
            {bands.map(([range, share]) => (
              <tr key={range} className="border-b border-line last:border-0">
                <td className="py-2.5 font-medium tabular-nums text-ink">{range}</td>
                <td className="py-2.5 text-right tabular-nums text-muted">{share}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <Section title="Getting an accurate result" tone="white">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Pick a quiet hour" accent="var(--color-indigo)">
          Take the test when you're rested and won't be interrupted. The timer keeps running once you start.
        </Card>
        <Card title="Work on your own" accent="var(--color-teal)">
          Don't use a calculator, search or help from others. The score is only meaningful if it reflects your own reasoning.
        </Card>
        <Card title="Don't get stuck" accent="var(--color-sage)">
          If a question takes too long, make your best guess and move on so you have time for the rest.
        </Card>
      </div>
    </Section>

    <HonestNotes
      items={[
        ["An estimate, not a clinical IQ", "Proper IQ tests are given in person by a trained psychologist and compared against large, representative groups. This online test gives a rough estimate."],
        ["One slice of intelligence", "Reasoning puzzles don't measure creativity, practical skill, emotional intelligence or knowledge, all of which matter in life."],
        ["Scores can move", "Sleep, stress, language and familiarity with this kind of puzzle all affect results. Practice on similar questions tends to raise scores."],
        ["Not for big decisions", "Don't use this result to judge yourself or others, or to make education or job decisions on its own."],
      ]}
    />

    <ClosingCta
      title="Ready to try it?"
      text="Set aside up to an hour somewhere quiet, then start when you're ready."
      cta={<LightLink to="/iq-test">Take the IQ test</LightLink>}
    />
  </PageShell>
);

export default AboutIq;
