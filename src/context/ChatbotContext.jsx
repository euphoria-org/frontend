import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import chatbotService from "../services/chatbotService";
import { useAuth } from "./AuthContext";

const ChatbotContext = createContext();

export const useChatbot = () => {
  const context = useContext(ChatbotContext);
  if (!context) throw new Error("useChatbot must be used within a ChatbotProvider");
  return context;
};

const STORE_KEY = "aura_chat_v2";
const greeting = (name) => ({
  id: "greeting",
  text: `Hi${name ? ` ${name}` : ""}, I'm Aura. Ask me about your personality, wellbeing, reasoning or EQ results, or about how you've been feeling lately.`,
  isBot: true,
  timestamp: new Date(),
});
const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// The chat survives page reloads for this browser tab (sessionStorage), but not across tabs or days.
const load = () => {
  try {
    const raw = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
    if (!raw) return null;
    return { ...raw, messages: raw.messages.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })) };
  } catch {
    return null;
  }
};

export const ChatbotProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const saved = useRef(load()).current;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(saved?.messages?.length ? saved.messages : [greeting()]);
  const [conversationId, setConversationId] = useState(saved?.conversationId || null);
  const [guestKey, setGuestKey] = useState(saved?.guestKey || null);
  const [isTyping, setIsTyping] = useState(false); // waiting for the first words
  const [isStreaming, setIsStreaming] = useState(false); // words arriving
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [firstName, setFirstName] = useState(null);
  const abortRef = useRef(null);
  const ownerRef = useRef(isAuthenticated ? user?._id || user?.id || "user" : "guest");

  // A different person signing in or out gets a fresh chat.
  useEffect(() => {
    const owner = isAuthenticated ? user?._id || user?.id || "user" : "guest";
    if (owner !== ownerRef.current) {
      ownerRef.current = owner;
      abortRef.current?.abort();
      setMessages([greeting()]);
      setConversationId(null);
      setGuestKey(null);
      setError(null);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ messages: messages.slice(-40), conversationId, guestKey }));
    } catch {
      /* storage unavailable */
    }
  }, [messages, conversationId, guestKey]);

  // Suggestions depend on the person's results, so refresh them when the chat opens.
  useEffect(() => {
    if (!isOpen) return;
    let live = true;
    chatbotService.getSuggestions().then((d) => {
      if (!live || !d) return;
      setSuggestions(d.suggestions || []);
      setFirstName(d.firstName || null);
      setMessages((prev) => (prev.length === 1 && prev[0].id === "greeting" ? [greeting(d.firstName)] : prev));
    });
    return () => {
      live = false;
    };
  }, [isOpen, isAuthenticated]);

  const toggleChat = useCallback(() => setIsOpen((p) => !p), []);
  const openChat = useCallback(() => setIsOpen(true), []);

  const sendMessage = useCallback(
    async (text) => {
      const clean = text.trim();
      if (!clean || isTyping || isStreaming) return;
      setError(null);
      const botId = newId();
      setMessages((prev) => [...prev, { id: newId(), text: clean, isBot: false, timestamp: new Date() }]);
      setIsTyping(true);
      const controller = new AbortController();
      abortRef.current = controller;
      let started = false;
      try {
        const { text: reply, fallback } = await chatbotService.streamMessage(clean, {
          conversationId,
          guestKey,
          signal: controller.signal,
          onMeta: (m) => {
            if (m.conversationId) setConversationId(m.conversationId);
            if (m.guestKey) setGuestKey(m.guestKey);
          },
          onDelta: (_piece, full) => {
            if (!started) {
              started = true;
              setIsTyping(false);
              setIsStreaming(true);
              setMessages((prev) => [...prev, { id: botId, text: full, isBot: true, streaming: true, timestamp: new Date() }]);
            } else {
              setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, text: full } : m)));
            }
          },
        });
        setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, text: reply || m.text, streaming: false, fallback } : m)));
        if (fallback) setError("fallback");
      } catch (e) {
        if (e.name === "AbortError") {
          setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, streaming: false, stopped: true } : m)));
        } else {
          console.error("Aura error:", e);
          if (e.status === 403 || e.status === 404) {
            // The saved conversation no longer works (e.g. it was cleared): start a new one next time.
            setConversationId(null);
            setGuestKey(null);
          }
          setMessages((prev) => [
            ...prev.filter((m) => m.id !== botId),
            {
              id: botId,
              isBot: true,
              failed: true,
              retryText: clean,
              text: e.status === 429 ? "You're sending messages quickly. Give me a minute, then try again." : "I couldn't reply just now. Check your connection and try again.",
              timestamp: new Date(),
            },
          ]);
          setError(e.message);
        }
      } finally {
        setIsTyping(false);
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [conversationId, guestKey, isTyping, isStreaming]
  );

  const stop = useCallback(() => abortRef.current?.abort(), []);

  const retry = useCallback(
    (messageId) => {
      let retryText = null;
      setMessages((prev) => {
        const failed = prev.find((m) => m.id === messageId);
        retryText = failed?.retryText;
        // Drop the failed reply and the question it answered; sendMessage adds the question back.
        const i = prev.findIndex((m) => m.id === messageId);
        return i > 0 ? prev.slice(0, i - 1) : prev;
      });
      setTimeout(() => retryText && sendMessage(retryText), 0);
    },
    [sendMessage]
  );

  const clearChat = useCallback(() => {
    abortRef.current?.abort();
    setMessages([greeting(firstName)]);
    setConversationId(null);
    setGuestKey(null);
    setError(null);
  }, [firstName]);

  const value = {
    isOpen,
    messages,
    isTyping,
    isStreaming,
    conversationId,
    error,
    suggestions,
    firstName,
    toggleChat,
    openChat,
    sendMessage,
    stop,
    retry,
    clearChat,
  };

  return <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>;
};

export default ChatbotContext;
