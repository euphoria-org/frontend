import React, { useState } from "react";
import { Link } from "react-router-dom";
import BrandMark from "../landing/BrandMark";
import TestMark from "../landing/TestMark";
import { testColors } from "../landing/testColors";

// Facts shown in the side panel for each test.
const FACTS = {
  mbti: { scale: "1–5, disagree to agree", time: "About 8 minutes", limit: "No time limit", about: "Measures four preference pairs: where you get energy, how you take in information, how you decide and how you plan.", aboutLink: "/about/mbti" },
  perma: { scale: "0–10, not at all to completely", time: "About 5 minutes", limit: "No time limit", about: "Scores the five pillars of a flourishing life: positive emotion, engagement, relationships, meaning and accomplishment.", aboutLink: "/about/perma" },
  iq: { scale: "Multiple choice, one correct answer", time: "Up to 60 minutes", limit: "60-minute timer", about: "Timed logic, pattern, verbal, number and spatial problems. Harder questions are worth more points.", aboutLink: "/about/iq" },
  eq: { scale: "1–5, disagree to agree", time: "About 5 minutes", limit: "No time limit", about: "Looks at four areas: self-awareness, self-management, social awareness and relationships.", aboutLink: "/about/eq" },
};

const Ring = ({ pct, color }) => {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" aria-hidden="true">
      <circle cx="40" cy="40" r={r} fill="none" stroke="var(--color-mist)" strokeWidth="7" />
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct / 100)}
        className="transition-[stroke-dashoffset] duration-500 ease-out"
      />
    </svg>
  );
};

/*
  Layout for taking a test: a slim sticky bar with the test name, progress and restart/exit,
  then the full page width — a sticky side panel (progress, facts, an optional overview) beside
  the questions. Shared by MBTI, PERMA, IQ and EQ.
*/
const TestShell = ({ test, title, shortTitle, answered, total, onRestart, extra, aside, children }) => {
  const [confirmRestart, setConfirmRestart] = useState(false);
  const pct = total ? Math.round((answered / total) * 100) : 0;
  const color = testColors[test];
  const facts = FACTS[test];

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="flex h-16 w-full items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-10">
          <Link to="/" aria-label="Euphoria home" className="shrink-0">
            <BrandMark className="h-8 w-8" />
          </Link>
          <span className="hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
          <div className="flex min-w-0 items-center gap-2.5">
            <TestMark test={test} className="h-8 w-8" rounded="rounded-lg" />
            <span className="hidden truncate text-sm font-medium text-ink sm:inline">{title}</span>
            <span className="shrink-0 text-sm font-medium text-ink sm:hidden">{shortTitle || title}</span>
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {extra}
            <span className="hidden text-sm tabular-nums text-muted sm:inline lg:hidden">
              {answered} of {total} answered
            </span>
            {confirmRestart ? (
              <span className="flex items-center gap-1 rounded-lg border border-line bg-white p-1 pl-3 text-sm">
                <span className="text-muted">Start over?</span>
                <button
                  onClick={() => {
                    setConfirmRestart(false);
                    onRestart();
                  }}
                  className="rounded-md bg-rose px-2.5 py-1 font-medium text-white hover:bg-rose/90"
                >
                  Restart
                </button>
                <button onClick={() => setConfirmRestart(false)} className="rounded-md px-2 py-1 text-muted hover:text-ink">
                  Cancel
                </button>
              </span>
            ) : (
              <button
                onClick={() => setConfirmRestart(true)}
                className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-mist hover:text-ink"
              >
                Restart
              </button>
            )}
            <Link to="/" className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-mist hover:text-ink">
              Exit
            </Link>
          </div>
        </div>
        <div
          className="h-1 bg-mist"
          role="progressbar"
          aria-label="Test progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div className="h-full transition-[width] duration-500 ease-out" style={{ width: `${pct}%`, background: color }} />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-4 pb-24 pt-8 sm:px-6 sm:pt-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:px-10 xl:grid-cols-[320px_minmax(0,1fr)]">
        {/* Side panel (large screens) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Ring pct={pct} color={color} />
                  <span className="absolute inset-0 flex items-center justify-center text-base font-semibold tabular-nums text-ink">{pct}%</span>
                </div>
                <div>
                  <p className="text-sm text-muted">Progress</p>
                  <p className="mt-0.5 text-lg font-semibold tabular-nums text-ink">
                    {answered} <span className="text-sm font-medium text-muted">of {total || "–"}</span>
                  </p>
                  <p className="text-sm text-muted">{total && answered === total ? "All answered" : "questions answered"}</p>
                </div>
              </div>
            </div>

            {aside}

            {facts && (
              <div className="rounded-2xl border border-line bg-white p-5">
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Answer scale</dt>
                    <dd className="text-right font-medium text-ink">{facts.scale}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Takes</dt>
                    <dd className="text-right font-medium text-ink">{facts.time}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Timing</dt>
                    <dd className="text-right font-medium text-ink">{facts.limit}</dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">{facts.about}</p>
                <Link to={facts.aboutLink} className="mt-3 inline-block text-sm font-medium text-teal hover:underline">
                  How this test works
                </Link>
              </div>
            )}
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default TestShell;
