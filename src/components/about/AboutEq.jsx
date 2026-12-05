import React from "react";
import PageShell from "../landing/PageShell";
import { AboutHero, Card, ClosingCta, HonestNotes, LightLink, PrimaryLink, SecondaryLink, Section } from "./AboutKit";

const areas = [
  {
    name: "Self-awareness",
    what: "Noticing and naming your own emotions as they happen, and understanding what triggers them.",
    looks: "You can tell the difference between being tired, anxious and irritated, and you know which situations bring each on.",
  },
  {
    name: "Self-management",
    what: "Handling your emotions so they inform your choices without taking over.",
    looks: "You can pause before replying to a frustrating message, and you recover from setbacks without staying stuck.",
  },
  {
    name: "Social awareness",
    what: "Reading how other people feel and understanding the mood of a group.",
    looks: "You notice when a friend is quieter than usual, or when a meeting has gone tense before anyone says so.",
  },
  {
    name: "Relationship management",
    what: "Using emotional understanding to communicate clearly, resolve conflict and support others.",
    looks: "You can give honest feedback kindly, and disagreements tend to end with both people feeling heard.",
  },
];

const AboutEq = () => (
  <PageShell>
    <AboutHero
      test="eq"
      title="How you understand and use emotions"
      intro="Emotional intelligence (EQ) is the ability to recognise, understand and manage emotions in yourself and others. Unlike IQ, it's widely seen as a set of skills you can build with practice."
      facts={[
        ["Measures", "Four areas of emotional intelligence"],
        ["Time", "No time limit"],
        ["You get", "A 0–100 score for each area and ways to strengthen it"],
      ]}
      cta={<PrimaryLink to="/eq-test">Take the EQ test</PrimaryLink>}
      secondary={<SecondaryLink to="/faq">Read the FAQ</SecondaryLink>}
    />

    <Section
      title="The four areas"
      intro="The idea was introduced by psychologists Peter Salovey and John Mayer in 1990 and popularised by Daniel Goleman in 1995. Most models group it into four areas."
      tone="white"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {areas.map((a, i) => (
          <div key={a.name} className="rounded-2xl border border-line bg-paper p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose/15 font-semibold text-rose">{i + 1}</span>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{a.name}</h3>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{a.what}</p>
            <div className="mt-4 rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-ink">
              <span className="font-medium">What it looks like: </span>
              {a.looks}
            </div>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Why it matters">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="At work" accent="var(--color-rose)">
          Handling pressure, giving and taking feedback, and working through disagreements all lean on emotional skills.
        </Card>
        <Card title="In relationships" accent="var(--color-sage)">
          Noticing how others feel and expressing your own needs clearly helps people feel understood.
        </Card>
        <Card title="For your wellbeing" accent="var(--color-teal)">
          Naming and managing emotions makes stress easier to cope with and links closely to the PERMA pillars.
        </Card>
      </div>
    </Section>

    <HonestNotes
      items={[
        ["Self-reported", "Like most EQ questionnaires, ours asks how you usually think and act. Honest answers give the most useful result."],
        ["Skills, not fixed traits", "EQ can grow with practice. A lower score shows where to focus, not a limit on who you can be."],
      ]}
    />

    <ClosingCta
      title="See where you stand"
      text="24 statements, no time limit. Answer as you usually are, not as you'd like to be."
      cta={<LightLink to="/eq-test">Take the EQ test</LightLink>}
    />
  </PageShell>
);

export default AboutEq;
