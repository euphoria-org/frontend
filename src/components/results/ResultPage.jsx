import React from "react";
import { Link, useParams } from "react-router-dom";
import PageShell from "../landing/PageShell";
import TestMark from "../landing/TestMark";
import Bone from "../common/Bone";
import { testColors } from "../landing/testColors";
import { useMBTI } from "../../context/MBTIContext";
import { usePERMA } from "../../context/PERMAContext";
import { useIQ } from "../../context/IQContext";
import { useEQ } from "../../context/EQContext";
import useTestResult from "./useTestResult";
import { mbtiHeadline, permaHeadline, iqHeadline, eqHeadline } from "./headlines";
import { MBTI_AVATARS } from "./mbtiAvatars";
import { EqSections, IqSections, IqStats, MbtiSections, PermaRing, PermaSections, ScoreRing, Section } from "./ResultSections";

/*
  One result page for every test. The route passes `test` ("mbti" | "perma" | "iq").
  Data loading is shared (useTestResult); each test adds its own headline, hero visual and sections.
*/

const CONFIG = {
  mbti: { label: "MBTI personality result", testPath: "/test", aboutPath: "/about/mbti", headline: mbtiHeadline, Sections: MbtiSections },
  perma: { label: "PERMA wellbeing result", testPath: "/perma-test", aboutPath: "/about/perma", headline: permaHeadline, Sections: PermaSections },
  iq: { label: "IQ reasoning result", testPath: "/iq-test", aboutPath: "/about/iq", headline: iqHeadline, Sections: IqSections },
  eq: { label: "EQ emotional intelligence result", testPath: "/eq-test", aboutPath: "/about/eq", headline: eqHeadline, Sections: EqSections },
};

const OTHER_TESTS = [
  { key: "mbti", title: "Personality type", text: "Find your four-letter type.", to: "/test" },
  { key: "perma", title: "Wellbeing", text: "Score the five pillars of a flourishing life.", to: "/perma-test" },
  { key: "iq", title: "Reasoning", text: "Logic, pattern, verbal, number and spatial problems.", to: "/iq-test" },
  { key: "eq", title: "Emotional intelligence", text: "Self-awareness, self-management, empathy and relationships.", to: "/eq-test" },
];

const NOTES = {
  mbti: "Your type describes preferences, not abilities, and it can shift with mood and life changes. Use it for reflection, never to judge yourself or others.",
  perma: "Your scores are a snapshot of how you feel now, not a diagnosis. If you feel low most days, talk to a doctor or a crisis line. In India, call Tele-MANAS on 14416 (free, 24/7).",
  eq: "These scores reflect how you describe your own habits. They are self-reported and can grow with practice.",
  iq: "This is an online estimate, not a clinical IQ assessment. Sleep, stress and familiarity with puzzles all affect the score.",
};

