import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";
import { Alert, AuthLayout, SecondaryButton, Spinner, StatusIcon } from "./AuthUI";

// Opened from the link in the verification email: /verify-email?token=...
const VerifyEmail = () => {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const { isAuthenticated, user, updateUser } = useAuth();
  const [state, setState] = useState({ status: token ? "verifying" : "invalid", message: "" });
  const [resend, setResend] = useState({ busy: false, ok: "", error: "" });
  const ran = useRef(false);

  useEffect(() => {
    if (!token || ran.current) return;
    ran.current = true; // the link works once; don't send it twice in strict mode
    (async () => {
      const res = await authService.verifyEmail(token);
      if (res?.success) {
        setState({ status: "verified", message: "", email: res.data?.email || "" });
      } else {
        const expired = /expired/i.test(res?.message || "");
        setState({ status: expired ? "expired" : "invalid", message: res?.message || "" });
      }
    })();
  }, [token]);

  // Once verified, mark the signed-in user as verified (sign-in may finish loading after the check).
  useEffect(() => {
    if (state.status !== "verified" || !user || user.isEmailVerified) return;
    if (!state.email || state.email === user.email) updateUser({ ...user, isEmailVerified: true });
  }, [state, user, updateUser]);

  const onResend = async () => {
    setResend({ busy: true, ok: "", error: "" });
    const res = await authService.resendVerification();
    setResend(res?.success ? { busy: false, ok: res.message || "We sent a new link.", error: "" } : { busy: false, ok: "", error: res?.message || "Couldn't send a new link." });
  };

  if (state.status === "verifying") {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center text-center" role="status">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
            <Spinner />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink">Verifying your email…</h1>
          <p className="mt-2 text-[15px] text-muted">This only takes a moment.</p>
        </div>
      </AuthLayout>
    );
  }

  if (state.status === "verified") {
    return (
      <AuthLayout>
        <StatusIcon tone="success" />
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">Email verified</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Thanks for confirming your address. Your account is all set.
        </p>
        <div className="mt-8 grid gap-3">
          <Link
            to={isAuthenticated ? "/dashboard" : "/login"}
            className="flex w-full items-center justify-center rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal"
          >
            {isAuthenticated ? "Go to your dashboard" : "Sign in"}
          </Link>
          <Link to="/" className="text-center text-sm text-muted hover:text-ink">Back to home</Link>
        </div>
      </AuthLayout>
    );
  }

  const expired = state.status === "expired";
  return (
    <AuthLayout>
      <StatusIcon tone="error" />
      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">
        {expired ? "This link has expired" : "This link doesn't work"}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        {expired
          ? "Verification links work for 24 hours. Ask for a new one and use the latest email."
          : "It may have been used already, or copied incompletely. If your email is already verified, you're all set."}
      </p>
      <div className="mt-8 grid gap-3">
        {resend.ok && <Alert tone="success">{resend.ok}</Alert>}
        {resend.error && <Alert tone="error">{resend.error}</Alert>}
        {isAuthenticated && !user?.isEmailVerified ? (
          <SecondaryButton type="button" onClick={onResend} disabled={resend.busy}>
            {resend.busy ? "Sending…" : `Send a new link${user?.email ? ` to ${user.email}` : ""}`}
          </SecondaryButton>
        ) : !isAuthenticated ? (
          <Link
            to="/login"
            state={{ from: { pathname: "/dashboard" } }}
            className="flex w-full items-center justify-center rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal"
          >
            Sign in to get a new link
          </Link>
        ) : null}
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="text-center text-sm text-muted hover:text-ink">
          {isAuthenticated ? "Go to your dashboard" : "Back to home"}
        </Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
