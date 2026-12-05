import React from "react";
import Bone from "./Bone";

// Loading state for the test pages. Mirrors TestShell: slim top bar, intro, question cards.
const TestSkeleton = ({ questions = 5, label = "Loading your test" }) => (
  <div className="min-h-screen bg-paper" role="status" aria-label={label}>
    <div className="sticky top-0 border-b border-line bg-paper">
      <div className="flex h-16 w-full items-center gap-4 px-4 sm:px-6 lg:px-10">
        <Bone className="h-8 w-8" rounded="rounded-full" />
        <span className="h-6 w-px bg-line" />
        <Bone className="h-8 w-8" />
        <Bone className="h-4 w-40" />
        <Bone className="ml-auto hidden h-4 w-28 sm:block" />
        <Bone className="h-8 w-16" />
      </div>
      <div className="h-1 bg-mist" />
    </div>

    <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <Bone className="h-9 w-64" />
      <Bone className="mt-4 h-4 w-full max-w-xl" />
      <Bone className="mt-2 h-4 w-3/4 max-w-md" />

      <div className="mt-10 grid gap-4">
        {Array.from({ length: questions }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-line bg-white p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <Bone className="h-7 w-7 shrink-0" rounded="rounded-full" />
              <div className="flex-1">
                <Bone className="h-5 w-full" />
                <Bone className="mt-2 h-5 w-2/3" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-1 sm:justify-center sm:gap-6">
              {[14, 11, 9, 11, 14].map((s, j) => (
                <Bone key={j} rounded="rounded-full" style={{ width: `${s * 0.25}rem`, height: `${s * 0.25}rem` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    <span className="sr-only">{label}…</span>
  </div>
);

export default TestSkeleton;
