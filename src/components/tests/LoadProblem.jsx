import React from "react";
import { useNavigate } from "react-router-dom";

// Shown when a test's questions fail to load or none exist yet.
const LoadProblem = ({ failed, onRetry }) => {
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-8 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-ink">
        {failed ? "We couldn't load the questions" : "No questions available yet"}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        {failed
          ? "Check your connection and try again. If it keeps happening, let us know from the contact page."
          : "This test isn't set up yet. Please check back soon."}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={onRetry} className="rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-teal">
          Try again
        </button>
        <button onClick={() => navigate("/")} className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-paper">
          Go home
        </button>
      </div>
    </div>
  );
};

export default LoadProblem;
