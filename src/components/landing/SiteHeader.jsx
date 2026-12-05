import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BrandMark from "./BrandMark";
import TestMark from "./TestMark";

const tests = [
  { key: "mbti", title: "MBTI personality", text: "Find your four-letter type across 16 personalities.", meta: "No time limit", to: "/test" },
  { key: "perma", title: "PERMA wellbeing", text: "Score the five pillars of a flourishing life.", meta: "No time limit", to: "/perma-test" },
  { key: "iq", title: "IQ reasoning", text: "Logic, pattern, verbal, number and spatial problems.", meta: "60-minute limit", to: "/iq-test" },
  { key: "eq", title: "EQ emotional intelligence", text: "Self-awareness, regulation and empathy.", meta: "No time limit", to: "/eq-test" },
];

const aboutLinks = [
  { key: "mbti", label: "About MBTI", text: "Preferences and the 16 types", to: "/about/mbti" },
  { key: "perma", label: "About PERMA", text: "The five pillars of wellbeing", to: "/about/perma" },
  { key: "iq", label: "About IQ", text: "What the score means", to: "/about/iq" },
  { key: "eq", label: "About EQ", text: "The four areas of emotional skill", to: "/about/eq" },
];

const Chevron = ({ open }) => (
  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 4.5 6 7.5l3-3" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const linkCls = "rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:bg-mist hover:text-ink";

/* A full-width mega menu. Opens on hover (desktop) or click; closes on Escape, outside click or leaving. */
const Dropdown = ({ id, label, openId, setOpenId, active, children }) => {
  const ref = useRef(null);
  const hoverAt = useRef(0);
  const closeTimer = useRef(null);
  const open = openId === id;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpenId(null);
    const onKey = (e) => e.key === "Escape" && setOpenId(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpenId]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        hoverAt.current = Date.now();
        setOpenId(id);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpenId((cur) => (cur === id ? null : cur)), 150);
      }}
    >
      <button
        className={`${linkCls} flex items-center gap-1.5 ${open || active ? "bg-mist text-ink" : ""}`}
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        onClick={() => {
          // A click right after hover-open should keep the menu open, not toggle it shut.
          if (Date.now() - hoverAt.current < 400) return;
          setOpenId(open ? null : id);
        }}
      >
        {label} <Chevron open={open} />
      </button>
      {/* Panel spans the full width directly under the header. */}
      <div
        id={`${id}-menu`}
        className={`fixed inset-x-0 top-16 z-50 border-b border-line bg-white shadow-[0_40px_80px_-40px_rgba(20,35,42,0.35)] transition-all duration-200 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-10">{children}</div>
      </div>
    </div>
  );
};

const testMeta = {
  mbti: ["No time limit", "Agree / disagree"],
  perma: ["No time limit", "0–10 ratings"],
  iq: ["60-minute limit", "Multiple choice"],
  eq: ["No time limit", "Agree / disagree"],
};

const MenuIntro = ({ title, text, link, to }) => (
  <div className="flex flex-col pr-4">
    <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    <Link to={to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal transition-all hover:gap-2.5">
      {link} <Arrow />
    </Link>
  </div>
);

const TestsMenu = () => (
  <div className="grid grid-cols-[17rem_1fr_20rem] gap-8">
    <MenuIntro
      title="Take a test"
      text="Four research-based tests, each looking at a different side of you. Results save to your dashboard."
      link="Compare the tests"
      to="/about"
    />
    <ul className="grid grid-cols-2 gap-3">
      {tests.map((t) => (
        <li key={t.key}>
          <Link
            to={t.to}
            className="group flex h-full gap-4 rounded-2xl border border-line bg-paper p-5 transition-all hover:-translate-y-0.5 hover:border-transparent hover:shadow-[0_18px_40px_-24px_rgba(20,35,42,0.45)]"
            style={{ "--tint": `color-mix(in srgb, var(--color-${t.key === "mbti" ? "teal" : t.key === "perma" ? "marigold" : t.key === "iq" ? "indigo" : "rose"}) 8%, white)` }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--tint)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "")}
          >
            <TestMark test={t.key} className="h-12 w-12" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 font-semibold text-ink">
                {t.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{t.text}</span>
              <span className="mt-3 flex flex-wrap gap-1.5">
                {testMeta[t.key].map((m) => (
                  <span key={m} className="rounded-full border border-line bg-white px-2 py-0.5 text-[11px] text-muted">{m}</span>
                ))}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
    <div className="flex flex-col justify-between rounded-2xl bg-night p-6 text-white">
      <div>
        <p className="text-lg font-semibold">Not sure where to start?</p>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          Most people begin with MBTI. It needs no preparation and gives you plenty to think about.
        </p>
      </div>
      <Link to="/test" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-night hover:bg-mist">
        Take MBTI first <Arrow />
      </Link>
    </div>
  </div>
);

const help = [
  { label: "How it works", text: "The three steps every test follows", to: "/#how-it-works", icon: "M4 6h12M4 10h12M4 14h7" },
  { label: "FAQ", text: "Answers about tests, results and Aura", to: "/faq", icon: "M7.5 7.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M10 14.5h.01" },
  { label: "Contact", text: "Questions or ideas? Write to us", to: "/contact", icon: "M3.5 5.5h13v9h-13zM4 6l6 4.5L16 6" },
];

const AboutMenu = () => (
  <div className="grid grid-cols-[20rem_1fr_17rem] gap-8">
    <Link to="/about" className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-night p-6 text-white">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-2xl"
        style={{ background: "radial-gradient(closest-side, var(--color-teal-2), transparent)" }}
      />
      <BrandMark className="relative h-11 w-11" />
      <span className="relative mt-10 block">
        <span className="block text-lg font-semibold">About Euphoria</span>
        <span className="mt-1.5 block text-sm leading-relaxed text-white/60">
          What we believe, how the tests fit together and how we treat your results.
        </span>
        <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-sage transition-all group-hover:gap-2.5">
          Read the overview <Arrow />
        </span>
      </span>
    </Link>
    <div>
      <p className="mb-3 text-sm font-medium text-muted">Test guides</p>
      <ul className="grid grid-cols-2 gap-2">
        {aboutLinks.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_34px_-24px_rgba(20,35,42,0.45)]">
              <TestMark test={l.key} className="h-11 w-11" />
              <span>
                <span className="block font-semibold text-ink">{l.label}</span>
                <span className="mt-0.5 block text-sm text-muted">{l.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div>
      <p className="mb-3 text-sm font-medium text-muted">Help</p>
      <ul className="grid gap-1">
        {help.map((h) => (
          <li key={h.label}>
            <a href={h.to} className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-paper">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-ink" aria-hidden="true">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={h.icon} />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">{h.label}</span>
                <span className="block text-xs text-muted">{h.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const SiteHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openId, setOpenId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setOpenId(null);
  }, [location.pathname, location.hash]);

  const name = (user?.name || user?.email?.split("@")[0] || "Account").split(" ")[0];
  const initial = name.charAt(0).toUpperCase();
  const onAbout = location.pathname.startsWith("/about");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
    <div
      aria-hidden="true"
      onClick={() => setOpenId(null)}
      className={`fixed inset-0 top-16 z-40 hidden bg-ink/20 backdrop-blur-[2px] transition-opacity duration-200 md:block ${
        openId ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    />
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="flex h-16 w-full items-center gap-8 px-4 sm:px-6 lg:px-10">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 text-ink">
          <BrandMark className="h-8 w-8" />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">Euphoria</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <Dropdown id="tests" label="Tests" openId={openId} setOpenId={setOpenId}>
            <TestsMenu />
          </Dropdown>
          <Dropdown id="about" label="About" openId={openId} setOpenId={setOpenId} active={onAbout}>
            <AboutMenu />
          </Dropdown>
          <a href="/#how-it-works" className={linkCls}>How it works</a>
          <Link to="/faq" className={linkCls}>FAQ</Link>
          <Link to="/contact" className={linkCls}>Contact</Link>
          {isAuthenticated && <Link to="/dashboard" className={linkCls}>Dashboard</Link>}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 text-sm font-medium text-ink hover:border-muted/40">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">{initial}</span>
                {name}
              </Link>
              <button onClick={handleLogout} className={linkCls}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkCls}>Log in</Link>
              <Link to="/signup" className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          className="ml-auto rounded-lg border border-line bg-white p-2 text-ink md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {mobileOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-4 pb-6 pt-4 md:hidden">
          <p className="px-1 text-xs font-medium text-muted">Tests</p>
          <ul className="mt-2 grid gap-1.5">
            {tests.map((t) => (
              <li key={t.key}>
                <Link to={t.to} className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
                  <TestMark test={t.key} className="h-10 w-10" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-ink">{t.title}</span>
                    <span className="block text-xs text-muted">{t.meta}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 px-1 text-xs font-medium text-muted">About</p>
          <ul className="mt-2 grid grid-cols-2 gap-1.5">
            <li className="col-span-2">
              <Link to="/about" className="block rounded-xl border border-line bg-white p-3 text-sm font-medium text-ink">About Euphoria</Link>
            </li>
            {aboutLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center gap-2 rounded-xl border border-line bg-white p-3 text-sm text-ink">
                  <TestMark test={l.key} className="h-7 w-7" rounded="rounded-lg" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <nav className="mt-5 grid border-t border-line pt-3 text-[15px] text-ink" aria-label="Mobile">
            <a href="/#how-it-works" className="rounded-lg px-1 py-2.5">How it works</a>
            <Link to="/faq" className="rounded-lg px-1 py-2.5">FAQ</Link>
            <Link to="/contact" className="rounded-lg px-1 py-2.5">Contact</Link>
            {isAuthenticated && <Link to="/dashboard" className="rounded-lg px-1 py-2.5">Dashboard</Link>}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="col-span-2 rounded-lg border border-line bg-white py-2.5 text-sm font-medium text-ink">
                Log out
              </button>
            ) : (
              <>
                <Link to="/login" className="rounded-lg border border-line bg-white py-2.5 text-center text-sm font-medium text-ink">Log in</Link>
                <Link to="/signup" className="rounded-lg bg-ink py-2.5 text-center text-sm font-medium text-white">Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
    </>
  );
};

export default SiteHeader;
