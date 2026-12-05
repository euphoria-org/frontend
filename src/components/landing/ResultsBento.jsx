import React from "react";
import { Link } from "react-router-dom";
import TestMark from "./TestMark";
import { testColors } from "./testColors";
import AuraAvatar from "../chatbot/AuraAvatar";

/* Stripe-style result cards: copy on top, a tinted stage in the test's colour,
   and a complete floating panel showing a sample result. */

const SampleTag = () => (
  <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-medium text-muted">Sample</span>
);

const Card = ({ test, label, title, text, to, children, color }) => {
  const c = color || testColors[test];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_24px_60px_-28px_rgba(20,35,42,0.35)]">
      <div className="p-7 pb-6">
        {test ? <TestMark test={test} className="h-10 w-10" rounded="rounded-xl" /> : <AuraAvatar className="h-10 w-10" />}
        <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h3>
        <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-muted">{text}</p>
        {to && (
          <Link to={to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal transition-all group-hover:gap-2.5">
            Take the {label} test
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        )}
      </div>
      <div
        className="mt-auto flex flex-1 items-end px-5 pb-5 pt-2 sm:px-7 sm:pb-7"
        style={{
          background: `linear-gradient(180deg, color-mix(in srgb, ${c} 4%, white) 0%, color-mix(in srgb, ${c} 16%, white) 100%)`,
        }}
      >
        <div className="w-full rounded-2xl border border-white/80 bg-white p-5 shadow-[0_18px_40px_-20px_rgba(20,35,42,0.35)]">
          {children}
        </div>
      </div>
    </article>
  );
};

const MbtiPanel = () => {
  const dims = [
    ["Introversion", "Extraversion", 68],
    ["Intuition", "Sensing", 74],
    ["Feeling", "Thinking", 61],
    ["Judging", "Perceiving", 57],
  ];
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-3xl font-bold tracking-tight text-teal">INFJ</div>
          <div className="text-sm text-muted">The Advocate</div>
        </div>
        <SampleTag />
      </div>
      <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {dims.map(([a, b, v]) => (
          <div key={a} className="text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-ink">{a} <span className="tabular-nums text-teal">{v}%</span></span>
              <span className="text-muted">{b}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist">
              <div className="h-full rounded-full bg-teal" style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const PermaPanel = () => {
  const rows = [
    ["Positive emotion", 8.2],
    ["Engagement", 7.4],
    ["Relationships", 8.8],
    ["Meaning", 6.9],
    ["Accomplishment", 7.7],
  ];
  return (
    <>
      <div className="flex items-start justify-between">
        <span className="text-3xl font-bold tabular-nums tracking-tight text-ink">
          7.8<span className="text-base font-medium text-muted"> / 10</span>
        </span>
        <SampleTag />
      </div>
      <div className="mt-4 grid gap-2.5">
        {rows.map(([label, v]) => (
          <div key={label} className="grid grid-cols-[7.5rem_1fr_1.75rem] items-center gap-3 text-xs">
            <span className="truncate text-muted">{label}</span>
            <div className="h-2 overflow-hidden rounded-full bg-mist">
              <div className="h-full rounded-full bg-marigold" style={{ width: `${v * 10}%` }} />
            </div>
            <span className="text-right font-semibold tabular-nums text-ink">{v}</span>
          </div>
        ))}
      </div>
    </>
  );
};

const IqPanel = () => {
  const W = 420, H = 110;
  const xs = Array.from({ length: 61 }, (_, i) => 55 + i * 1.5);
  const y = (x) => Math.exp(-((x - 100) ** 2) / (2 * 15 * 15));
  const px = (x) => ((x - 55) / 90) * W;
  const py = (x) => H - y(x) * (H - 6);
  const path = xs.map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(x).toFixed(1)}`).join(" ");
  const score = 118;
  const shade = xs.filter((x) => x <= score).map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(x).toFixed(1)}`).join(" ");
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-3xl font-bold tabular-nums tracking-tight text-indigo">{score}</div>
          <div className="text-sm text-muted">Higher than about 88% of people</div>
        </div>
        <SampleTag />
      </div>
      <svg viewBox={`0 0 ${W} ${H + 18}`} className="mt-4 w-full" role="img" aria-label="Sample score of 118 on a bell curve centred on 100">
        <path d={`${shade} L${px(score)},${H} L0,${H} Z`} fill="var(--color-indigo)" fillOpacity="0.14" />
        <path d={path} fill="none" stroke="var(--color-indigo)" strokeWidth="1.8" />
        <line x1="0" x2={W} y1={H} y2={H} stroke="var(--color-line)" />
        <line x1={px(score)} x2={px(score)} y1={py(score)} y2={H} stroke="var(--color-indigo)" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={px(score)} cy={py(score)} r="4.5" fill="var(--color-indigo)" stroke="#fff" strokeWidth="2" />
        {[70, 85, 100, 115, 130].map((t) => (
          <text key={t} x={px(t)} y={H + 14} textAnchor="middle" fontSize="10" fill="var(--color-muted)">{t}</text>
        ))}
      </svg>
    </>
  );
};

const GuidePanel = () => (
  <div className="grid gap-3 text-sm">
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-tr-md bg-ink px-4 py-2.5 text-white">
        Why do I feel drained after big meetings?
      </div>
    </div>
    <div className="flex items-start gap-2.5">
      <AuraAvatar className="mt-0.5 h-7 w-7" />
      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-line bg-paper px-4 py-2.5 leading-relaxed text-ink">
        Your MBTI result leans 68% toward introversion, so group settings use more of your energy.
        Short breaks before and after can help.
      </div>
    </div>
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-tr-md bg-ink px-4 py-2.5 text-white">
        Does my PERMA score agree?
      </div>
    </div>
    <div className="flex items-start gap-2.5">
      <AuraAvatar className="mt-0.5 h-7 w-7" />
      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-line bg-paper px-4 py-2.5 leading-relaxed text-ink">
        Yes. Relationships is your highest pillar at 8.8, so close one-to-one time recharges you even
        when large groups don't.
      </div>
    </div>
    <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-muted">
      <span className="flex-1 truncate">Ask a follow-up…</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal text-white">
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M10 16V4M5 9l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  </div>
);

const ResultsBento = () => (
  <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28">
    <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2.6rem]">
      One account for every test.{" "}
      <span className="text-muted/80">Keep your results, compare them side by side and see how they connect.</span>
    </h2>
    <div className="mt-12 grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Card test="mbti" label="MBTI" title="Your personality type, in detail" to="/test"
          text="See how strongly you lean on each of the four dimensions, not only the letters.">
          <MbtiPanel />
        </Card>
      </div>
      <div className="lg:col-span-5">
        <Card test="perma" label="PERMA" title="Wellbeing across five pillars" to="/perma-test"
          text="Know which part of life is carrying you and which needs care.">
          <PermaPanel />
        </Card>
      </div>
      <div className="lg:col-span-5">
        <Card test="iq" label="IQ" title="Reasoning score with context" to="/iq-test"
          text="Your score placed on the population curve, so the number means something.">
          <IqPanel />
        </Card>
      </div>
      <div className="lg:col-span-7">
        <Card color="var(--color-sage)" title="Ask about your results"
          text="Aura knows your results and answers follow-up questions about work, study and relationships.">
          <GuidePanel />
        </Card>
      </div>
    </div>
  </section>
);

export default ResultsBento;
