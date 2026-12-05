import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useIQ } from "../../context/IQContext";
import { useAuth } from "../../context/AuthContext";
import { IQTestSkeleton } from "../common/skeletons";
import TestShell from "../tests/TestShell";
import PageOverview from "../tests/PageOverview";
import QuestionCard from "../tests/QuestionCard";
import LoadProblem from "../tests/LoadProblem";

const QUESTIONS_PER_PAGE = 5;
const TIME_LIMIT = 60 * 60; // seconds
const KEYS = ["iq_test_answers", "iq_test_completed", "iq_session_id", "iq_test_time_remaining", "iq_test_start_time"];
const LETTERS = ["A", "B", "C", "D", "E", "F"];
const isAnswered = (v) => v !== undefined && v !== null && v !== "";

const getSessionId = () => {
  let id = localStorage.getItem("iq_session_id");
  if (!id) {
    id = `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem("iq_session_id", id);
  }
  return id;
};

const readStart = () => {
  const v = parseInt(localStorage.getItem("iq_test_start_time") || "", 10);
  return Number.isFinite(v) ? v : null;
};

const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const difficultyStyle = {
  Easy: "bg-sage/20 text-teal",
  Medium: "bg-marigold/15 text-[#8a5a12]",
  Hard: "bg-rose/15 text-rose",
};

const Timer = ({ remaining }) => {
  const tone =
    remaining <= 60 ? "border-rose/40 bg-rose/10 text-rose" : remaining <= 300 ? "border-marigold/40 bg-marigold/10 text-[#8a5a12]" : "border-line bg-white text-ink";
  return (
    <span
      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm font-semibold tabular-nums ${tone} ${remaining <= 60 ? "animate-pulse" : ""}`}
      role="timer"
      aria-label={`${Math.ceil(remaining / 60)} minutes left`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="8" cy="9" r="5.5" />
        <path d="M8 6.5V9l1.5 1.5M6.5 1.5h3" strokeLinecap="round" />
      </svg>
      {formatTime(remaining)}
    </span>
  );
};

