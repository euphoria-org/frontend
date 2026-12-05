import React from "react";
import PageShell from "../landing/PageShell";
import { AboutHero, Card, ClosingCta, HonestNotes, LightLink, PrimaryLink, Section, SecondaryLink } from "./AboutKit";
import Architect from "../Avatars/Architect";
import Logician from "../Avatars/Logician";
import Commander from "../Avatars/Commander";
import Debater from "../Avatars/Debater";
import Advocate from "../Avatars/Advocate";
import Mediator from "../Avatars/Mediator";
import Protagonist from "../Avatars/Protagonist";
import Campaigner from "../Avatars/Campaigner";
import Logistician from "../Avatars/Logistician";
import Defender from "../Avatars/Defender";
import Executive from "../Avatars/Executive";
import Consul from "../Avatars/Consul";
import Virtuoso from "../Avatars/Virtuoso";
import Adventurer from "../Avatars/Adventurer";
import Entrepreneur from "../Avatars/Entrepreneur";
import Entertainer from "../Avatars/Entertainer";

const pairs = [
  {
    title: "Where you get your energy",
    a: ["E", "Extraversion", "Recharged by people and activity. Thinks out loud and likes to act, then reflect."],
    b: ["I", "Introversion", "Recharged by time alone. Reflects first, then acts, and prefers depth over breadth."],
  },
  {
    title: "How you take in information",
    a: ["S", "Sensing", "Trusts facts, details and experience. Focuses on what is real and present."],
    b: ["N", "Intuition", "Looks for patterns, meaning and possibilities. Focuses on what could be."],
  },
  {
    title: "How you make decisions",
    a: ["T", "Thinking", "Weighs logic, consistency and cause and effect. Aims to be fair by being objective."],
    b: ["F", "Feeling", "Weighs values and the effect on people. Aims to be fair by considering everyone."],
  },
  {
    title: "How you approach the outside world",
    a: ["J", "Judging", "Likes plans, structure and closure. Prefers to decide and move on."],
    b: ["P", "Perceiving", "Likes flexibility and options. Prefers to keep exploring before deciding."],
  },
];

const families = [
  {
    name: "Analysts",
    letters: "NT",
    text: "Curious, strategic and independent. Drawn to ideas, systems and solving hard problems.",
    color: "var(--color-indigo)",
    types: [
      ["INTJ", "Architect", Architect],
      ["INTP", "Logician", Logician],
      ["ENTJ", "Commander", Commander],
      ["ENTP", "Debater", Debater],
    ],
  },
  {
    name: "Diplomats",
    letters: "NF",
    text: "Empathetic, idealistic and values-led. Drawn to meaning, growth and helping people.",
    color: "var(--color-sage)",
    types: [
      ["INFJ", "Advocate", Advocate],
      ["INFP", "Mediator", Mediator],
      ["ENFJ", "Protagonist", Protagonist],
      ["ENFP", "Campaigner", Campaigner],
    ],
  },
  {
    name: "Sentinels",
    letters: "SJ",
    text: "Practical, dependable and organised. Drawn to order, responsibility and looking after others.",
    color: "var(--color-teal)",
    types: [
      ["ISTJ", "Logistician", Logistician],
      ["ISFJ", "Defender", Defender],
      ["ESTJ", "Executive", Executive],
      ["ESFJ", "Consul", Consul],
    ],
  },
  {
    name: "Explorers",
    letters: "SP",
    text: "Spontaneous, hands-on and adaptable. Drawn to action, craft and living in the moment.",
    color: "var(--color-marigold)",
    types: [
      ["ISTP", "Virtuoso", Virtuoso],
      ["ISFP", "Adventurer", Adventurer],
      ["ESTP", "Entrepreneur", Entrepreneur],
      ["ESFP", "Entertainer", Entertainer],
    ],
  },
];

const AboutMbti = () => (
  <PageShell>
    <AboutHero
      test="mbti"
      title="Your personality type, in four letters"
      intro="The MBTI framework describes how you prefer to direct your energy, take in information, make decisions and organise your life. Your four preferences combine into one of 16 types."
      facts={[
        ["Measures", "Four preference pairs"],
        ["Time", "No time limit"],
        ["You get", "Your type and how strongly you lean on each preference"],
      ]}
      cta={<PrimaryLink to="/test">Take the MBTI test</PrimaryLink>}
      secondary={<SecondaryLink to="/faq">Read the FAQ</SecondaryLink>}
    />

    <Section
      title="The four preference pairs"
      intro="Everyone uses both sides of each pair. Your type shows which side you reach for first, the way most people have a writing hand."
      tone="white"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {pairs.map((p) => (
          <div key={p.title} className="rounded-2xl border border-line bg-paper p-6">
            <h3 className="font-semibold text-ink">{p.title}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[p.a, p.b].map(([letter, name, text]) => (
                <div key={letter} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-lg font-bold text-teal">{letter}</span>
                    <span className="font-medium text-ink">{name}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>

    <Section
      title="The 16 types"
      intro="Types are often grouped into four families that share a core outlook. The family comes from the middle letters."
    >
      <div className="grid gap-6">
        {families.map((f) => (
          <div key={f.name} className="grid gap-6 rounded-3xl border border-line bg-white p-6 lg:grid-cols-[280px_1fr] lg:p-8">
            <div>
              <span className="block h-1 w-10 rounded-full" style={{ background: f.color }} aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                {f.name} <span className="text-muted">· {f.letters}</span>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {f.types.map(([code, name, avatar]) => (
                <li key={code} className="flex flex-col items-center rounded-2xl border border-line bg-paper p-4 text-center">
                  <div className="h-24 w-24">
                    {React.createElement(avatar)}
                  </div>
                  <span className="mt-2 font-semibold tracking-tight text-ink">{code}</span>
                  <span className="text-sm text-muted">The {name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>

    <Section title="How to read your result" tone="white">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Look at the percentages" accent="var(--color-teal)">
          A 52% lean is very different from a 90% lean. Close scores mean you use both sides comfortably, so read both descriptions.
        </Card>
        <Card title="Use it as a starting point" accent="var(--color-sage)">
          Notice where the description fits and where it doesn't. The parts that don't fit are often just as useful to think about.
        </Card>
        <Card title="Ask better questions" accent="var(--color-marigold)">
          Ask Aura how your type tends to handle stress, feedback or teamwork, then compare that with your own experience.
        </Card>
      </div>
    </Section>

    <HonestNotes
      items={[
        ["Preferences, not abilities", "Your type says what you tend to prefer, not what you're good at. Any type can be skilled at anything."],
        ["Results can shift", "Mood, stress and life changes affect answers. If you're close to the middle on a pair, your letter may change between attempts."],
        ["Mixed scientific support", "Researchers debate how well MBTI holds up. Many prefer trait models such as the Big Five. Use your type for reflection, not as a fixed label."],
        ["Never for hiring", "MBTI shouldn't be used to select, hire or judge people. Euphoria's result is for your own self-understanding."],
      ]}
    />

    <ClosingCta
      title="Find your type"
      text="Answer honestly and go with your first instinct. There are no right or wrong answers."
      cta={<LightLink to="/test">Take the MBTI test</LightLink>}
    />
  </PageShell>
);

export default AboutMbti;
