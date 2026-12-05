import React, { forwardRef } from "react";

// One question: number (turns into a check once answered), text, optional Clear, answer area.
const QuestionCard = forwardRef(({ id, number, text, answered, onClear, meta, children }, ref) => (
  <li ref={ref} className="scroll-mt-28 rounded-2xl border border-line bg-white p-5 sm:p-7">
    <div className="flex items-start gap-4">
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
          answered ? "bg-teal text-white" : "bg-mist text-muted"
        }`}
        aria-hidden="true"
      >
        {answered ? (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          number
        )}
      </span>
      <div className="min-w-0 flex-1">
        {meta && <div className="mb-2 flex flex-wrap gap-1.5">{meta}</div>}
        <h2 id={`q-${id}`} className="whitespace-pre-line text-[17px] font-medium leading-relaxed text-ink sm:text-lg">
          <span className="sr-only">Question {number}: </span>
          {text}
        </h2>
      </div>
      {answered && onClear && (
        <button onClick={onClear} className="shrink-0 rounded-md px-2 py-1 text-xs text-muted hover:bg-mist hover:text-ink">
          Clear
        </button>
      )}
    </div>
    {children}
  </li>
));

QuestionCard.displayName = "QuestionCard";

export default QuestionCard;