const IQTest = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const {
    questions,
    answers,
    isLoading,
    error,
    testInProgress,
    startTest,
    setAnswer,
    submitTest,
    submitTestGuest,
    resetTest,
    clearError,
    setStartTime,
  } = useIQ();

  const [page, setPage] = useState(0);
  const [startedAt, setStartedAt] = useState(readStart);
  const [now, setNow] = useState(() => Date.now());
  const [notice, setNotice] = useState(location.state?.message || "");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmPartial, setConfirmPartial] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const refs = useRef({});
  const autoSubmitted = useRef(false);

  const remaining = startedAt ? Math.max(0, TIME_LIMIT - Math.floor((now - startedAt) / 1000)) : TIME_LIMIT;

  const startFresh = async () => {
    clearError();
    setLoadFailed(false);
    const res = await startTest();
    if (!res?.success) setLoadFailed(true);
  };

  useEffect(() => {
    if (!location.state?.message) return;
    const t = setTimeout(() => {
      setNotice("");
      navigate(location.pathname, { replace: true });
    }, 6000);
    return () => clearTimeout(t);
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    const completed = localStorage.getItem("iq_test_completed") === "true";
    if (isAuthenticated && completed && localStorage.getItem("iq_session_id")) {
      navigate("/iq-result", { replace: true });
      return;
    }
    if (!testInProgress && questions.length === 0) startFresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testInProgress, questions.length, isAuthenticated, navigate]);

  // Restore saved answers (page refresh, or a guest coming back after signing in).
  useEffect(() => {
    const stored = localStorage.getItem("iq_test_answers");
    if (!stored || questions.length === 0) return;
    try {
      Object.entries(JSON.parse(stored)).forEach(([id, a]) => setAnswer(id, a));
    } catch {
      KEYS.forEach((k) => localStorage.removeItem(k));
    }
    // A resumed attempt keeps its original start time for "time taken".
    if (startedAt) setStartTime(startedAt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length]);

  // Tick once a second while the timer runs. Remaining time is computed from the saved
  // start time, so it stays correct after a refresh or while the tab is in the background.
  useEffect(() => {
    if (!startedAt || submitting) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt, submitting]);

  const persist = (next) => localStorage.setItem("iq_test_answers", JSON.stringify(next));

  const doSubmit = useCallback(
    async ({ auto = false } = {}) => {
      setSubmitting(true);
      setSubmitError("");
      setConfirmPartial(false);
      try {
        if (!isAuthenticated) {
          const res = await submitTestGuest(getSessionId());
          if (!res?.success) throw new Error(res?.message);
          localStorage.setItem("iq_test_answers", JSON.stringify(answers));
          localStorage.setItem("iq_test_completed", "true");
          navigate("/login", {
            state: {
              from: { pathname: "/iq-test" },
              message: auto
                ? "Time's up. Your IQ result is ready. Sign in or create an account to save it and see your report."
                : "Your IQ result is ready. Sign in or create an account to save it and see your full report.",
            },
          });
          return;
        }
        const res = await submitTest();
        if (!res?.success) throw new Error(res?.message);
        KEYS.forEach((k) => localStorage.removeItem(k));
        navigate(res.result?.id ? `/iq-result/${res.result.id}` : "/iq-result");
      } catch (e) {
        setSubmitError(e?.message ? `We couldn't submit your answers: ${e.message}` : "We couldn't submit your answers. Try again.");
        autoSubmitted.current = false;
      } finally {
        setSubmitting(false);
      }
    },
    [isAuthenticated, submitTestGuest, submitTest, answers, navigate]
  );

  // When time runs out, submit whatever has been answered, once.
  useEffect(() => {
    if (!startedAt || remaining > 0 || autoSubmitted.current || questions.length === 0) return;
    autoSubmitted.current = true;
    setTimeUp(true);
    doSubmit({ auto: true });
  }, [remaining, startedAt, questions.length, doSubmit]);

  if (isLoading && questions.length === 0 && !submitting) return <IQTestSkeleton />;

  const total = questions.length;
  const answeredCount = questions.filter((q) => isAnswered(answers[q._id])).length;
  const unanswered = total - answeredCount;
  const totalPages = Math.max(1, Math.ceil(total / QUESTIONS_PER_PAGE));
  const start = page * QUESTIONS_PER_PAGE;
  const pageQuestions = questions.slice(start, start + QUESTIONS_PER_PAGE);
  const isLast = page === totalPages - 1;

  const handleRestart = () => {
    resetTest();
    setPage(0);
    setStartedAt(null);
    setSubmitError("");
    setConfirmPartial(false);
    setTimeUp(false);
    autoSubmitted.current = false;
    KEYS.forEach((k) => localStorage.removeItem(k));
    scrollToTop();
    startFresh();
  };

  const shell = (children) => (
    <TestShell
      test="iq"
      title="IQ reasoning test"
      shortTitle="IQ"
      answered={answeredCount}
      total={total}
      onRestart={handleRestart}
      extra={startedAt ? <Timer remaining={remaining} /> : null}
      aside={startedAt && total ? <PageOverview questions={questions} isAnswered={(q) => isAnswered(answers[q._id])} perPage={QUESTIONS_PER_PAGE} current={page} onJump={(p) => goTo(p)} color="var(--color-indigo)" free /> : null}
    >
      {children}
    </TestShell>
  );

  if (total === 0) return shell(<LoadProblem failed={loadFailed || !!error} onRetry={startFresh} />);

  // Intro screen: the timer only starts when the person is ready.
  if (!startedAt) {
    const begin = () => {
      const t = Date.now();
      localStorage.setItem("iq_test_start_time", String(t));
      localStorage.setItem("iq_test_time_remaining", String(TIME_LIMIT));
      setStartTime(t);
      setStartedAt(t);
      setNow(t);
    };
    return shell(
      <div>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">Before you begin</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          This test has {total} multiple-choice questions on logic, patterns, words, numbers and shapes. You'll have 60
          minutes in total.
        </p>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {[
            ["The timer starts when you press Start", "It keeps running if you leave the page or refresh, so set aside a full hour."],
            ["Skip and come back", "If a question takes too long, move on. You can return to any page before you submit."],
            ["Work on your own", "No calculators, search or help. The score only means something if it's your own reasoning."],
            ["When time runs out", "Your answers so far are submitted automatically. Unanswered questions count as incorrect."],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo/10 text-indigo" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="font-medium text-ink">{t}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <button
          onClick={begin}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-indigo"
        >
          Start the 60-minute test
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    );
  }

  const choose = (id, value) => {
    const next = { ...answers, [id]: value };
    setAnswer(id, value);
    persist(next);
    setSubmitError("");
  };

  const clear = (id) => {
    const next = { ...answers };
    delete next[id];
    setAnswer(id, undefined);
    persist(next);
  };

  const goTo = (p) => {
    setPage(p);
    setConfirmPartial(false);
    scrollToTop();
  };

  const onSubmitClick = () => {
    if (unanswered > 0 && !confirmPartial) {
      setConfirmPartial(true);
      return;
    }
    doSubmit();
  };

  return shell(
    <>
      {(timeUp || (remaining <= 300 && remaining > 0)) && (
        <div
          role="status"
          className={`mb-6 rounded-xl border px-4 py-3 text-sm text-ink ${
            timeUp ? "border-rose/30 bg-rose/10" : remaining <= 60 ? "border-rose/30 bg-rose/10" : "border-marigold/40 bg-marigold/10"
          }`}
        >
          {timeUp
            ? "Time's up. Submitting your answers…"
            : remaining <= 60
            ? "Less than a minute left. Your answers will be submitted when the timer ends."
            : "About 5 minutes left. Answer what you can, then submit."}
        </div>
      )}

      {notice && (
        <div role="status" className="mb-6 rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-sm text-ink">
          {notice}
        </div>
      )}

      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span>
          Page {page + 1} of {totalPages}
        </span>
        <span className="tabular-nums">
          {answeredCount}/{total} answered
        </span>
      </div>

      <ol className="grid gap-4 2xl:grid-cols-2 2xl:[&>*:last-child:nth-child(odd)]:col-span-2">
        {pageQuestions.map((q, i) => {
          const value = answers[q._id];
          return (
            <QuestionCard
              key={q._id}
              ref={(el) => (refs.current[q._id] = el)}
              id={q._id}
              number={start + i + 1}
              text={q.question}
              answered={isAnswered(value)}
              onClear={() => clear(q._id)}
              meta={
                <>
                  <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-[11px] font-medium text-indigo">{q.category}</span>
                  {q.difficulty && (
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${difficultyStyle[q.difficulty] || "bg-mist text-muted"}`}>
                      {q.difficulty}
                    </span>
                  )}
                </>
              }
            >
              <div role="radiogroup" aria-labelledby={`q-${q._id}`} className="mt-5 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const selected = value === oi;
                  return (
                    <label
                      key={oi}
                      className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                        selected ? "border-indigo bg-indigo/5" : "border-line bg-paper hover:border-indigo/40 hover:bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q._id}`}
                        checked={selected}
                        onChange={() => choose(q._id, oi)}
                        className="peer sr-only"
                      />
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold peer-focus-visible:ring-4 peer-focus-visible:ring-indigo/25 ${
                          selected ? "bg-indigo text-white" : "border border-line bg-white text-muted group-hover:text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        {LETTERS[oi] || oi + 1}
                      </span>
                      <span className="min-w-0 text-[15px] text-ink">{opt}</span>
                    </label>
                  );
                })}
              </div>
            </QuestionCard>
          );
        })}
      </ol>

      {submitError && (
        <div role="alert" className="mt-6 rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-ink">
          {submitError}
        </div>
      )}

      {confirmPartial && (
        <div role="alert" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-marigold/40 bg-marigold/10 px-4 py-3 text-sm text-ink">
          <span>
            You have {unanswered} unanswered {unanswered === 1 ? "question" : "questions"}. They'll count as incorrect.
          </span>
          <span className="flex gap-2">
            <button onClick={() => setConfirmPartial(false)} className="rounded-lg border border-line bg-white px-3 py-1.5 font-medium hover:bg-paper">
              Keep going
            </button>
            <button onClick={() => doSubmit()} className="rounded-lg bg-ink px-3 py-1.5 font-medium text-white hover:bg-indigo">
              Submit anyway
            </button>
          </span>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => goTo(page - 1)}
          disabled={page === 0}
          className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <nav className="hidden flex-wrap items-center justify-center gap-1 sm:flex" aria-label="Pages">
          {Array.from({ length: totalPages }, (_, p) => {
            const pq = questions.slice(p * QUESTIONS_PER_PAGE, (p + 1) * QUESTIONS_PER_PAGE);
            const done = pq.every((q) => isAnswered(answers[q._id]));
            return (
              <button
                key={p}
                onClick={() => goTo(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p + 1}${done ? ", complete" : ""}`}
                className={`h-8 w-8 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                  p === page ? "bg-indigo text-white" : done ? "bg-indigo/10 text-indigo hover:bg-indigo/20" : "border border-line bg-white text-muted hover:text-ink"
                }`}
              >
                {p + 1}
              </button>
            );
          })}
        </nav>
        {isLast ? (
          <button
            onClick={onSubmitClick}
            disabled={submitting}
            className="rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? "Scoring your answers…" : "Submit test"}
          </button>
        ) : (
          <button
            onClick={() => goTo(page + 1)}
            className="flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo"
          >
            Next
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
};

export default IQTest;
