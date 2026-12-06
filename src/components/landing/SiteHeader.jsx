import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BrandMark from "./BrandMark";
import TestMark from "./TestMark";

const tests = [
  { key: "mbti", title: "MBTI personality", text: "Your four-letter type across 16 personalities.", meta: ["No time limit", "~8 min"], to: "/test" },
  { key: "perma", title: "PERMA wellbeing", text: "The five pillars of a flourishing life.", meta: ["No time limit", "~5 min"], to: "/perma-test" },
  { key: "iq", title: "IQ reasoning", text: "Logic, pattern, verbal, number and spatial problems.", meta: ["60-min limit", "30 questions"], to: "/iq-test" },
  { key: "eq", title: "EQ emotional intelligence", text: "Self-awareness, regulation and empathy.", meta: ["No time limit", "~5 min"], to: "/eq-test" },
];

const guides = [
  { key: "mbti", label: "About MBTI", text: "Preferences and the 16 types", to: "/about/mbti" },
  { key: "perma", label: "About PERMA", text: "The five pillars of wellbeing", to: "/about/perma" },
  { key: "iq", label: "About IQ", text: "What the score means", to: "/about/iq" },
  { key: "eq", label: "About EQ", text: "The four areas of emotional skill", to: "/about/eq" },
];

const help = [
  { label: "How it works", to: "/#how-it-works" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const TINT = { mbti: "teal", perma: "marigold", iq: "indigo", eq: "rose" };

const Chevron = ({ open }) => (
  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M3 4.5 6 7.5l3-3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Arrow = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

// Plain text links; the active or open one gets a short teal underline.
const navLink = (active) =>
  `relative whitespace-nowrap px-3 py-2 text-[14px] transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-[2px] after:rounded-full after:bg-teal after:transition-transform after:duration-200 ${
    active ? "text-ink after:scale-x-100" : "text-muted hover:text-ink after:scale-x-0"
  }`;

/*
  A menu that opens under the navigation, centred on it. Opens on hover or click; closes on
  Escape, outside click or leaving. The panel stays inside this element's DOM, so moving the
  pointer from the link into the panel keeps it open.
*/
const Dropdown = ({ id, label, openId, setOpenId, active, width, children }) => {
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
        closeTimer.current = setTimeout(() => setOpenId((cur) => (cur === id ? null : cur)), 180);
      }}
    >
      <button
        className={`${navLink(open || active)} flex items-center gap-1`}
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        onClick={() => {
          if (Date.now() - hoverAt.current < 400) return; // a click right after hover-open keeps it open
          setOpenId(open ? null : id);
        }}
      >
        {label} <Chevron open={open} />
      </button>
      {/* Positioned against the <nav>; pt-4 bridges the gap so the pointer can travel into it. */}
      <div
        id={`${id}-menu`}
        className={`absolute left-1/2 top-full z-50 pt-4 transition-[opacity,transform,visibility] duration-200 ease-out ${
          open ? "visible -translate-x-1/2 translate-y-0 scale-100 opacity-100" : "invisible -translate-x-1/2 -translate-y-1 scale-[0.98] opacity-0"
        }`}
        style={{ width, transformOrigin: "top center" }}
      >
        {/* Both menus share one height so switching between them doesn’t jump */}
        <div className="h-[21rem] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_28px_70px_-28px_rgba(20,35,42,0.38),0_2px_8px_rgba(20,35,42,0.05)]">
          {children}
        </div>
      </div>
    </div>
  );
};

