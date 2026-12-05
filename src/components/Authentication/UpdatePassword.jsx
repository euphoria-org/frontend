import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Alert, AuthLayout, Field, PasswordChecklist, PrimaryButton, StatusIcon } from "./AuthUI";
import { isPasswordStrong } from "./passwordRules";

// Used for both /reset-password and /update-password links from the reset email.
const UpdatePassword = () => {
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const { resetPassword, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
    if (error) clearError();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const fe = {};
    if (!isPasswordStrong(form.password)) fe.password = "Your new password doesn't meet the requirements yet.";
    if (form.password !== form.confirmPassword) fe.confirmPassword = "The passwords don't match.";
    setFieldErrors(fe);
    if (Object.keys(fe).length) return;

    const res = await resetPassword(token, form.password);
    if (res.success) {
      navigate("/login", { state: { message: "Your password has been changed. Sign in with your new password." } });
    }
  };

  if (!token) {
    return (
      <AuthLayout>
        <StatusIcon tone="error" />
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">This link doesn't work</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Reset links can only be used once and expire after a while. Request a new one and use the latest email.
        </p>
        <div className="mt-8 grid gap-3">
          <Link
            to="/forgot-password"
            className="flex w-full items-center justify-center rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white hover:bg-teal"
          >
            Request a new link
          </Link>
          <Link to="/login" className="text-center text-sm text-muted hover:text-ink">Back to sign in</Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Pick something you don't use on other sites."
      footer={<Link to="/login" className="font-medium text-teal hover:underline">Back to sign in</Link>}
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {error && (
          <Alert tone="error">
            {error}{" "}
            <Link to="/forgot-password" className="font-medium text-teal underline">Request a new link</Link>
          </Alert>
        )}
        <div>
          <Field id="up-password" name="password" type="password" label="New password" autoComplete="new-password"
            placeholder="Create a password" value={form.password} onChange={onChange} error={fieldErrors.password} />
          <PasswordChecklist password={form.password} />
        </div>
        <Field id="up-confirm" name="confirmPassword" type="password" label="Confirm new password" autoComplete="new-password"
          placeholder="Type it again" value={form.confirmPassword} onChange={onChange} error={fieldErrors.confirmPassword} />
        <PrimaryButton loading={isLoading}>{isLoading ? "Saving…" : "Save new password"}</PrimaryButton>
      </form>
    </AuthLayout>
  );
};

export default UpdatePassword;
