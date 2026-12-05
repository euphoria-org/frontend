import React from "react";
import PageShell from "../landing/PageShell";
import { AboutHero, Card, ClosingCta, HonestNotes, LightLink, PrimaryLink, Section, SecondaryLink } from "./AboutKit";

const pillars = [
  {
    letter: "P",
    name: "Positive emotion",
    what: "How often you feel joy, gratitude, calm, hope and interest in everyday life.",
    try: "Each evening, write down three things that went well and why.",
    color: "var(--color-marigold)",
  },
  {
    letter: "E",
    name: "Engagement",
    what: "How often you're absorbed in what you do, losing track of time because it uses your strengths.",
    try: "Block one hour this week for a task that challenges you just enough, with your phone in another room.",
    color: "var(--color-teal)",
  },
  {
    letter: "R",
    name: "Relationships",
    what: "Whether you feel supported, cared for and connected to the people around you.",
    try: "Reach out to one person you've lost touch with and suggest a short call or walk.",
    color: "var(--color-sage)",
  },
  {
    letter: "M",
    name: "Meaning",
    what: "A sense that your life matters and is connected to something bigger than yourself.",
    try: "Write a few lines on what you'd want people to say your work or care made possible.",
    color: "var(--color-indigo)",
  },
  {
    letter: "A",
    name: "Accomplishment",
    what: "Working towards goals, making progress and feeling capable of handling what you take on.",
    try: "Pick one small goal for the week and break it into steps you can finish in a day.",
    color: "var(--color-rose)",
  },
];

const AboutPerma = () => (
  <PageShell>
    <AboutHero
      test="perma"
      title="Five pillars of a flourishing life"
      intro="PERMA is a model of wellbeing from positive psychologist Martin Seligman. It looks beyond whether you feel happy right now and asks how you're doing across five areas that help people flourish."
      facts={[
        ["Measures", "Five areas of wellbeing"],
        ["Time", "No time limit"],
        ["You get", "A 0–10 score for each pillar and an overall score"],
      ]}
      cta={<PrimaryLink to="/perma-test">Take the PERMA test</PrimaryLink>}
      secondary={<SecondaryLink to="/faq">Read the FAQ</SecondaryLink>}
    />

    <Section
      title="The five pillars"
      intro="Each pillar supports wellbeing on its own, and people can flourish with different mixes. Here's what each one means and one small thing to try."
      tone="white"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {pillars.map((p) => (
          <div key={p.letter} className="flex flex-col rounded-2xl border border-line bg-paper p-6">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold text-white"
              style={{ background: p.color }}
              aria-hidden="true"
            >
              {p.letter}
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{p.name}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{p.what}</p>
            <div className="mt-5 rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-ink">
              <span className="font-medium">Try this: </span>
              {p.try}
            </div>
          </div>
        ))}
      </div>
    </Section>

    <Section title="How to read your scores" intro="Each pillar is scored from 0 to 10. Higher scores mean that area is going well for you right now.">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Compare your pillars" accent="var(--color-marigold)">
          Your lowest pillar shows where a little attention could make the biggest difference. Your highest shows what's already carrying you.
        </Card>
        <Card title="Watch the trend" accent="var(--color-teal)">
          Wellbeing moves with life. Retake the test every month or two and check your dashboard to see how each pillar changes.
        </Card>
        <Card title="Start small" accent="var(--color-sage)">
          Pick one pillar and one action. Small, regular habits tend to help more than big one-off changes.
        </Card>
      </div>
    </Section>

    <HonestNotes
      items={[
        ["A snapshot of now", "Your scores reflect how you've felt recently. A hard week can lower them, and that's normal."],
        ["Not a mental health assessment", "PERMA measures wellbeing, not illness. It can't tell you whether you have anxiety, depression or any other condition."],
        ["Low scores aren't a verdict", "A low pillar is information, not failure. It points to where support or change might help."],
        ["Reach out if you're struggling", "If you feel low most days or are thinking about harming yourself, talk to a doctor or a crisis line. In India, call Tele-MANAS on 14416 (free, 24/7)."],
      ]}
    />

    <ClosingCta
      title="See how you're doing"
      text="Answer based on how you've felt over the past few weeks."
      cta={<LightLink to="/perma-test">Take the PERMA test</LightLink>}
    />
  </PageShell>
);

export default AboutPerma;
