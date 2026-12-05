import React, { useState } from "react";
import { Link } from "react-router-dom";
import BrandMark from "../landing/BrandMark";
import TestMark from "../landing/TestMark";
import AuraAvatar from "../chatbot/AuraAvatar";
import { passwordChecks } from "./passwordRules";

/* Shared building blocks for the sign-in, sign-up and password screens. */


/* ---------- Layout ---------- */

// Tiny sparkline for the sample wellbeing trend.
const Spark = ({ values, color }) => {
  const W = 72, H = 24;
  const min = Math.min(...values), max = Math.max(...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, H - 3 - ((v - min) / (max - min || 1)) * (H - 6)]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-6 w-[72px]" aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lx} cy={ly} r="2.6" fill={color} />
    </svg>
  );
};

const rows = [
  { test: "mbti", label: "Personality", value: "INFJ", meta: "The Advocate" },
  { test: "perma", label: "Wellbeing", value: "7.8", unit: "/ 10", spark: [6.9, 7.1, 7.0, 7.4, 7.6, 7.8] },
  { test: "iq", label: "Reasoning", value: "118", meta: "Above average" },
];

const Aside = () => (
  <aside className="relative hidden overflow-hidden bg-night text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: "radial-gradient(ellipse 65% 55% at 50% 55%, #000, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 65% 55% at 50% 55%, #000, transparent 80%)",
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[58%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
      style={{ background: "radial-gradient(closest-side, var(--color-teal-2), transparent)" }}
    />

    <div className="relative px-12 pt-16 xl:px-20">
      <h2 className="max-w-md text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em]">
        Every result, kept in one place.
      </h2>
      <p className="mt-4 max-w-sm text-white/60">
        Save your tests, retake them whenever you like and ask Aura what your scores mean.
      </p>
    </div>

    {/* Sample profile card */}
    <div className="relative flex flex-1 items-center justify-center px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-sm font-semibold">P</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium leading-tight">Priya's profile</p>
              <p className="text-xs text-white/45">3 tests · updated today</p>
            </div>
            <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-white/55">Sample</span>
          </div>
          <ul className="divide-y divide-white/[0.07]">
            {rows.map((r) => (
              <li key={r.test} className="flex items-center gap-4 px-5 py-4">
                <TestMark test={r.test} className="h-10 w-10" dark />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white/45">{r.label}</p>
                  <p className="text-lg font-semibold tabular-nums tracking-tight">
                    {r.value}
                    {r.unit && <span className="ml-1 text-sm font-normal text-white/45">{r.unit}</span>}
                  </p>
                </div>
                {r.spark ? (
                  <div className="text-right">
                    <Spark values={r.spark} color="var(--color-sage)" />
                    <p className="text-[11px] text-sage">+0.9 since July</p>
                  </div>
                ) : (
                  <span className="text-sm text-white/55">{r.meta}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative -mt-3 ml-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-night-2 p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
          <AuraAvatar className="h-8 w-8" />
          <p className="text-sm leading-relaxed text-white/80">
            Relationships is your strongest pillar, so one-to-one time recharges you most.
          </p>
        </div>
      </div>
    </div>

    <ul className="relative flex flex-wrap gap-x-8 gap-y-2 px-12 pb-12 text-sm text-white/55 xl:px-20">
      {["Free to use", "Only you see your results", "Retake any time"].map((t) => (
        <li key={t} className="flex items-center gap-2">
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-sage" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  </aside>
);

export const AuthLayout = ({ title, subtitle, topLink, children, footer }) => (
  <div className="grid min-h-screen bg-paper text-ink antialiased lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <div className="flex min-h-screen flex-col px-5 sm:px-10">
      <header className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-ink">
          <BrandMark className="h-8 w-8" />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">Euphoria</span>
        </Link>
        {topLink}
      </header>

      <main className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-[400px] animate-rise">
          {title && <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink">{title}</h1>}
          {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-muted">{subtitle}</p>}
          <div className={title ? "mt-8" : ""}>{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-muted">{footer}</div>}
        </div>
      </main>

      <footer className="flex h-14 items-center justify-between gap-4 text-xs text-muted">
        <span>© {new Date().getFullYear()} Euphoria</span>
        <span className="flex gap-4">
          <Link to="/faq" className="hover:text-ink">FAQ</Link>
          <Link to="/contact" className="hover:text-ink">Contact</Link>
        </span>
      </footer>
    </div>
    <Aside />
  </div>
);

/* ---------- Form parts ---------- */

const inputBase =
  "block w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-4";

export const Field = ({ id, label, error, hint, type = "text", right, ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {right}
      </div>
      <div className="relative">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${inputBase} ${isPassword ? "pr-16" : ""} ${
            error ? "border-rose focus:border-rose focus:ring-rose/15" : "border-line focus:border-teal focus:ring-teal/10"
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 right-0 px-3.5 text-xs font-medium text-muted hover:text-ink"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
};

export const PasswordChecklist = ({ password }) => (
  <ul className="mt-2.5 grid gap-1" aria-label="Password requirements">
    {passwordChecks(password).map((c) => (
      <li key={c.label} className={`flex items-center gap-2 text-xs ${c.ok ? "text-teal" : "text-muted"}`}>
        <span
          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
            c.ok ? "border-teal bg-teal text-white" : "border-line bg-white"
          }`}
          aria-hidden="true"
        >
          {c.ok && (
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m2.5 6.5 2 2 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        {c.label}
        <span className="sr-only">{c.ok ? "(done)" : "(not yet)"}</span>
      </li>
    ))}
  </ul>
);

export const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const PrimaryButton = ({ loading, children, ...props }) => (
  <button
    type="submit"
    disabled={loading}
    className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-teal focus:outline-none focus-visible:ring-4 focus-visible:ring-teal/25 disabled:cursor-not-allowed disabled:opacity-60"
    {...props}
  >
    {loading && <Spinner />}
    {children}
  </button>
);

export const SecondaryButton = ({ className = "", ...props }) => (
  <button
    className={`flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:border-muted/40 hover:bg-paper ${className}`}
    {...props}
  />
);

export const GoogleButton = ({ loading, onClick, label = "Continue with Google" }) => (
  <SecondaryButton type="button" onClick={onClick} disabled={loading}>
    {loading ? (
      <Spinner />
    ) : (
      <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EB4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    )}
    {label}
  </SecondaryButton>
);

export const Divider = ({ children = "or" }) => (
  <div className="my-6 flex items-center gap-3 text-xs text-muted">
    <span className="h-px flex-1 bg-line" />
    {children}
    <span className="h-px flex-1 bg-line" />
  </div>
);

const alertStyles = {
  error: "border-rose/30 bg-rose/10",
  info: "border-teal/20 bg-teal/5",
  success: "border-sage/40 bg-sage/15",
};

export const Alert = ({ tone = "info", children }) => (
  <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm leading-relaxed text-ink ${alertStyles[tone]}`}>
    {children}
  </div>
);

export const StatusIcon = ({ tone = "success" }) => (
  <span
    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
      tone === "success" ? "bg-sage/25 text-teal" : tone === "mail" ? "bg-teal/10 text-teal" : "bg-rose/15 text-rose"
    }`}
    aria-hidden="true"
  >
    {tone === "success" && (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    )}
    {tone === "mail" && (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    )}
    {tone === "error" && (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" strokeLinecap="round" /></svg>
    )}
  </span>
);
