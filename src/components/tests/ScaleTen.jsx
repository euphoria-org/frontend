import React from "react";

// 0–10 rating scale for PERMA. Numbers in a row, the chosen one filled in marigold.
const ScaleTen = ({ name, value, onChange, labelledBy, low = "Not at all", high = "Completely" }) => (
  <div role="radiogroup" aria-labelledby={labelledBy} className="mt-6">
    <div className="grid grid-cols-11 gap-1 sm:gap-2">
      {Array.from({ length: 11 }, (_, n) => {
        const selected = value === n;
        return (
          <label key={n} className="group relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={n}
              checked={selected}
              onChange={() => onChange(n)}
              className="peer sr-only"
              aria-label={`${n} out of 10`}
            />
            <span
              className={`flex aspect-square w-full items-center justify-center rounded-lg border text-sm font-medium tabular-nums transition-all duration-150 peer-focus-visible:ring-4 peer-focus-visible:ring-marigold/30 sm:rounded-xl sm:text-base ${
                selected
                  ? "scale-105 border-marigold bg-marigold text-white shadow-[0_8px_18px_-8px_rgba(233,162,59,0.8)]"
                  : "border-line bg-paper text-ink group-hover:border-marigold/60 group-hover:bg-marigold/5"
              }`}
            >
              {n}
            </span>
          </label>
        );
      })}
    </div>
    <div className="mt-2.5 flex justify-between text-xs text-muted">
      <span>0 · {low}</span>
      <span>{high} · 10</span>
    </div>
  </div>
);

export default ScaleTen;
