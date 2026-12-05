import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../landing/PageShell";
import apiConnector from "../../config/apiConnector";
import { API_ENDPOINTS } from "../../config/apiEndpoints";

const topics = ["A question about my results", "Account or sign-in help", "Delete my account or data", "Feedback or an idea", "Something else"];

const inputCls =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/10";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter an email address we can reply to.";
    if (form.message.trim().length < 10) er.message = "Write a few more words so we can help.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const res = await apiConnector("POST", API_ENDPOINTS.CONTACT.SEND, form);
    setStatus(res.success ? "sent" : "failed");
  };

  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">Get in touch</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Questions about a result, trouble with your account, or an idea for a new test. Send us a
            message and we'll reply by email.
          </p>
          <ul className="mt-10 grid gap-4">
            {[
              ["Reply time", "Usually within two working days."],
              ["Quick answers", <>Many questions are covered in the <Link to="/faq" className="font-medium text-teal hover:underline">FAQ</Link>.</>],
              ["Need support now?", "Euphoria isn't a crisis service. If you're in distress, contact a local helpline or emergency services."],
            ].map(([k, v]) => (
              <li key={k} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-sm font-medium text-ink">{k}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_24px_60px_-32px_rgba(20,35,42,0.35)] sm:p-8">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/25 text-teal">
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Message sent</h2>
              <p className="mt-2 text-muted">Thanks, {form.name.split(" ")[0]}. We'll reply to {form.email}.</p>
              <Link to="/" className="mt-6 text-sm font-medium text-teal hover:underline">Back to home</Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-ink">Name</label>
                  <input id="c-name" className={inputCls} value={form.name} onChange={set("name")} placeholder="Priya Sharma" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1.5 text-xs text-rose">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-ink">Email</label>
                  <input id="c-email" type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="priya@example.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1.5 text-xs text-rose">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="c-topic" className="mb-1.5 block text-sm font-medium text-ink">Topic</label>
                <select id="c-topic" className={inputCls} value={form.topic} onChange={set("topic")}>
                  {topics.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-ink">Message</label>
                <textarea id="c-message" rows={6} className={`${inputCls} resize-y`} value={form.message} onChange={set("message")} placeholder="Tell us what's going on" aria-invalid={!!errors.message} />
                {errors.message && <p className="mt-1.5 text-xs text-rose">{errors.message}</p>}
              </div>
              {status === "failed" && (
                <p className="rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-ink">
                  Your message didn't send. Check your connection and try again.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-teal disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
};

export default Contact;
