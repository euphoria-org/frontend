import React from "react";
import Bone from "./Bone";

// Loading state for the dashboard, on the paper theme.

const ResultsCardSkeleton = ({ rows = 3, label }) => (
  <div className="rounded-2xl border border-line bg-white p-6" role="status" aria-label={label}>
    <div className="flex items-center gap-3">
      <Bone className="h-10 w-10" rounded="rounded-xl" />
      <div className="flex-1">
        <Bone className="h-5 w-40" />
        <Bone className="mt-2 h-3.5 w-24" />
      </div>
      <Bone className="h-9 w-28" />
    </div>
    <div className="mt-6 divide-y divide-line">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-4">
          <Bone className="h-4 w-24" />
          <Bone className="h-4 flex-1" />
          <Bone className="h-4 w-16" />
        </div>
      ))}
    </div>
  </div>
);

const DashboardSkeleton = () => (
  <div className="min-h-screen bg-paper" role="status" aria-label="Loading your dashboard">
    <div className="border-b border-line">
      <div className="flex h-16 items-center gap-6 px-4 sm:px-6 lg:px-10">
        <Bone className="h-8 w-8" rounded="rounded-full" />
        <Bone className="h-4 w-24" />
        <Bone className="ml-auto h-9 w-28" rounded="rounded-full" />
      </div>
    </div>
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-10">
      <Bone className="h-9 w-72" />
      <Bone className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-2xl border border-line bg-white p-6">
            <Bone className="h-10 w-10" rounded="rounded-xl" />
            <Bone className="mt-5 h-4 w-24" />
            <Bone className="mt-2 h-7 w-32" />
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ResultsCardSkeleton />
        <ResultsCardSkeleton />
      </div>
    </div>
  </div>
);

export default DashboardSkeleton;
