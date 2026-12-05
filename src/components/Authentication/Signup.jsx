import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { API_ENDPOINTS } from "../../config/apiEndpoints";
import {
  Alert,
  AuthLayout,
  Divider,
  Field,
  GoogleButton,
  PasswordChecklist,
  PrimaryButton,
  StatusIcon,
} from "./AuthUI";
import { isPasswordStrong } from "./passwordRules";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [created, setCreated] = useState(false);
  const justSignedUp = useRef(false);

  const { signup, isLoading, error, clearError, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const hasPendingMbti =
    !!localStorage.getItem("mbti_test_answers") &&
    !!localStorage.getItem("mbti_test_completed") &&
    !!localStorage.getItem("mbti_session_id");

  const nextPath = hasPendingMbti ? "/test" : location.state?.from?.pathname || "/";

  // Someone who is already signed in shouldn't see this page.
  useEffect(() => {
    if (isAuthenticated && !justSignedUp.current) navigate(nextPath, { replace: true });
  }, [isAuthenticated, navigate, nextPath]);

  // After creating an account, show the welcome screen briefly, then continue.
  useEffect(() => {
    if (!created) return;
    const t = setTimeout(() => navigate(nextPath, { replace: true }), 4000);
    return () => clearTimeout(t);
  }, [created, navigate, nextPath]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
    if (error) clearError();
  };

  const validate = () => {
    const fe = {};
    if (form.name.trim().length < 2) fe.name = "Enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) fe.email = "Enter a valid email address.";
    if (!isPasswordStrong(form.password)) fe.password = "Your password doesn't meet the requirements yet.";
    if (!form.confirmPassword) fe.confirmPassword = "Type your password again.";
    else if (form.password !== form.confirmPassword) fe.confirmPassword = "The passwords don't match.";
    setFieldErrors(fe);
    return Object.keys(fe).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    justSignedUp.current = true;
    const res = await signup({ ...form, name: form.name.trim(), email: form.email.trim() });
    if (res.success) setCreated(true);
    else justSignedUp.current = false;
  };

  const onGoogle = () => {
    setIsGoogleLoading(true);
    window.location.href = API_ENDPOINTS.AUTH.GOOGLE_AUTH;
  };

  if (created) {
    const first = (user?.name || form.name).split(" ")[0];
    return (
      <AuthLayout>
        <StatusIcon tone="success" />
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">Welcome, {first}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Your account is ready. We've sent a link to{" "}
          <span className="font-medium text-ink">{form.email}</span> so you can verify your email address.
        </p>
        <div className="mt-8 grid gap-3">
          <PrimaryButton type="button" onClick={() => navigate(nextPath, { replace: true })}>
            {hasPendingMbti ? "See my MBTI result" : "Continue"}
          </PrimaryButton>
          <p className="text-center text-xs text-muted">Taking you there in a few seconds.</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Free, and it keeps every result in one place so you can see how you change."
      topLink={
        <Link to="/login" className="text-sm text-muted hover:text-ink">
          Have an account? <span className="font-medium text-ink">Sign in</span>
        </Link>
      }
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-teal hover:underline">Sign in</Link>
        </>
      }
    >
      {hasPendingMbti && (
        <div className="mb-6">
          <Alert tone="info">Create an account to save the MBTI result you just finished.</Alert>
        </div>
      )}

      <GoogleButton loading={isGoogleLoading} onClick={onGoogle} label="Sign up with Google" />
      <Divider>or sign up with email</Divider>

      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {error && <Alert tone="error">{error}</Alert>}
        <Field id="su-name" name="name" label="Name" autoComplete="name" placeholder="Priya Sharma"
          value={form.name} onChange={onChange} error={fieldErrors.name} />
        <Field id="su-email" name="email" type="email" label="Email" autoComplete="email" placeholder="you@example.com"
          value={form.email} onChange={onChange} error={fieldErrors.email} />
        <div>
          <Field id="su-password" name="password" type="password" label="Password" autoComplete="new-password"
            placeholder="Create a password" value={form.password} onChange={onChange} error={fieldErrors.password} />
          <PasswordChecklist password={form.password} />
        </div>
        <Field id="su-confirm" name="confirmPassword" type="password" label="Confirm password" autoComplete="new-password"
          placeholder="Type it again" value={form.confirmPassword} onChange={onChange} error={fieldErrors.confirmPassword} />
        <PrimaryButton loading={isLoading}>{isLoading ? "Creating your account…" : "Create account"}</PrimaryButton>
        <p className="text-center text-xs leading-relaxed text-muted">
          Euphoria's tests are for self-reflection and aren't a clinical diagnosis.
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;