const TestsMenu = () => (
  <div className="grid h-full grid-cols-[1fr_15rem]">
    <div className="p-3">
      <p className="px-3 pb-2 pt-1 text-[12px] font-medium text-muted">Take a test</p>
      <ul className="grid gap-0.5">
        {tests.map((t) => (
          <li key={t.key}>
            <Link
              to={t.to}
              className="group flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--tint)]"
              style={{ "--tint": `color-mix(in srgb, var(--color-${TINT[t.key]}) 7%, white)` }}
            >
              <TestMark test={t.key} className="h-10 w-10" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-ink">{t.title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-muted">{t.text}</span>
              </span>
              <span className="hidden shrink-0 text-right text-[12px] leading-5 text-muted lg:block">
                {t.meta.map((m) => (
                  <span key={m} className="block">
                    {m}
                  </span>
                ))}
              </span>
              <Arrow className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-teal opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div className="relative flex flex-col justify-between overflow-hidden border-l border-line bg-gradient-to-b from-[#EAF5F2] to-paper p-5">
      <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sage/30 blur-3xl" />
      <div className="relative">
        <p className="text-[15px] font-semibold text-ink">New here?</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
          Most people start with MBTI. It takes about eight minutes and needs no preparation.
        </p>
      </div>
      <div className="relative mt-6 grid gap-2">
        <Link to="/test" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-teal">
          Start the MBTI test <Arrow />
        </Link>
        <Link to="/about" className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-teal/40">
          Compare all four
        </Link>
      </div>
    </div>
  </div>
);

const HELP_ICON = {
  "How it works": "M4 6h12M4 10h12M4 14h7",
  FAQ: "M7.5 7.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M10 14.5h.01",
  Contact: "M3.5 5.5h13v9h-13zM4 6l6 4.5L16 6",
};

const AboutMenu = () => (
  <div className="grid h-full grid-cols-[1fr_12rem_15rem]">
    <div className="p-3">
      <p className="px-3 pb-2 pt-1 text-[12px] font-medium text-muted">Test guides</p>
      <ul className="grid gap-0.5">
        {guides.map((g) => (
          <li key={g.to}>
            <Link to={g.to} className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-paper">
              <TestMark test={g.key} className="h-9 w-9" rounded="rounded-lg" />
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold text-ink">{g.label}</span>
                <span className="block text-[12px] leading-snug text-muted">{g.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div className="border-l border-line p-3">
      <p className="px-3 pb-2 pt-1 text-[12px] font-medium text-muted">Help</p>
      <ul className="grid gap-0.5">
        {help.map((h) => (
          <li key={h.label}>
            <a href={h.to} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[14px] text-ink transition-colors hover:bg-paper">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={HELP_ICON[h.label]} />
              </svg>
              {h.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <Link to="/about" className="group relative flex flex-col justify-between overflow-hidden border-l border-line bg-gradient-to-b from-[#EAF5F2] to-paper p-5">
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-sage/30 blur-3xl" />
      <BrandMark className="relative h-10 w-10" />
      <span className="relative mt-8 block">
        <span className="block text-[15px] font-semibold text-ink">About Euphoria</span>
        <span className="mt-1 block text-[13px] leading-relaxed text-muted">What we believe, how the tests fit together and how we treat your results.</span>
        <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-teal transition-all group-hover:gap-2">
          Read the overview <Arrow />
        </span>
      </span>
    </Link>
  </div>
);

const SiteHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setOpenId(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const name = (user?.name || user?.email?.split("@")[0] || "Account").split(" ")[0];
  const initial = name.charAt(0).toUpperCase();
  const path = location.pathname;
  const solid = scrolled || mobileOpen || openId;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        solid ? "border-b border-line bg-white/85 shadow-[0_8px_24px_-20px_rgba(20,35,42,0.35)] backdrop-blur-md" : "border-b border-transparent bg-paper/0"
      }`}
    >
      <div className="mx-auto grid h-16 w-full max-w-[1600px] grid-cols-[1fr_auto] items-center gap-6 px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link to="/" className="flex w-fit items-center gap-2.5 text-ink">
          <BrandMark className="h-8 w-8" />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">Euphoria</span>
        </Link>

        <nav className="relative hidden items-center gap-1 md:flex" aria-label="Main">
          <Dropdown id="tests" label="Tests" openId={openId} setOpenId={setOpenId} width="48rem">
            <TestsMenu />
          </Dropdown>
          <Dropdown id="about" label="About" openId={openId} setOpenId={setOpenId} active={path.startsWith("/about")} width="50rem">
            <AboutMenu />
          </Dropdown>
          <a href="/#how-it-works" className={`${navLink(false)} hidden lg:block`}>
            How it works
          </a>
          <Link to="/faq" className={navLink(path === "/faq")}>
            FAQ
          </Link>
          <Link to="/contact" className={navLink(path === "/contact")}>
            Contact
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className={navLink(path === "/dashboard")}>
              Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden items-center justify-end gap-1.5 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white py-1 pl-1 pr-3.5 text-sm font-medium text-ink transition-colors hover:border-muted/40">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">{initial}</span>
                {name}
              </Link>
              <button onClick={handleLogout} className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-mist">
                Log in
              </Link>
              <Link to="/signup" className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal">
                Get started
                <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </>
          )}
        </div>

        <button
          className="justify-self-end rounded-full border border-line bg-white p-2 text-ink md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {mobileOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-4 pb-24 pt-4 md:hidden">
          <p className="px-1 text-xs font-medium text-muted">Tests</p>
          <ul className="mt-2 grid gap-1.5">
            {tests.map((t) => (
              <li key={t.key}>
                <Link to={t.to} className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
                  <TestMark test={t.key} className="h-10 w-10" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-ink">{t.title}</span>
                    <span className="block text-xs text-muted">{t.meta.join(" · ")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 px-1 text-xs font-medium text-muted">About</p>
          <ul className="mt-2 grid grid-cols-2 gap-1.5">
            <li className="col-span-2">
              <Link to="/about" className="block rounded-xl border border-line bg-white p-3 text-sm font-medium text-ink">
                About Euphoria
              </Link>
            </li>
            {guides.map((g) => (
              <li key={g.to}>
                <Link to={g.to} className="flex items-center gap-2 rounded-xl border border-line bg-white p-3 text-sm text-ink">
                  <TestMark test={g.key} className="h-7 w-7" rounded="rounded-lg" />
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
          <nav className="mt-5 grid border-t border-line pt-3 text-[15px] text-ink" aria-label="Mobile">
            {help.map((h) => (
              <a key={h.label} href={h.to} className="rounded-lg px-1 py-2.5">
                {h.label}
              </a>
            ))}
            {isAuthenticated && (
              <Link to="/dashboard" className="rounded-lg px-1 py-2.5">
                Dashboard
              </Link>
            )}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="col-span-2 rounded-full border border-line bg-white py-2.5 text-sm font-medium text-ink">
                Log out
              </button>
            ) : (
              <>
                <Link to="/login" className="rounded-full border border-line bg-white py-2.5 text-center text-sm font-medium text-ink">
                  Log in
                </Link>
                <Link to="/signup" className="rounded-full bg-ink py-2.5 text-center text-sm font-medium text-white">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
