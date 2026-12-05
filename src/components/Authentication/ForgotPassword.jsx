import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Alert, AuthLayout, Field, PrimaryButton, SecondaryButton, StatusIcon } from "./AuthUI";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BackToSignIn = () => (
  <Link to="/login" className="inline-flex items-center gap-1.5 font-medium text-teal hover:underline">
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M13 8H3M7 4 3 8l4 4" />
    </svg>
    Back to sign in
  </Link>
);

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [sent, setSent] = useState(false);
  const [resent, setResent] = useState(false);
  const { forgotPassword, isLoading, error, clearError } = useAuth();

  const send = async () => {
    clearError();
    const res = await forgotPassword(email.trim());
    return res.success;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setFieldError("Enter the email address you signed up with.");
      return;
    }
    if (await send()) setSent(true);
  };

  const onResend = async () => {
    setResent(false);
    if (await send()) setResent(true);
  };

  if (sent) {
    return (
      <AuthLayout footer={<BackToSignIn />}>
        <StatusIcon tone="mail" />
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">Check your email</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          If an account exists for <span className="font-medium text-ink">{email.trim()}</span>, you'll get a link
          to reset your password. It can take a minute to arrive, so check your spam folder too.
        </p>
        <div className="mt-8 grid gap-3">
          {resent && <Alert tone="success">We sent another link.</Alert>}
          {error && <Alert tone="error">{error}</Alert>}
          <SecondaryButton type="button" onClick={onResend} disabled={isLoading}>
            {isLoading ? "Sending…" : "Send the link again"}
          </SecondaryButton>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setResent(false);
              setEmail("");
            }}
            className="text-sm text-muted hover:text-ink"
          >
            Use a different email
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email you use for Euphoria and we'll send you a link to choose a new password."
      footer={<BackToSignIn />}
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {error && <Alert tone="error">{error}</Alert>}
        <Field
          id="fp-email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setFieldError("");
            if (error) clearError();
          }}
          error={fieldError}
        />
        <PrimaryButton loading={isLoading}>{isLoading ? "Sending link…" : "Send reset link"}</PrimaryButton>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
