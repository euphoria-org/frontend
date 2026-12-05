import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMBTI } from "../../context/MBTIContext";
import { useAuth } from "../../context/AuthContext";
import { MBTITestSkeleton } from "../common/skeletons";
import TestShell from "../tests/TestShell";
import PageOverview from "../tests/PageOverview";
import LikertScale from "../tests/LikertScale";

const QUESTIONS_PER_PAGE = 5;

const getSessionId = () => {
  let sessionId = localStorage.getItem("mbti_session_id");
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem("mbti_session_id", sessionId);
  }
  return sessionId;
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const MBTITest = () => {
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
    isTestComplete,
  } = useMBTI();

  const [currentPage, setCurrentPage] = useState(0);
  const [notice, setNotice] = useState(location.state?.message || "");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const questionRefs = useRef({});

  const startFresh = async () => {
    clearError();
    setLoadFailed(false);
    const res = await startTest();
    if (!res?.success) setLoadFailed(true);
  };

  // Clear a one-off message passed in navigation state (e.g. from the result page).
  useEffect(() => {
    if (!location.state?.message) return;
    const t = setTimeout(() => {
      setNotice("");
      navigate(location.pathname, { replace: true });
    }, 6000);
    return () => clearTimeout(t);
  }, [location.state, location.pathname, navigate]);

  // A signed-in person with a finished guest test goes straight to their result.
  // Otherwise load the questions if we don't have them yet.
  useEffect(() => {
    const completed = localStorage.getItem("mbti_test_completed") === "true";
    if (isAuthenticated && completed && localStorage.getItem("mbti_session_id")) {
      navigate("/result", { replace: true });
      return;
    }
    if (!testInProgress && questions.length === 0) startFresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testInProgress, questions.length, isAuthenticated, navigate]);

  // Restore answers saved before a guest was sent to sign in.
  useEffect(() => {
    const stored = localStorage.getItem("mbti_test_answers");
    if (!stored || questions.length === 0) return;
    try {
      Object.entries(JSON.parse(stored)).forEach(([id, a]) => setAnswer(id, a));
    } catch {
      ["mbti_test_answers", "mbti_test_completed", "mbti_session_id"].forEach((k) => localStorage.removeItem(k));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length]);

  if (isLoading && questions.length === 0) return <MBTITestSkeleton />;

  const total = questions.length;
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const totalPages = Math.max(1, Math.ceil(total / QUESTIONS_PER_PAGE));
  const start = currentPage * QUESTIONS_PER_PAGE;
  const pageQuestions = questions.slice(start, start + QUESTIONS_PER_PAGE);
  const pageComplete = pageQuestions.every((q) => answers[q._id]);
  const isLastPage = currentPage === totalPages - 1;

  const handleRestart = () => {
    resetTest();
    setCurrentPage(0);
    setSubmitError("");
    ["mbti_test_answers", "mbti_test_completed"].forEach((k) => localStorage.removeItem(k));
    scrollToTop();
    startFresh();
  };

  if (total === 0) {
    return (
      <TestShell test="mbti" title="MBTI personality test" shortTitle="MBTI" answered={0} total={0} onRestart={handleRestart}>
        <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            {loadFailed || error ? "We couldn't load the questions" : "No questions available yet"}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            {loadFailed || error
              ? "Check your connection and try again. If it keeps happening, let us know from the contact page."
              : "The test isn't set up yet. Please check back soon."}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={startFresh} className="rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-teal">
              Try again
            </button>
            <button onClick={() => navigate("/")} className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-paper">
              Go home
            </button>
          </div>
        </div>
      </TestShell>
    );
  }

  // After answering, gently move to the next unanswered question on this page.
  const handleAnswer = (qIndex, questionId, value) => {
    setAnswer(questionId, value);
    setSubmitError("");
    const next = pageQuestions.slice(qIndex + 1).find((q) => !answers[q._id] && q._id !== questionId);
    if (next && questionRefs.current[next._id]) {
      setTimeout(() => questionRefs.current[next._id]?.scrollIntoView({ behavior: "smooth", block: "center" }), 180);
    }
  };

  const goToPage = (p) => {
    setCurrentPage(p);
    scrollToTop();
  };

  const handleSubmit = async () => {
    if (!isTestComplete()) {
      setSubmitError("Answer every question before you finish.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      if (!isAuthenticated) {
        const res = await submitTestGuest(getSessionId());
        if (!res?.success) throw new Error(res?.message);
        localStorage.setItem("mbti_test_answers", JSON.stringify(answers));
        localStorage.setItem("mbti_test_completed", "true");
        navigate("/login", {
          state: {
            from: { pathname: "/test" },
            message: "Your MBTI result is ready. Sign in or create an account to save it and see your full report.",
          },
        });
        return;
      }
      const res = await submitTest();
      if (!res?.success) throw new Error(res?.message);
      ["mbti_test_answers", "mbti_test_completed", "mbti_session_id"].forEach((k) => localStorage.removeItem(k));
      navigate(res.result?.id ? `/result/${res.result.id}` : "/result");
    } catch (e) {
      setSubmitError(e?.message ? `We couldn't submit your answers: ${e.message}` : "We couldn't submit your answers. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <TestShell
      test="mbti"
      title="MBTI personality test"
      shortTitle="MBTI"
      answered={answeredCount}
      total={total}
      onRestart={handleRestart}
      aside={<PageOverview questions={questions} isAnswered={(q) => !!answers[q._id]} perPage={QUESTIONS_PER_PAGE} current={currentPage} onJump={(p) => goToPage(p)} color="var(--color-teal)" />}
    >
      {currentPage === 0 && (
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">Your personality type</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            Read each statement and choose how much you agree. Go with your first instinct, and answer as you
            usually are, not as you'd like to be. There are no right or wrong answers.
          </p>
        </div>
      )}

      {notice && (
        <div role="status" className="mb-6 rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-sm text-ink">
          {notice}
        </div>
      )}

      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span>
          Page {currentPage + 1} of {totalPages}
        </span>
        <span className="tabular-nums sm:hidden">
          {answeredCount}/{total} answered
        </span>
      </div>

      <ol className="grid gap-4 xl:grid-cols-2 xl:[&>*:last-child:nth-child(odd)]:col-span-2">
        {pageQuestions.map((q, i) => {
          const value = answers[q._id] || "";
          const number = start + i + 1;
          return (
            <li
              key={q._id}
              ref={(el) => (questionRefs.current[q._id] = el)}
              className={`scroll-mt-28 rounded-2xl border bg-white p-5 transition-colors sm:p-7 ${
                value ? "border-line" : "border-line shadow-[0_12px_30px_-24px_rgba(20,35,42,0.35)]"
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                    value ? "bg-teal text-white" : "bg-mist text-muted"
                  }`}
                  aria-hidden="true"
                >
                  {value ? (
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    number
                  )}
                </span>
                <h2 id={`q-${q._id}`} className="flex-1 text-[17px] font-medium leading-relaxed text-ink sm:text-lg">
                  <span className="sr-only">Question {number}: </span>
                  {q.question}
                </h2>
                {value && (
                  <button
                    onClick={() => setAnswer(q._id, "")}
                    className="shrink-0 rounded-md px-2 py-1 text-xs text-muted hover:bg-mist hover:text-ink"
                  >
                    Clear
                  </button>
                )}
              </div>
              <LikertScale
                name={`q-${q._id}`}
                labelledBy={`q-${q._id}`}
                value={value}
                onChange={(v) => handleAnswer(i, q._id, v)}
              />
            </li>
          );
        })}
      </ol>

      {submitError && (
        <div role="alert" className="mt-6 rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-ink">
          {submitError}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 0}
          className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          {Array.from({ length: totalPages }, (_, p) => (
            <span
              key={p}
              className={`h-1.5 rounded-full transition-all ${p === currentPage ? "w-6 bg-teal" : p < currentPage ? "w-1.5 bg-teal/40" : "w-1.5 bg-line"}`}
            />
          ))}
        </div>

        {isLastPage ? (
          <button
            onClick={handleSubmit}
            disabled={!isTestComplete() || submitting}
            className="flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? "Working out your type…" : "See my result"}
          </button>
        ) : (
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={!pageComplete}
            className="flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        )}
      </div>
      {!pageComplete && (
        <p className="mt-3 text-right text-xs text-muted">Answer every question on this page to continue.</p>
      )}
    </TestShell>
  );
};

export default MBTITest;
