import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChatbot } from "../../context/ChatbotContext";
import { formatChatText } from "../../utils/markdownParser";
import AuraAvatar from "./AuraAvatar";

const formatTime = (d) => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const Icon = ({ d, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const IconButton = ({ label, onClick, children }) => (
  <button onClick={onClick} aria-label={label} title={label} className="rounded-lg p-2 text-muted transition-colors hover:bg-white/70 hover:text-ink">
    {children}
  </button>
);

const BotMessage = ({ message, showAvatar, onRetry }) => (
  <div className="aura-pop flex items-end gap-2.5">
    <span className="w-8 shrink-0">{showAvatar && <AuraAvatar className="h-8 w-8" mood={message.streaming ? "thinking" : "idle"} />}</span>
    <div className="min-w-0 max-w-[86%]">
      <div
        className={`chatbot-message rounded-2xl rounded-bl-md px-4 py-2.5 text-[14px] leading-relaxed ${
          message.failed ? "border border-rose/30 bg-rose/5 text-ink" : "bg-mist/70 text-ink"
        } ${message.streaming ? "aura-caret" : ""}`}
        dangerouslySetInnerHTML={{ __html: formatChatText(message.text) }}
      />
      <div className="mt-1 flex items-center gap-2 pl-1 text-[11px] text-muted">
        {!message.streaming && <span>{formatTime(message.timestamp)}</span>}
        {message.stopped && <span>· stopped</span>}
        {message.failed && message.retryText && (
          <button onClick={() => onRetry(message.id)} className="font-medium text-teal hover:underline">
            Try again
          </button>
        )}
      </div>
    </div>
  </div>
);

const UserMessage = ({ message }) => (
  <div className="aura-pop flex flex-col items-end">
    <div
      className="chatbot-message max-w-[86%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14px] leading-relaxed text-white"
      dangerouslySetInnerHTML={{ __html: formatChatText(message.text) }}
    />
    <span className="mt-1 pr-1 text-[11px] text-muted">{formatTime(message.timestamp)}</span>
  </div>
);

const Typing = () => (
  <div className="aura-pop flex items-end gap-2.5" aria-live="polite">
    <AuraAvatar className="h-8 w-8" mood="thinking" />
    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-mist/70 px-4 py-3.5">
      <span className="sr-only">Aura is thinking</span>
      {[0, 160, 320].map((d) => (
        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal/70" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  </div>
);

const Welcome = ({ firstName, suggestions, onPick }) => (
  <div className="flex flex-col items-center px-2 pb-2 pt-4 text-center">
    <AuraAvatar className="h-20 w-20" mood="happy" float />
    <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">Hi{firstName ? ` ${firstName}` : ""}, I'm Aura</h3>
    <p className="mt-1.5 max-w-[17rem] text-[13px] leading-relaxed text-muted">
      {firstName
        ? "I can see your results, so ask me what they mean or what to try next."
        : "Ask me about the tests, or take one and come back to talk it through."}
    </p>
    {suggestions.length > 0 && (
      <div className="mt-5 grid w-full gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="group flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2.5 text-left text-[13px] text-ink transition-all hover:-translate-y-px hover:border-teal/40 hover:shadow-[0_8px_20px_-14px_rgba(20,35,42,0.4)]"
          >
            <span className="flex-1">{s}</span>
            <Icon className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-teal" d={<path d="M4 10h12M11 5l5 5-5 5" />} />
          </button>
        ))}
      </div>
    )}
  </div>
);

const Chatbox = () => {
  const { isOpen, messages, isTyping, isStreaming, error, suggestions, firstName, sendMessage, stop, retry, clearChat, toggleChat } = useChatbot();
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const busy = isTyping || isStreaming;
  const navigate = useNavigate();

  // Page links in Aura's replies open inside the app instead of reloading the page.
  const onMessagesClick = (e) => {
    const a = e.target.closest("a.aura-link");
    if (!a) return;
    e.preventDefault();
    navigate(a.getAttribute("href"));
  };

  // Follow new text as it streams in, unless the person has scrolled up to read.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isOpen) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    if (nearBottom) el.scrollTo({ top: el.scrollHeight, behavior: isStreaming ? "auto" : "smooth" });
  }, [messages, isTyping, isStreaming, isOpen]);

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

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [inputText]);

  if (!isOpen) return null;

  const send = (text) => {
    if (!text.trim() || busy) return;
    sendMessage(text);
    setInputText("");
  };
  const onlyGreeting = messages.length === 1 && messages[0].id === "greeting" && !busy;
  const canSend = inputText.trim() && !busy;

  return (
    <div
      role="dialog"
      aria-label="Chat with Aura"
      className="animate-rise fixed inset-x-3 bottom-3 z-50 flex h-[min(86dvh,42rem)] flex-col overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-[0_32px_80px_-28px_rgba(20,35,42,0.5)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[25rem]"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Header */}
      <div className="relative flex items-center gap-3 overflow-hidden border-b border-line bg-gradient-to-br from-[#E3F3EF] via-paper to-white px-4 py-3">
        <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-sage/25 blur-2xl" />
        <AuraAvatar className="relative h-11 w-11" mood={busy ? "thinking" : "idle"} />
        <div className="relative min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold leading-tight tracking-tight">Aura</h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${busy ? "animate-pulse bg-marigold" : "bg-sage"}`} aria-hidden="true" />
            {busy ? "Thinking…" : "Your guide to your results"}
          </p>
        </div>
        <div className="relative flex items-center">
          <IconButton label="Start a new chat" onClick={clearChat}>
            <Icon d={<path d="M10 4.5v11M4.5 10h11" />} />
          </IconButton>
          <IconButton label="Close chat" onClick={toggleChat}>
            <Icon d={<path d="M5 5l10 10M15 5 5 15" />} />
          </IconButton>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} onClick={onMessagesClick} className="custom-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {onlyGreeting ? (
          <Welcome firstName={firstName} suggestions={suggestions} onPick={send} />
        ) : (
          messages.map((m, i) =>
            m.isBot ? (
              <BotMessage key={m.id} message={m} showAvatar={!messages[i + 1]?.isBot} onRetry={retry} />
            ) : (
              <UserMessage key={m.id} message={m} />
            )
          )
        )}
        {isTyping && <Typing />}
      </div>

      {error === "fallback" && (
        <div className="border-t border-marigold/30 bg-marigold/10 px-4 py-2 text-xs text-ink">Aura is having a slow moment. Try again in a minute.</div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(inputText);
        }}
        className="border-t border-line bg-white p-3"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-line bg-paper p-1.5 pl-3.5 transition-colors focus-within:border-teal/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal/10">
          <label htmlFor="aura-input" className="sr-only">
            Message Aura
          </label>
          <textarea
            id="aura-input"
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(inputText);
              }
            }}
            placeholder={busy ? "Aura is replying…" : "Ask Aura anything about your results…"}
            rows={1}
            maxLength={1000}
            className="max-h-[120px] flex-1 resize-none bg-transparent py-1.5 text-[14px] text-ink placeholder:text-muted focus:outline-none"
          />
          {busy ? (
            <button
              type="button"
              onClick={stop}
              aria-label="Stop replying"
              title="Stop"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-white transition-colors hover:bg-teal"
            >
              <span className="h-3 w-3 rounded-[3px] bg-white" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend}
              aria-label="Send message"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${canSend ? "bg-teal text-white hover:bg-ink" : "bg-mist text-muted"}`}
            >
              <Icon d={<path d="M10 16V4M5 9l5-5 5 5" />} />
            </button>
          )}
        </div>
        <p className="mt-2 text-center text-[11px] text-muted">Aura can make mistakes and isn't a substitute for professional help.</p>
      </form>
    </div>
  );
};

export default Chatbox;
