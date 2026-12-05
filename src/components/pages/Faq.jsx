import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../landing/PageShell";

const groups = [
  {
    title: "The tests",
    items: [
      {
        q: "Are the tests free?",
        a: "Yes. Every test on Euphoria is free to take, and you see your full result at the end.",
      },
      {
        q: "How long does each test take?",
        a: "MBTI and PERMA have no time limit, so go at your own pace. The IQ test has a 60-minute limit. You can take the tests in any order.",
      },
      {
        q: "Which test should I take first?",
        a: "If you're curious about who you are, start with MBTI. If you want to know how you're doing right now, take PERMA. If you'd like a challenge, try the IQ test.",
      },
      {
        q: "Is this a medical or clinical diagnosis?",
        a: "No. These tests are for self-reflection and learning. If you're struggling with your mental health, please speak to a qualified professional.",
      },
    ],
  },
  {
    title: "Results and your account",
    items: [
      {
        q: "Do I need an account?",
        a: "You can start a test without one. Create a free account to save your results to your dashboard and come back to them later.",
      },
      {
        q: "Can I retake a test?",
        a: "Yes, as often as you like. Your dashboard keeps each result so you can see how your scores change over time.",
      },
      {
        q: "Who can see my results?",
        a: "Your results are tied to your account and shown only to you when you're signed in.",
      },
      {
        q: "How do I delete my account or data?",
        a: "Send us a message from the contact page and we'll take care of it.",
      },
    ],
  },
  {
    title: "Aura, the guide",
    items: [
      {
        q: "What is Aura?",
        a: "Aura is an AI guide that answers questions about the tests and about your results, such as what your type means at work or how to strengthen a PERMA pillar.",
      },
      {
        q: "Can I rely on what Aura says?",
        a: "Treat Aura as a starting point for reflection. It can make mistakes and is not a substitute for professional advice.",
      },
    ],
  },
];

const Item = ({ q, a, id }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <h3>
        <button
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-ink"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          {q}
          <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 text-muted transition-transform ${open ? "rotate-45" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M10 4v12M4 10h12" strokeLinecap="round" />
          </svg>
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-5 pr-10 text-[15px] leading-relaxed text-muted">
        {a}
      </div>
    </div>
  );
};

const Faq = () => (
  <PageShell>
    <section className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.6fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">Questions, answered</h1>
        <p className="mt-4 max-w-sm text-muted">
          What the tests measure, how your results are kept and how Aura can help.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-white p-5">
          <p className="text-sm font-medium text-ink">Still have a question?</p>
          <p className="mt-1 text-sm text-muted">We read every message and usually reply within two working days.</p>
          <Link to="/contact" className="mt-4 inline-flex rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-teal">
            Contact us
          </Link>
        </div>
      </div>
      <div className="grid gap-12">
        {groups.map((g, gi) => (
          <div key={g.title}>
            <h2 className="border-b border-line pb-3 text-sm font-semibold text-teal">{g.title}</h2>
            {g.items.map((it, i) => (
              <Item key={it.q} id={`faq-${gi}-${i}`} {...it} />
            ))}
          </div>
        ))}
      </div>
    </section>
  </PageShell>
);

export default Faq;
