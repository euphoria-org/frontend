import React from "react";
import { testColors } from "./testColors";

// Test icons: clean 24px line icons (Lucide-style) in the test's colour on a soft tint.
// MBTI = face scan (who you are), PERMA = sprout (growth and wellbeing),
// IQ = shapes (pattern reasoning), EQ = heart (emotions).

const icons = {
  mbti: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path d="M9 9h.01" />
      <path d="M15 9h.01" />
    </>
  ),
  perma: (
    <>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </>
  ),
  iq: (
    <>
      <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <circle cx="17.5" cy="17.5" r="3.5" />
    </>
  ),
  eq: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
};

// `dark` renders a translucent tile for use on the night background.
const TestMark = ({ test, className = "h-10 w-10", rounded = "rounded-xl", dark = false }) => {
  const c = testColors[test];
  const style = dark
    ? {
        color: `color-mix(in srgb, ${c} 75%, white)`,
        background: `color-mix(in srgb, ${c} 18%, transparent)`,
        borderColor: `color-mix(in srgb, ${c} 35%, transparent)`,
      }
    : {
        color: c,
        background: `color-mix(in srgb, ${c} 12%, white)`,
        borderColor: `color-mix(in srgb, ${c} 22%, white)`,
      };
  return (
    <span
      className={`flex shrink-0 items-center justify-center border ${rounded} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[58%] w-[58%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icons[test]}
      </svg>
    </span>
  );
};

export default TestMark;
