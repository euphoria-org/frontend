import React from "react";
import { MBTI_PAIRS, MBTI_TYPES } from "./mbtiTypes";

/* Test-specific sections and hero visuals for the shared ResultPage. */

export const Section = ({ title, intro, children, tone = "paper" }) => (
  <section className={`border-b border-line ${tone === "white" ? "bg-white" : "bg-paper"}`}>
    <div className="mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="max-w-3xl">
        <h2 className="text-balance text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[2rem]">{title}</h2>
        {intro && <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{intro}</p>}
      </div>
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

const Pill = ({ children, tone = "mist" }) => (
  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tone === "mist" ? "bg-mist text-muted" : tone}`}>{children}</span>
);

/* ------------------------------ MBTI ------------------------------ */

const pairShare = (scores = {}, a, b) => {
  const x = Number(scores[a]) || 0;
  const y = Number(scores[b]) || 0;
  const total = x + y;
  return total ? Math.round((x / total) * 100) : 50;
};

export const MbtiSections = ({ result }) => {
  const type = result.mbtiType || result.personalityType || "";
  const info = MBTI_TYPES[type];
  return (
    <>
      <Section
        title="Your four preferences"
        intro="Each bar shows how strongly you leaned one way. Close to the middle means you use both sides comfortably."
        tone="white"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {MBTI_PAIRS.map((p) => {
            const aPct = pairShare(result.scores, p.a, p.b);
            const winA = type.includes(p.a);
            const lean = winA ? aPct : 100 - aPct;
            return (
              <div key={p.title} className="rounded-2xl border border-line bg-paper p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <Pill tone="bg-teal/10 text-teal">
                    {winA ? p.aName : p.bName} · {lean}%
                  </Pill>
                </div>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className={winA ? "font-semibold text-ink" : "text-muted"}>
                    {p.a} · {p.aName}
                  </span>
                  <span className={!winA ? "font-semibold text-ink" : "text-muted"}>
                    {p.bName} · {p.b}
                  </span>
                </div>
                <div className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-mist" role="img" aria-label={`${aPct}% ${p.aName}, ${100 - aPct}% ${p.bName}`}>
                  <div
                    className="absolute inset-y-0 rounded-full bg-teal"
                    style={winA ? { left: 0, width: `${aPct}%` } : { right: 0, width: `${100 - aPct}%` }}
                  />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-white" aria-hidden="true" />
                </div>
                <div className="mt-1.5 flex justify-between text-xs tabular-nums text-muted">
                  <span>{aPct}%</span>
                  <span>{100 - aPct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {info && (
        <Section title={`What being ${type} tends to look like`} intro="Use these as prompts for reflection. Keep what fits and question what doesn't.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-semibold text-ink">Strengths</h3>
              <ul className="mt-4 grid gap-2.5">
                {info.strengths.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-[15px] text-ink">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal/10 text-teal" aria-hidden="true">
                      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-semibold text-ink">Watch out for</h3>
              <ul className="mt-4 grid gap-2.5">
                {info.watch.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-semibold text-ink">Where you may thrive</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink">{info.thrives}</p>
            </div>
          </div>
        </Section>
      )}

    </>
  );
};

/* ------------------------------ PERMA ----------------------------- */

const PILLARS = [
  { key: "P", name: "Positive emotion", tip: "Each evening, write down three things that went well and why." },
  { key: "E", name: "Engagement", tip: "Block an hour for a task that uses your strengths, with your phone in another room." },
  { key: "R", name: "Relationships", tip: "Reach out to one person you've lost touch with and suggest a short call or walk." },
  { key: "M", name: "Meaning", tip: "Write a few lines on what you want your work or care to make possible." },
  { key: "A", name: "Accomplishment", tip: "Pick one small goal for this week and break it into steps you can finish in a day." },
];

export const PermaRing = ({ value }) => {
  const v = Math.max(0, Math.min(10, Number(value) || 0));
  const R = 70, C = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 180 180" className="h-48 w-48 sm:h-56 sm:w-56" role="img" aria-label={`Overall wellbeing ${v.toFixed(1)} out of 10`}>
      <circle cx="90" cy="90" r={R} fill="none" stroke="var(--color-mist)" strokeWidth="14" />
      <circle
        cx="90" cy="90" r={R} fill="none" stroke="var(--color-marigold)" strokeWidth="14" strokeLinecap="round"
        strokeDasharray={`${(v / 10) * C} ${C}`} transform="rotate(-90 90 90)"
      />
      <text x="90" y="92" textAnchor="middle" fontSize="34" fontWeight="700" fill="var(--color-ink)">{v.toFixed(1)}</text>
      <text x="90" y="116" textAnchor="middle" fontSize="12" fill="var(--color-muted)">out of 10</text>
    </svg>
  );
};

export const PermaSections = ({ result }) => {
  const scores = result.scores || {};
  const rows = PILLARS.map((p) => ({ ...p, value: Number(scores[p.key]) || 0 }));
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  const top = sorted[0];
  const low = sorted[sorted.length - 1];
  return (
    <>
      <Section title="Your five pillars" intro="Each pillar is scored from 0 to 10. Compare them with each other to see what's carrying you and what needs care." tone="white">
        <div className="grid gap-3">
          {rows.map((p) => (
            <div key={p.key} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-line bg-paper p-4 sm:grid-cols-[14rem_1fr_4rem] sm:p-5">
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-marigold/15 font-semibold text-[#8a5a12]">{p.key}</span>
                <span className="hidden font-medium text-ink sm:inline">{p.name}</span>
              </span>
              <div>
                <span className="mb-1.5 block text-sm font-medium text-ink sm:hidden">{p.name}</span>
                <div className="h-2.5 overflow-hidden rounded-full bg-mist">
                  <div className="h-full rounded-full bg-marigold" style={{ width: `${p.value * 10}%` }} />
                </div>
              </div>
              <span className="text-right text-lg font-semibold tabular-nums text-ink">{p.value.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Where to focus" intro="Small, regular habits tend to help more than big one-off changes.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6">
            <Pill tone="bg-sage/25 text-teal">Strongest · {top.value.toFixed(1)}</Pill>
            <h3 className="mt-4 text-lg font-semibold text-ink">{top.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              This is already working for you. Notice what supports it, and lean on it when other areas feel harder.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <Pill tone="bg-marigold/15 text-[#8a5a12]">Room to grow · {low.value.toFixed(1)}</Pill>
            <h3 className="mt-4 text-lg font-semibold text-ink">{low.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              <span className="font-medium text-ink">Try this week: </span>
              {low.tip}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

/* -------------------------------- IQ ------------------------------- */

const CATEGORY_ORDER = ["Logical Reasoning", "Pattern Recognition", "Verbal Comprehension", "Numerical Ability", "Spatial Reasoning"];

const formatDuration = (s) => {
  const n = Number(s) || 0;
  const m = Math.floor(n / 60);
  return m ? `${m} min ${n % 60} s` : `${n} s`;
};

export const IqCurve = ({ score }) => {
  const W = 420, H = 130;
  const xs = Array.from({ length: 121 }, (_, i) => 40 + i);
  const y = (x) => Math.exp(-((x - 100) ** 2) / (2 * 15 * 15));
  const px = (x) => ((x - 40) / 120) * W;
  const py = (x) => H - y(x) * (H - 8);
  const s = Math.max(40, Math.min(160, Number(score) || 100));
  const line = xs.map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(x).toFixed(1)}`).join(" ");
  const fill = xs.filter((x) => x <= s).map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(x).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H + 22}`} className="w-full" role="img" aria-label={`Score ${s} on a bell curve where 100 is average`}>
      <path d={`${fill} L${px(s)},${H} L${px(40)},${H} Z`} fill="var(--color-indigo)" fillOpacity="0.15" />
      <path d={line} fill="none" stroke="var(--color-indigo)" strokeWidth="2" />
      <line x1="0" x2={W} y1={H} y2={H} stroke="var(--color-line)" />
      <line x1={px(s)} x2={px(s)} y1={py(s)} y2={H} stroke="var(--color-indigo)" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx={px(s)} cy={py(s)} r="5" fill="var(--color-indigo)" stroke="#fff" strokeWidth="2" />
      {[55, 70, 85, 100, 115, 130, 145].map((t) => (
        <text key={t} x={px(t)} y={H + 16} textAnchor="middle" fontSize="11" fill="var(--color-muted)">{t}</text>
      ))}
    </svg>
  );
};

export const IqSections = ({ result }) => {
  const cats = result.categoryScores || {};
  const responses = result.responses || [];
  return (
    <>
      <Section title="Where you sit on the scale" intro="IQ scores are set so the average is 100. Most people score between 85 and 115." tone="white">
        <div className="max-w-4xl rounded-2xl border border-line bg-paper p-6">
          <IqCurve score={result.iqScore} />
        </div>
      </Section>

      <Section title="By area" intro="The share of questions you answered correctly in each area.">
        <div className="grid gap-3">
          {CATEGORY_ORDER.filter((c) => cats[c] !== undefined).map((c) => {
            const v = Math.round(Number(cats[c]) || 0);
            return (
              <div key={c} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[14rem_1fr_4rem] sm:p-5">
                <span className="font-medium text-ink">{c}</span>
                <span className="text-right font-semibold tabular-nums text-ink sm:order-last">{v}%</span>
                <div className="col-span-2 h-2.5 overflow-hidden rounded-full bg-mist sm:col-span-1">
                  <div className="h-full rounded-full bg-indigo" style={{ width: `${v}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        {responses.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-medium text-ink">Question by question</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Correct and incorrect answers">
              {responses.map((r, i) => (
                <li
                  key={r._id || i}
                  title={`Question ${i + 1}: ${r.isCorrect ? "correct" : r.selectedAnswer == null ? "not answered" : "incorrect"}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${
                    r.isCorrect ? "bg-indigo text-white" : r.selectedAnswer == null ? "border border-dashed border-line text-muted" : "bg-rose/15 text-rose"
                  }`}
                >
                  {i + 1}
                </li>
              ))}
            </ul>
            <p className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-indigo" /> Correct</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-rose/15" /> Incorrect</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-dashed border-line" /> Not answered</span>
            </p>
          </div>
        )}
      </Section>
    </>
  );
};


