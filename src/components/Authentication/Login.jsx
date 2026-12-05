import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { API_ENDPOINTS } from "../../config/apiEndpoints";
import { Alert, AuthLayout, Divider, Field, GoogleButton, PrimaryButton } from "./AuthUI";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { login, isLoading, error, clearError, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const oauthError = {
    google_auth_failed: "Google sign-in didn't complete. Try again, or sign in with your email.",
    oauth_not_configured: "Google sign-in isn't available right now. Sign in with your email instead.",
  }[new URLSearchParams(location.search).get("error")];

  const hasPendingMbti =
    !!localStorage.getItem("mbti_test_answers") &&
    !!localStorage.getItem("mbti_test_completed") &&
    !!localStorage.getItem("mbti_session_id");

  // Once signed in, return to a pending MBTI result or wherever the person came from.
  useEffect(() => {
    if (!isAuthenticated) return;
    if (hasPendingMbti) navigate("/result", { replace: true });
    else navigate(location.state?.from?.pathname || "/", { replace: true });
  }, [isAuthenticated, hasPendingMbti, navigate, location.state]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
    if (error) clearError();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const fe = {};
    if (!form.email.trim()) fe.email = "Enter your email address.";
    if (!form.password) fe.password = "Enter your password.";
    setFieldErrors(fe);
    if (Object.keys(fe).length) return;
    await login({ email: form.email.trim(), password: form.password });
  };

  const onGoogle = () => {
    setIsGoogleLoading(true);
    window.location.href = API_ENDPOINTS.AUTH.GOOGLE_AUTH;
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to see your results and pick up where you left off."
      topLink={
        <Link to="/signup" className="text-sm text-muted hover:text-ink">
          New here? <span className="font-medium text-ink">Create an account</span>
        </Link>
      }
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-teal hover:underline">Create one for free</Link>
        </>
      }
    >
      <div className="grid gap-3">
        {hasPendingMbti && (
          <Alert tone="info">Your MBTI result is ready. Sign in to save it and open your full report.</Alert>
        )}
        {oauthError && <Alert tone="error">{oauthError}</Alert>}
        {location.state?.message && !hasPendingMbti && <Alert tone="success">{location.state.message}</Alert>}
      </div>

      <div className={hasPendingMbti || location.state?.message || oauthError ? "mt-6" : ""}>
        <GoogleButton loading={isGoogleLoading} onClick={onGoogle} />
      </div>
      <Divider>or sign in with email</Divider>

      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {error && <Alert tone="error">{error}</Alert>}
        <Field
          id="login-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={onChange}
          error={fieldErrors.email}
        />
        <Field
          id="login-password"
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Your password"
          value={form.password}
          onChange={onChange}
          error={fieldErrors.password}
          right={
            <Link to="/forgot-password" className="text-xs font-medium text-teal hover:underline">
              Forgot password?
            </Link>
          }
        />
        <PrimaryButton loading={isLoading}>{isLoading ? "Signing in…" : "Sign in"}</PrimaryButton>
      </form>
    </AuthLayout>
  );
};

export default Login;
