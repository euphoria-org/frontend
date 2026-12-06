import React, { useEffect, useState } from "react";
import { useChatbot } from "../../context/ChatbotContext";
import AuraAvatar from "./AuraAvatar";

const NUDGE_KEY = "aura_nudge_seen";

const ChatbotToggle = () => {
  const { isOpen, toggleChat } = useChatbot();
  const [nudge, setNudge] = useState(false);

  // A small, one-time hello per browser session. It never comes back once dismissed or opened.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(NUDGE_KEY) === "1";
    } catch {
      seen = true;
    }
    if (seen) return;
    const show = setTimeout(() => setNudge(true), 7000);
    const hide = setTimeout(() => setNudge(false), 16000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const dismissNudge = () => {
    setNudge(false);
    try {
      sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  };

  if (isOpen) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
      {nudge && (
        <div className="aura-pop relative max-w-[15rem] rounded-2xl rounded-br-md border border-line bg-white py-2.5 pl-3.5 pr-8 text-[13px] leading-snug text-ink shadow-[0_14px_34px_-16px_rgba(20,35,42,0.45)]">
          Questions about a test or your results? I can help.
          <button onClick={dismissNudge} aria-label="Dismiss" className="absolute right-1.5 top-1.5 rounded-md p-1 text-muted hover:bg-mist hover:text-ink">
            <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
      )}
      <button
        onClick={() => {
          dismissNudge();
          toggleChat();
        }}
        aria-label="Ask Aura, the Euphoria guide"
        className="group flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-4 text-sm font-medium text-ink shadow-[0_12px_32px_-12px_rgba(20,35,42,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(20,35,42,0.5)] active:translate-y-0"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#E3F3EF] to-white">
          <AuraAvatar className="h-9 w-9" float />
        </span>
        <span>Ask Aura</span>
      </button>
    </div>
  );
};

export default ChatbotToggle;