const formatDate = (d) => (d ? new Date(d).toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" }) : "");

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const HeroVisual = ({ test, result }) => {
  if (test === "mbti") {
    const Avatar = MBTI_AVATARS[result.mbtiType || result.personalityType];
    return Avatar ? (
      <div className="h-56 w-56 sm:h-72 sm:w-72">{React.createElement(Avatar)}</div>
    ) : null;
  }
  if (test === "perma") return <PermaRing value={result.averageScore} />;
  if (test === "eq") return <ScoreRing value={result.overallScore} max={100} decimals={0} color="var(--color-rose)" label={`Overall EQ ${result.overallScore} out of 100`} />;
  return <IqStats result={result} />;
};

const StateCard = ({ test, title, text, children }) => (
  <PageShell>
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <TestMark test={test} className="h-14 w-14" rounded="rounded-2xl" />
      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">{title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  </PageShell>
);

const Loading = () => (
  <PageShell>
    <div className="border-b border-line" role="status" aria-label="Loading your result">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:px-10">
        <div>
          <Bone className="h-12 w-12" rounded="rounded-2xl" />
          <Bone className="mt-8 h-14 w-72" />
          <Bone className="mt-4 h-6 w-48" />
          <Bone className="mt-6 h-4 w-full max-w-xl" />
          <Bone className="mt-2 h-4 w-2/3 max-w-md" />
        </div>
        <Bone className="mx-auto h-56 w-56" rounded="rounded-full" />
      </div>
    </div>
  </PageShell>
);

const ResultPage = ({ test }) => {
  const { resultId } = useParams();
  const claims = {
    mbti: useMBTI().claimTemporaryResult,
    perma: usePERMA().claimTemporaryResult,
    iq: useIQ().claimTemporaryResult,
    eq: useEQ().claimTemporaryResult,
  };
  const { status, result, error } = useTestResult(test, resultId, claims[test]);
  const cfg = CONFIG[test];
  const color = testColors[test];

  if (status === "loading") return <Loading />;

  if (status === "login") {
    return (
      <StateCard test={test} title="Sign in to see your result" text="Results are saved to your account so only you can see them.">
        <Link to="/login" state={{ from: { pathname: window.location.pathname } }} className="rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
          Sign in
        </Link>
        <Link to="/signup" className="rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:bg-paper">
          Create an account
        </Link>
      </StateCard>
    );
  }

  if (status === "empty" || status === "error") {
    return (
      <StateCard
        test={test}
        title={status === "empty" ? "No results yet" : "We couldn't load this result"}
        text={status === "empty" ? "Take the test and your result will appear here and on your dashboard." : error}
      >
        <Link to={cfg.testPath} className="rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
          Take the test
        </Link>
        <Link to="/dashboard" className="rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:bg-paper">
          Go to your dashboard
        </Link>
      </StateCard>
    );
  }

  const h = cfg.headline(result);
  const Sections = cfg.Sections;

  return (
    <PageShell>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-line"
        style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${color} 9%, var(--color-paper)), var(--color-paper))` }}
      >
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:px-10">
          <div className="animate-rise">
            <div className="flex items-center gap-3">
              <TestMark test={test} className="h-11 w-11" />
              <div className="text-sm">
                <p className="font-medium text-ink">{cfg.label}</p>
                {result.completedAt && <p className="text-muted">{formatDate(result.completedAt)}</p>}
              </div>
            </div>
            <h1 className="mt-8 text-6xl font-bold leading-none tracking-[-0.05em] text-ink sm:text-8xl">{h.title}</h1>
            {h.subtitle && <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl" style={{ color }}>{h.subtitle}</p>}
            {h.summary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{h.summary}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
                Go to your dashboard <Arrow />
              </Link>
              <Link to={cfg.testPath} className="rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink hover:border-muted/40">
                Retake the test
              </Link>
              <Link to={cfg.aboutPath} className="rounded-xl px-4 py-3 text-[15px] font-medium text-muted hover:text-ink">
                How this test works
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroVisual test={test} result={result} />
          </div>
        </div>
      </section>

      <Sections result={result} />

      {/* What next */}
      <Section title="What next" tone="white">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col justify-between rounded-2xl bg-night p-6 text-white">
            <div>
              <h3 className="text-lg font-semibold">Ask Aura about your result</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                Aura can see your saved results. Open the chat in the corner and ask how this result shows up at work,
                in study or in relationships.
              </p>
            </div>
            <p className="mt-6 text-sm text-sage">Try: "What's one thing I can do this week based on my result?"</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {OTHER_TESTS.filter((t) => t.key !== test).map((t) => (
              <Link key={t.key} to={t.to} className="group flex flex-col rounded-2xl border border-line bg-paper p-5 transition-shadow hover:shadow-[0_18px_40px_-26px_rgba(20,35,42,0.4)]">
                <TestMark test={t.key} className="h-10 w-10" />
                <h3 className="mt-4 font-semibold text-ink">{t.title}</h3>
                <p className="mt-1 flex-1 text-sm text-muted">{t.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal transition-all group-hover:gap-2.5">
                  Take this test <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-8 max-w-3xl rounded-xl border border-line bg-paper px-4 py-3 text-sm leading-relaxed text-muted">{NOTES[test]}</p>
      </Section>
    </PageShell>
  );
};

export default ResultPage;
