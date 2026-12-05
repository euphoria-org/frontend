import React from "react";

// 5-point agreement scale. Larger circles at the extremes; disagree side in rose,
// agree side in teal, neutral in grey. Native radios keep it keyboard accessible.
const options = [
  { value: "1", label: "Strongly disagree", size: "h-11 w-11 sm:h-14 sm:w-14", color: "var(--color-rose)" },
  { value: "2", label: "Disagree", size: "h-9 w-9 sm:h-11 sm:w-11", color: "var(--color-rose)" },
  { value: "3", label: "Neutral", size: "h-7 w-7 sm:h-9 sm:w-9", color: "var(--color-muted)" },
  { value: "4", label: "Agree", size: "h-9 w-9 sm:h-11 sm:w-11", color: "var(--color-teal)" },
  { value: "5", label: "Strongly agree", size: "h-11 w-11 sm:h-14 sm:w-14", color: "var(--color-teal)" },
];

const LikertScale = ({ name, value, onChange, labelledBy }) => (
  <div role="radiogroup" aria-labelledby={labelledBy} className="mt-6">
    <div className="flex items-center justify-between gap-1 sm:justify-center sm:gap-6">
      {options.map((o) => {
        const selected = value === o.value;
        return (
          <label key={o.value} className="group relative flex cursor-pointer items-center justify-center" title={o.label}>
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={selected}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
              aria-label={o.label}
            />
            <span
              className={`flex items-center justify-center rounded-full border-2 transition-all duration-150 peer-focus-visible:ring-4 peer-focus-visible:ring-teal/25 ${o.size} ${
                selected ? "scale-105 shadow-[0_8px_20px_-8px_rgba(20,35,42,0.5)]" : "group-hover:scale-105"
              }`}
              style={{
                borderColor: o.color,
                background: selected ? o.color : `color-mix(in srgb, ${o.color} 6%, white)`,
              }}
            >
              {selected && (
                <svg viewBox="0 0 16 16" className="h-1/2 w-1/2 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </label>
        );
      })}
    </div>
    <div className="mt-3 flex justify-between text-xs font-medium sm:mx-auto sm:max-w-[25rem]">
      <span className="text-rose">Disagree</span>
      <span className="text-teal">Agree</span>
    </div>
  </div>
);

export default LikertScale;
