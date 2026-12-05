import React, { useState } from "react";
import { Link } from "react-router-dom";
import BrandMark from "../landing/BrandMark";
import TestMark from "../landing/TestMark";
import { testColors } from "../landing/testColors";

/*
  Focused layout for taking a test: a slim sticky bar with the test name, progress and
  restart/exit, and a centred column for the questions. Shared by MBTI, PERMA and IQ.
*/
const TestShell = ({ test, title, shortTitle, answered, total, onRestart, extra, children }) => {
  const [confirmRestart, setConfirmRestart] = useState(false);
  const pct = total ? Math.round((answered / total) * 100) : 0;
  const color = testColors[test];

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
            <span className="hidden text-sm tabular-nums text-muted sm:inline">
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

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">{children}</main>
    </div>
  );
};

export default TestShell;
