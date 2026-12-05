import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";
import { Alert, Field, PasswordChecklist } from "../Authentication/AuthUI";
import { isPasswordStrong } from "../Authentication/passwordRules";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SaveButton = ({ busy, children }) => (
  <button
    type="submit"
    disabled={busy}
    className="rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal disabled:opacity-60"
  >
    {busy ? "Saving…" : children}
  </button>
);

const ProfileForm = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, ok: "", error: "" });

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
    setStatus((s) => ({ ...s, ok: "", error: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) er.email = "Enter a valid email address.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus({ busy: true, ok: "", error: "" });
    const res = await authService.updateProfile({ name: form.name.trim(), email: form.email.trim() });
    if (res?.success) {
      if (res.data) updateUser(res.data);
      setStatus({ busy: false, ok: "Profile saved.", error: "" });
    } else {
      setStatus({ busy: false, ok: "", error: res?.message || "Couldn't save your profile. Try again." });
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col rounded-2xl border border-line bg-white p-6">
      <h3 className="text-lg font-semibold tracking-tight text-ink">Profile</h3>
      <p className="mt-1 text-sm text-muted">The name Aura and your results use.</p>
      <div className="mt-6 grid flex-1 content-start gap-4">
        <Field id="pf-name" label="Name" value={form.name} onChange={set("name")} autoComplete="name" error={errors.name} />
        <Field id="pf-email" type="email" label="Email" value={form.email} onChange={set("email")} autoComplete="email" error={errors.email} />
        {status.ok && <Alert tone="success">{status.ok}</Alert>}
        {status.error && <Alert tone="error">{status.error}</Alert>}
      </div>
      <div className="mt-6">
        <SaveButton busy={status.busy}>Save profile</SaveButton>
      </div>
    </form>
  );
};

const PasswordForm = () => {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, ok: "", error: "" });

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
    setStatus((s) => ({ ...s, ok: "", error: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.currentPassword) er.currentPassword = "Enter your current password.";
    if (!isPasswordStrong(form.newPassword)) er.newPassword = "Your new password doesn't meet the requirements yet.";
    if (form.newPassword !== form.confirmPassword) er.confirmPassword = "The passwords don't match.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus({ busy: true, ok: "", error: "" });
    const res = await authService.changePassword(form);
    if (res?.success) {
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setStatus({ busy: false, ok: "Password changed.", error: "" });
    } else {
      setStatus({ busy: false, ok: "", error: res?.message || "Couldn't change your password. Try again." });
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col rounded-2xl border border-line bg-white p-6">
      <h3 className="text-lg font-semibold tracking-tight text-ink">Password</h3>
      <p className="mt-1 text-sm text-muted">If you signed up with Google, use "Forgot password" on the sign-in page to set one.</p>
      <div className="mt-6 grid flex-1 content-start gap-4">
        <Field id="pw-current" type="password" label="Current password" value={form.currentPassword} onChange={set("currentPassword")} autoComplete="current-password" error={errors.currentPassword} />
        <div>
          <Field id="pw-new" type="password" label="New password" value={form.newPassword} onChange={set("newPassword")} autoComplete="new-password" error={errors.newPassword} />
          <PasswordChecklist password={form.newPassword} />
        </div>
        <Field id="pw-confirm" type="password" label="Confirm new password" value={form.confirmPassword} onChange={set("confirmPassword")} autoComplete="new-password" error={errors.confirmPassword} />
        {status.ok && <Alert tone="success">{status.ok}</Alert>}
        {status.error && <Alert tone="error">{status.error}</Alert>}
      </div>
      <div className="mt-6">
        <SaveButton busy={status.busy}>Change password</SaveButton>
      </div>
    </form>
  );
};

const AccountSettings = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    <ProfileForm />
    <PasswordForm />
  </div>
);

export default AccountSettings;
