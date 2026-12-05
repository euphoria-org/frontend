import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import PageShell from "../landing/PageShell";
import TestMark from "../landing/TestMark";
import AuraAvatar from "../chatbot/AuraAvatar";
import Bone from "../common/Bone";
import { testColors } from "../landing/testColors";
import useDashboardData from "./useDashboardData";
import AccountSettings from "./AccountSettings";
import VerifyBanner from "./VerifyBanner";
import { TESTS, formatDate } from "./testSummaries";

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
);

const SectionTitle = ({ title, text, right }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{title}</h2>
      {text && <p className="mt-1 text-[15px] text-muted">{text}</p>}
    </div>
    {right}
  </div>
);

/* Latest result per test */
const LatestCard = ({ test, entry }) => {
  const latest = entry.results[0];
  if (entry.status === "loading") {
    return (
      <div className="rounded-2xl border border-line bg-white p-6" role="status" aria-label={`Loading ${test.name} results`}>
        <Bone className="h-11 w-11" rounded="rounded-xl" />
        <Bone className="mt-6 h-4 w-24" />
        <Bone className="mt-2 h-9 w-28" />
        <Bone className="mt-6 h-9 w-full" />
      </div>
    );
  }
  if (!latest) {
    return (
      <div className="flex flex-col rounded-2xl border border-dashed border-line bg-paper p-6">
        <TestMark test={test.key} className="h-11 w-11" />
        <p className="mt-6 text-sm text-muted">{test.title}</p>
        <p className="mt-1 text-lg font-semibold text-ink">{entry.status === "error" ? "Couldn't load results" : "Not taken yet"}</p>
        <div className="flex-1" />
        <Link to={test.takePath} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal hover:gap-3 transition-all">
          Take the {test.name} test <Arrow />
        </Link>
      </div>
    );
  }
  const s = test.summary(latest);
  return (
    <div
      className="flex flex-col rounded-2xl border border-line p-6"
      style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${testColors[test.key]} 7%, white), white)` }}
    >
      <div className="flex items-start justify-between">
        <TestMark test={test.key} className="h-11 w-11" />
        <span className="text-xs text-muted">{formatDate(latest.completedAt)}</span>
      </div>
      <p className="mt-6 text-sm text-muted">{test.title}</p>
      <p className="mt-1 text-4xl font-bold tabular-nums tracking-tight text-ink">
        {s.value}
        {s.unit && <span className="ml-1 text-base font-medium text-muted">{s.unit}</span>}
      </p>
      <p className="mt-1 text-sm font-medium" style={{ color: testColors[test.key] }}>{s.caption}</p>
      <div className="mt-6 flex gap-2">
        <Link to={test.resultPath(latest._id || latest.id)} className="flex-1 rounded-xl bg-ink px-3 py-2.5 text-center text-sm font-medium text-white hover:bg-teal">
          View result
        </Link>
        <Link to={test.takePath} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-medium text-ink hover:bg-paper">
          Retake
        </Link>
      </div>
    </div>
  );
};

/* Trend line for numeric tests (oldest → newest) */
const Trend = ({ values, max, color }) => {
  if (values.length < 2) return null;
  const W = 640, H = 140, pad = 10;
  const lo = Math.max(0, Math.min(...values) - max * 0.1);
  const hi = Math.min(max, Math.max(...values) + max * 0.1);
  const px = (i) => pad + (i / (values.length - 1)) * (W - pad * 2);
  const py = (v) => H - pad - ((v - lo) / (hi - lo || 1)) * (H - pad * 2);
  const d = values.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
  const first = values[0], last = values[values.length - 1];
  const change = last - first;
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-muted">Over {values.length} attempts</span>
        <span className={`font-medium ${change >= 0 ? "text-teal" : "text-rose"}`}>
          {change >= 0 ? "+" : ""}
          {Number.isInteger(change) ? change : change.toFixed(1)} since your first
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Scores from ${first} to ${last}`}>
        <path d={`${d} L${px(values.length - 1)},${H} L${px(0)},${H} Z`} fill={color} fillOpacity="0.1" />
        <path d={d} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        {values.map((v, i) => (
          <circle key={i} cx={px(i)} cy={py(v)} r={i === values.length - 1 ? 5 : 3} fill={color} stroke="#fff" strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
};

const History = ({ data }) => {
  const [active, setActive] = useState("mbti");
  const test = TESTS.find((t) => t.key === active);
  const entry = data[active];
  const results = entry.results;
  const trendValues = test.metric ? results.slice().reverse().map(test.metric) : [];

  return (
    <>
      <div role="tablist" aria-label="Choose a test" className="mb-5 flex flex-wrap gap-2">
        {TESTS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={active === t.key}
            onClick={() => setActive(t.key)}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active === t.key ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-muted/40"
            }`}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: testColors[t.key] }} aria-hidden="true" />
            {t.name}
            <span className={`tabular-nums ${active === t.key ? "text-white/60" : "text-muted"}`}>{data[t.key].results.length}</span>
          </button>
        ))}
      </div>

      {entry.status === "loading" ? (
        <div className="grid gap-2">
          {[0, 1, 2].map((i) => <Bone key={i} className="h-16 w-full" rounded="rounded-xl" />)}
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-paper p-8 text-center">
          <p className="font-medium text-ink">No {test.name} results yet</p>
          <p className="mt-1 text-sm text-muted">Your attempts will appear here so you can see how they change.</p>
          <Link to={test.takePath} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-white hover:bg-teal">
            Take the {test.name} test <Arrow />
          </Link>
        </div>
      ) : (
        <div className={`grid gap-4 ${trendValues.length >= 2 ? "lg:grid-cols-[1fr_1.1fr]" : ""}`}>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {results.map((r, i) => {
              const s = test.summary(r);
              return (
                <li key={r._id || i}>
                  <Link to={test.resultPath(r._id || r.id)} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-paper">
                    <span className="w-28 shrink-0 text-sm text-muted">{formatDate(r.completedAt)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="font-semibold tabular-nums text-ink">
                        {s.value}
                        {s.unit && <span className="ml-1 text-sm font-normal text-muted">{s.unit}</span>}
                      </span>
                      <span className="ml-3 text-sm text-muted">{s.caption}</span>
                    </span>
                    {i === 0 && <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] text-muted">Latest</span>}
                    <span className="text-muted"><Arrow /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {trendValues.length >= 2 && <Trend values={trendValues} max={test.metricMax} color={testColors[test.key]} />}
        </div>
      )}
    </>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const { data } = useDashboardData();
  const first = (user?.name || "there").split(" ")[0];
  const taken = TESTS.filter((t) => data[t.key].results.length > 0).length;
  const allLoaded = TESTS.every((t) => data[t.key].status !== "loading");
  const nextTest = TESTS.find((t) => data[t.key].results.length === 0);

  return (
    <PageShell>
      <VerifyBanner />
      <section className="border-b border-line">
        <Container className="flex flex-wrap items-end justify-between gap-6 py-12 sm:py-16">
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal text-2xl font-semibold text-white" aria-hidden="true">
              {first.charAt(0).toUpperCase()}
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">Welcome back, {first}</h1>
              <p className="mt-1 text-[15px] text-muted">
                {allLoaded ? `You've taken ${taken} of 4 tests.` : "Loading your results…"} {user?.email && <span className="hidden sm:inline">· {user.email}</span>}
              </p>
            </div>
          </div>
          {allLoaded && nextTest && (
            <Link to={nextTest.takePath} className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal">
              Take the {nextTest.name} test next <Arrow />
            </Link>
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-white">
        <Container className="py-12">
          <SectionTitle title="Your latest results" text="One card per test. Open a result for the full report." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {TESTS.map((t) => (
              <LatestCard key={t.key} test={t} entry={data[t.key]} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-10 py-12 xl:grid-cols-[1fr_22rem]">
          <div className="min-w-0">
            <SectionTitle title="History" text="Every attempt you've saved. Retake a test to see how you change." />
            <History data={data} />
          </div>
          <aside className="flex flex-col justify-between rounded-2xl bg-night p-6 text-white xl:mt-[4.25rem] xl:self-start">
            <div>
              <AuraAvatar className="h-11 w-11" />
              <h3 className="mt-5 text-lg font-semibold">Ask Aura about your results</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                Aura can see the results on this page. Open the chat in the corner and ask how they fit together.
              </p>
            </div>
            <p className="mt-6 text-sm text-sage">Try: "What do my MBTI and EQ results say about how I handle conflict?"</p>
          </aside>
        </Container>
      </section>

      <section id="account" className="scroll-mt-16 bg-white">
        <Container className="py-12">
          <SectionTitle title="Account" text="Update your details and password." />
          <AccountSettings />
        </Container>
      </section>
    </PageShell>
  );
};

export default Dashboard;