export const IqStats = ({ result }) => (
  <dl className="grid w-full max-w-md grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-[0_24px_60px_-30px_rgba(20,35,42,0.4)]">
    {[
      ["Correct answers", `${result.totalCorrect ?? "—"} of ${result.totalQuestions ?? "—"}`],
      ["Percentile", result.percentile != null ? `${result.percentile}%` : "—"],
      ["Time taken", formatDuration(result.timeTaken)],
      ["Time limit", "60 min"],
    ].map(([k, v]) => (
      <div key={k} className="bg-white p-5 sm:p-6">
        <dt className="text-sm text-muted">{k}</dt>
        <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-ink">{v}</dd>
      </div>
    ))}
  </dl>
);

/* -------------------------------- EQ ------------------------------- */

const EQ_AREAS = [
  { key: "SA", name: "Self-awareness", tip: "Three times a day, pause and name what you're feeling in one word." },
  { key: "SM", name: "Self-management", tip: "When you feel a strong reaction, take three slow breaths before you reply." },
  { key: "SO", name: "Social awareness", tip: "In your next conversation, notice the other person's tone and body language, not just their words." },
  { key: "RM", name: "Relationship management", tip: "Start your next piece of feedback with what is working before what could change." },
];

export const ScoreRing = ({ value, max = 10, color = "var(--color-marigold)", decimals = 1, label }) => {
  const v = Math.max(0, Math.min(max, Number(value) || 0));
  const R = 70, C = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 180 180" className="h-48 w-48 sm:h-56 sm:w-56" role="img" aria-label={label || `${v.toFixed(decimals)} out of ${max}`}>
      <circle cx="90" cy="90" r={R} fill="none" stroke="var(--color-mist)" strokeWidth="14" />
      <circle cx="90" cy="90" r={R} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(v / max) * C} ${C}`} transform="rotate(-90 90 90)" />
      <text x="90" y="92" textAnchor="middle" fontSize="34" fontWeight="700" fill="var(--color-ink)">{v.toFixed(decimals)}</text>
      <text x="90" y="116" textAnchor="middle" fontSize="12" fill="var(--color-muted)">out of {max}</text>
    </svg>
  );
};

export const EqSections = ({ result }) => {
  const scores = result.scores || {};
  const rows = EQ_AREAS.map((a) => ({ ...a, value: Math.round(Number(scores[a.key]) || 0) }));
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  const top = sorted[0];
  const low = sorted[sorted.length - 1];
  return (
    <>
      <Section title="Your four areas" intro="Each area is scored from 0 to 100, based on how you describe your usual habits." tone="white">
        <div className="grid gap-3">
          {rows.map((a) => (
            <div key={a.key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 rounded-2xl border border-line bg-paper p-4 sm:grid-cols-[16rem_1fr_4rem] sm:p-5">
              <span className="font-medium text-ink">{a.name}</span>
              <span className="text-right text-lg font-semibold tabular-nums text-ink sm:order-last">{a.value}</span>
              <div className="col-span-2 h-2.5 overflow-hidden rounded-full bg-mist sm:col-span-1">
                <div className="h-full rounded-full bg-rose" style={{ width: `${a.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Where to focus" intro="Emotional skills grow with practice. Small, repeated habits work best.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6">
            <Pill tone="bg-sage/25 text-teal">Strongest · {top.value}</Pill>
            <h3 className="mt-4 text-lg font-semibold text-ink">{top.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              This comes naturally to you. Use it on purpose, for example to support people around you when things get tense.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <Pill tone="bg-rose/15 text-rose">Room to grow · {low.value}</Pill>
            <h3 className="mt-4 text-lg font-semibold text-ink">{low.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              <span className="font-medium text-ink">Try this week: </span>
              {low.tip}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};
