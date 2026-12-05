import React from "react";

/*
  Side-panel map of the test's pages: how many answers each page has, which page you're on,
  and a shortcut to any page you're allowed to open. With `free`, every page is open (IQ lets
  you skip ahead); otherwise a page opens once every page before it is complete.
*/
const PageOverview = ({ questions, isAnswered, perPage, current, onJump, color, free = false }) => {
  const pages = [];
  for (let i = 0; i < questions.length; i += perPage) {
    const slice = questions.slice(i, i + perPage);
    pages.push({ done: slice.filter(isAnswered).length, size: slice.length });
  }
  const firstOpen = pages.findIndex((p) => p.done < p.size);
  const reachable = (p) => free || firstOpen === -1 || p <= firstOpen;

  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm font-medium text-ink">Your answers</p>
      <ol className="mt-3 grid grid-cols-4 gap-2">
        {pages.map((p, i) => {
          const complete = p.done === p.size;
          const isCurrent = i === current;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onJump(i)}
                disabled={!reachable(i) || isCurrent}
                aria-current={isCurrent ? "page" : undefined}
                aria-label={`Page ${i + 1}: ${p.done} of ${p.size} answered`}
                className={`flex h-11 w-full flex-col items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition ${
                  isCurrent
                    ? "border-ink bg-ink text-white"
                    : complete
                      ? "border-transparent text-white hover:opacity-90"
                      : reachable(i)
                        ? "border-line bg-paper text-ink hover:border-teal"
                        : "cursor-not-allowed border-line bg-paper text-muted/60"
                }`}
                style={complete && !isCurrent ? { background: color } : undefined}
              >
                {i + 1}
                <span className={`mt-0.5 text-[10px] font-medium ${isCurrent || complete ? "text-white/80" : "text-muted"}`}>
                  {p.done}/{p.size}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        {free ? "Jump to any page. You can come back before you submit." : "Finish a page to unlock the next one."}
      </p>
    </div>
  );
};

export default PageOverview;
