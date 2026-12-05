import React from "react";

// Previous / page dots / Next or Submit, plus a hint when the page isn't finished.
const PageNav = ({ page, totalPages, canNext, onPrev, onNext, onSubmit, submitLabel, submitting, canSubmit, accent = "bg-teal" }) => {
  const isLast = page === totalPages - 1;
  return (
    <>
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={onPrev}
          disabled={page === 0}
          className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          {Array.from({ length: totalPages }, (_, p) => (
            <span
              key={p}
              className={`h-1.5 rounded-full transition-all ${p === page ? `w-6 ${accent}` : p < page ? `w-1.5 ${accent} opacity-40` : "w-1.5 bg-line"}`}
            />
          ))}
        </div>

        {isLast ? (
          <button
            onClick={onSubmit}
            disabled={!canSubmit || submitting}
            className="rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? "Working out your result…" : submitLabel}
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={!canNext}
            className="flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        )}
      </div>
      {!(isLast ? canSubmit : canNext) && (
        <p className="mt-3 text-right text-xs text-muted">
          {isLast ? "Answer every question to see your result." : "Answer every question on this page to continue."}
        </p>
      )}
    </>
  );
};

export default PageNav;
