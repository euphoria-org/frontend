import React from "react";
import { Link } from "react-router-dom";
import BrandMark from "./BrandMark";

const columns = [
  {
    title: "Tests",
    links: [
      { label: "MBTI personality", to: "/test" },
      { label: "PERMA wellbeing", to: "/perma-test" },
      { label: "IQ reasoning", to: "/iq-test" },
      { label: "EQ emotional intelligence", to: "/eq-test" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "About MBTI", to: "/about/mbti" },
      { label: "About PERMA", to: "/about/perma" },
      { label: "About IQ", to: "/about/iq" },
      { label: "About EQ", to: "/about/eq" },
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Log in", to: "/login" },
      { label: "Sign up", to: "/signup" },
    ],
  },
];

const SiteFooter = () => (
  <footer className="border-t border-line bg-paper">
    <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
      <div className="max-w-xs">
        <Link to="/" className="flex items-center gap-2.5 font-semibold text-ink">
          <BrandMark />
          <span>Euphoria</span>
        </Link>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Research-based tests for personality, wellbeing and reasoning, with
          results you can keep and come back to.
        </p>
      </div>
      {columns.map((col) => (
        <div key={col.title}>
          <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            {col.links.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-line">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-muted sm:px-6">
        <span>© {new Date().getFullYear()} Euphoria</span>
        <span>These tests are for self-reflection and are not a clinical diagnosis.</span>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
