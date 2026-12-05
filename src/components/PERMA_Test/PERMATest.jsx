import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePERMA } from "../../context/PERMAContext";
import { useAuth } from "../../context/AuthContext";
import { PERMATestSkeleton } from "../common/skeletons";
import TestShell from "../tests/TestShell";
import PageOverview from "../tests/PageOverview";
import QuestionCard from "../tests/QuestionCard";
import ScaleTen from "../tests/ScaleTen";
import PageNav from "../tests/PageNav";
import LoadProblem from "../tests/LoadProblem";

const QUESTIONS_PER_PAGE = 5;
const KEYS = ["perma_test_answers", "perma_test_completed", "perma_session_id"];
const isAnswered = (v) => v !== undefined && v !== null && v !== "";

const getSessionId = () => {
  let id = localStorage.getItem("perma_session_id");
  if (!id) {
    id = `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem("perma_session_id", id);
  }
  return id;
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const PERMATest = () => {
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
  } = usePERMA();

  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState(location.state?.message || "");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const refs = useRef({});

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
    const completed = localStorage.getItem("perma_test_completed") === "true";
    if (isAuthenticated && completed && localStorage.getItem("perma_session_id")) {
      navigate("/perma-result", { replace: true });
      return;
    }
    if (!testInProgress && questions.length === 0) startFresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testInProgress, questions.length, isAuthenticated, navigate]);

  useEffect(() => {
    const stored = localStorage.getItem("perma_test_answers");
    if (!stored || questions.length === 0) return;
    try {
      Object.entries(JSON.parse(stored)).forEach(([id, a]) => setAnswer(id, a));
    } catch {
      KEYS.forEach((k) => localStorage.removeItem(k));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length]);

  if (isLoading && questions.length === 0) return <PERMATestSkeleton />;

  const total = questions.length;
  const answeredCount = questions.filter((q) => isAnswered(answers[q._id])).length;
  const totalPages = Math.max(1, Math.ceil(total / QUESTIONS_PER_PAGE));
  const start = page * QUESTIONS_PER_PAGE;
  const pageQuestions = questions.slice(start, start + QUESTIONS_PER_PAGE);
  const pageComplete = pageQuestions.every((q) => isAnswered(answers[q._id]));

  const handleRestart = () => {
    resetTest();
    setPage(0);
    setSubmitError("");
    KEYS.slice(0, 2).forEach((k) => localStorage.removeItem(k));
    scrollToTop();
    startFresh();
  };

  const shell = (children) => (
    <TestShell test="perma" title="PERMA wellbeing test" shortTitle="PERMA" answered={answeredCount} total={total} onRestart={handleRestart}
      aside={total ? <PageOverview questions={questions} isAnswered={(q) => isAnswered(answers[q._id])} perPage={QUESTIONS_PER_PAGE} current={page} onJump={(p) => goTo(p)} color="var(--color-marigold)" /> : null}
    >
      {children}
    </TestShell>
  );

  if (total === 0) return shell(<LoadProblem failed={loadFailed || !!error} onRetry={startFresh} />);

  const handleAnswer = (i, id, value) => {
    setAnswer(id, value);
    setSubmitError("");
    const next = pageQuestions.slice(i + 1).find((q) => !isAnswered(answers[q._id]));
    if (next) setTimeout(() => refs.current[next._id]?.scrollIntoView({ behavior: "smooth", block: "center" }), 180);
  };

  const goTo = (p) => {
    setPage(p);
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
        localStorage.setItem("perma_test_answers", JSON.stringify(answers));
        localStorage.setItem("perma_test_completed", "true");
        navigate("/login", {
          state: {
            from: { pathname: "/perma-test" },
            message: "Your PERMA result is ready. Sign in or create an account to save it and see your full report.",
          },
        });
        return;
      }
      const res = await submitTest();
      if (!res?.success) throw new Error(res?.message);
      KEYS.forEach((k) => localStorage.removeItem(k));
      navigate(res.result?.id ? `/perma-result/${res.result.id}` : "/perma-result");
    } catch (e) {
      setSubmitError(e?.message ? `We couldn't submit your answers: ${e.message}` : "We couldn't submit your answers. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return shell(
    <>
      {page === 0 && (
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">How you're doing</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            Rate each statement from 0 to 10 based on how you've felt over the past few weeks. Use the whole scale, and go
            with what's true for you rather than what you think it should be.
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
          Page {page + 1} of {totalPages}
        </span>
        <span className="tabular-nums sm:hidden">
          {answeredCount}/{total} answered
        </span>
      </div>

      <ol className="grid gap-4 xl:grid-cols-2 xl:[&>*:last-child:nth-child(odd)]:col-span-2">
        {pageQuestions.map((q, i) => (
          <QuestionCard
            key={q._id}
            ref={(el) => (refs.current[q._id] = el)}
            id={q._id}
            number={start + i + 1}
            text={q.question}
            answered={isAnswered(answers[q._id])}
          >
            <ScaleTen
              name={`q-${q._id}`}
              labelledBy={`q-${q._id}`}
              value={answers[q._id]}
              onChange={(v) => handleAnswer(i, q._id, v)}
            />
          </QuestionCard>
        ))}
      </ol>

      {submitError && (
        <div role="alert" className="mt-6 rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-ink">
          {submitError}
        </div>
      )}

      <PageNav
        page={page}
        totalPages={totalPages}
        canNext={pageComplete}
        canSubmit={isTestComplete()}
        onPrev={() => goTo(page - 1)}
        onNext={() => goTo(page + 1)}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="See my wellbeing"
        accent="bg-marigold"
      />
    </>
  );
};

export default PERMATest;
