import React from "react";
import { useChatbot } from "../../context/ChatbotContext";
import AuraAvatar from "./AuraAvatar";

const ChatbotToggle = () => {
  const { isOpen, toggleChat } = useChatbot();
  if (isOpen) return null;

  return (
    <button
      onClick={toggleChat}
      aria-label="Ask Aura, the Euphoria guide"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink shadow-[0_12px_32px_-12px_rgba(20,35,42,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(20,35,42,0.45)] active:translate-y-0"
      style={{
        marginBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <AuraAvatar className="h-9 w-9" />
      <span>Ask Aura</span>
    </button>
  );
};

export default ChatbotToggle;
