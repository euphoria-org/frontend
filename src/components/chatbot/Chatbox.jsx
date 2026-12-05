import React, { useEffect, useRef, useState } from "react";
import { useChatbot } from "../../context/ChatbotContext";
import { formatChatText } from "../../utils/markdownParser";
import AuraAvatar from "./AuraAvatar";

const suggestions = [
  "What does my MBTI type say about me?",
  "How is the PERMA score worked out?",
  "How can I improve my wellbeing?",
];

const formatTime = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const ChatMessage = ({ message }) =>
  message.isBot ? (
    <div className="flex items-start gap-2.5">
      <AuraAvatar className="mt-0.5 h-7 w-7" />
      <div className="min-w-0 max-w-[85%]">
        <div
          className="chatbot-message rounded-2xl rounded-tl-md border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
          dangerouslySetInnerHTML={{ __html: formatChatText(message.text) }}
        />
        <span className="mt-1 block pl-1 text-[11px] text-muted">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-end">
      <div
        className="chatbot-message max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-3.5 py-2.5 text-sm text-white"
        dangerouslySetInnerHTML={{ __html: formatChatText(message.text) }}
      />
      <span className="mt-1 pr-1 text-[11px] text-muted">{formatTime(message.timestamp)}</span>
    </div>
  );

const TypingIndicator = () => (
  <div className="flex items-start gap-2.5" aria-live="polite">
    <AuraAvatar className="mt-0.5 h-7 w-7" />
    <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-line bg-paper px-4 py-3">
      <span className="sr-only">Aura is typing</span>
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal/70" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  </div>
);

const IconButton = ({ label, onClick, children }) => (
  <button
    onClick={onClick}
    aria-label={label}
    title={label}
    className="rounded-lg p-2 text-muted transition-colors hover:bg-mist hover:text-ink"
  >
    {children}
  </button>
);

const Chatbox = () => {
  const { isOpen, messages, isTyping, error, sendMessage, clearChat, toggleChat } = useChatbot();
  const [inputText, setInputText] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e) => e.key === "Escape" && toggleChat();
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, toggleChat]);

  // Grow the textarea with its content, up to ~5 lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [inputText]);

  const send = (text) => {
    const t = text.trim();
    if (!t || isTyping) return;
    sendMessage(t);
    setInputText("");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(inputText);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(inputText);
    }
  };

  if (!isOpen) return null;

  const onlyGreeting = messages.length === 1 && !isTyping;
  const canSend = inputText.trim() && !isTyping;

  return (
    <div
      role="dialog"
      aria-label="Chat with Aura"
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(85dvh,40rem)] flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-[0_30px_80px_-24px_rgba(20,35,42,0.45)] animate-rise sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[24rem] lg:w-[26rem]"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <AuraAvatar className="h-9 w-9" />
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold leading-tight tracking-tight">Aura</h2>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
            Your guide to your results
          </p>
        </div>
        <IconButton label="Start a new chat" onClick={clearChat}>
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M3.5 10a6.5 6.5 0 1 0 2-4.7M3.5 3v3.5H7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
        <IconButton label="Close chat" onClick={toggleChat}>
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 5l10 10M15 5 5 15" strokeLinecap="round" />
          </svg>
        </IconButton>
      </div>

      {/* Messages */}
      <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
        {onlyGreeting && (
          <div className="grid gap-2 pl-[2.4rem]">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-left text-sm text-ink transition-colors hover:border-teal/50 hover:bg-mist"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {isTyping && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      {error && (
        <div className="border-t border-rose/30 bg-rose/10 px-4 py-2 text-xs text-ink">
          Aura is having trouble connecting. Replies may be slow, so try again in a moment.
        </div>
      )}

      {/* Composer */}
      <form onSubmit={onSubmit} className="border-t border-line p-3">
        <div className="flex items-end gap-2 rounded-xl border border-line bg-paper p-1.5 pl-3 transition-colors focus-within:border-teal/60 focus-within:bg-white">
          <label htmlFor="aura-input" className="sr-only">Message Aura</label>
          <textarea
            id="aura-input"
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask about your results…"
            rows={1}
            maxLength={500}
            className="max-h-[120px] flex-1 resize-none bg-transparent py-1.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="submit"
            disabled={!canSend}
            aria-label="Send message"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
              canSend ? "bg-teal text-white hover:bg-ink" : "bg-mist text-muted"
            }`}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M10 16V4M5 9l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted">
          Aura can make mistakes and isn't a substitute for professional help.
        </p>
      </form>
    </div>
  );
};

export default Chatbox;
