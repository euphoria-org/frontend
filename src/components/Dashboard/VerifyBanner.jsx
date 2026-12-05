import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";

// Shown on the dashboard until the person confirms their email address.
const VerifyBanner = () => {
  const { user } = useAuth();
  const [state, setState] = useState({ busy: false, msg: "", tone: "" });
  if (!user || user.isEmailVerified !== false) return null;

  const resend = async () => {
    setState({ busy: true, msg: "", tone: "" });
    const res = await authService.resendVerification();
    setState({ busy: false, msg: res?.message || (res?.success ? "We sent a new link." : "Couldn't send a new link."), tone: res?.success ? "ok" : "err" });
  };

  return (
    <div className="border-b border-marigold/30 bg-marigold/10">
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm text-ink sm:px-6 lg:px-10">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-marigold/25 text-[#8a5a12]" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
            <path d="m2.5 4.5 5.5 4 5.5-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="flex-1">
          Verify your email address. We sent a link to <span className="font-medium">{user.email}</span>.
        </span>
        {state.msg ? (
          <span role="status" className={state.tone === "ok" ? "text-teal" : "text-rose"}>{state.msg}</span>
        ) : (
          <button onClick={resend} disabled={state.busy} className="rounded-lg border border-marigold/40 bg-white px-3 py-1.5 font-medium hover:bg-paper disabled:opacity-60">
            {state.busy ? "Sending…" : "Send a new link"}
          </button>
        )}
      </div>
    </div>
  );
};

export default VerifyBanner;
