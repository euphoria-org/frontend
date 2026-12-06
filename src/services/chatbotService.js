import apiConnector from "../config/apiConnector";
import { API_ENDPOINTS } from "../config/apiEndpoints";

const authHeaders = () => {
  const token = localStorage.getItem("token");
  return { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
};

const chatbotService = {
  /*
    Streams a reply. Calls onMeta({conversationId, guestKey}) once, onDelta(text) for each piece,
    and resolves with { text, fallback } when Aura is done. Throws on network or server errors.
  */
  streamMessage: async (message, { conversationId = null, guestKey = null, onMeta, onDelta, signal } = {}) => {
    const res = await fetch(API_ENDPOINTS.CHATBOT.STREAM, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ message: message.trim(), conversationId, guestKey }),
      signal,
    });
    if (!res.ok || !res.body) {
      const body = await res.json().catch(() => ({}));
      const err = new Error(body.message || `Aura couldn't reply (${res.status})`);
      err.status = res.status;
      throw err;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let text = "";
    let fallback = false;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let cut;
      while ((cut = buffer.indexOf("\n\n")) !== -1) {
        const raw = buffer.slice(0, cut);
        buffer = buffer.slice(cut + 2);
        const line = raw.split("\n").find((l) => l.startsWith("data: "));
        if (!line) continue;
        let evt;
        try {
          evt = JSON.parse(line.slice(6));
        } catch {
          continue;
        }
        if (evt.type === "meta") onMeta?.(evt);
        else if (evt.type === "delta") {
          text += evt.text;
          onDelta?.(evt.text, text);
        } else if (evt.type === "done") fallback = !!evt.fallback;
      }
    }
    return { text, fallback };
  },

  getSuggestions: async () => {
    try {
      const res = await fetch(API_ENDPOINTS.CHATBOT.SUGGESTIONS, { headers: authHeaders() });
      const body = await res.json();
      return body.success ? body.data : null;
    } catch {
      return null;
    }
  },

  sendMessage: async (message, conversationId = null, guestKey = null) => {
    try {
      const response = await apiConnector(
        "POST",
        API_ENDPOINTS.CHATBOT.SEND_MESSAGE,
        {
          message: message.trim(),
          conversationId,
          guestKey,
        }
      );

      if (response.success) {
        return {
          success: true,
          data: response.data,
        };
      } else {
        throw new Error(response.message || "Failed to send message");
      }
    } catch (error) {
      console.error("ChatBot Service - Send Message Error:", error);
      return {
        success: false,
        message: error.message || "Failed to send message to chatbot",
      };
    }
  },

  getConversations: async (page = 1, limit = 20) => {
    try {
      const response = await apiConnector(
        "GET",
        API_ENDPOINTS.CHATBOT.GET_CONVERSATIONS,
        null,
        {},
        { page, limit }
      );

      if (response.success) {
        return {
          success: true,
          data: response.data,
        };
      } else {
        throw new Error(response.message || "Failed to fetch conversations");
      }
    } catch (error) {
      console.error("ChatBot Service - Get Conversations Error:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch conversations",
      };
    }
  },

  getConversation: async (conversationId) => {
    try {
      const response = await apiConnector(
        "GET",
        `${API_ENDPOINTS.CHATBOT.GET_CONVERSATION}/${conversationId}`
      );

      if (response.success) {
        return {
          success: true,
          data: response.data,
        };
      } else {
        throw new Error(response.message || "Failed to fetch conversation");
      }
    } catch (error) {
      console.error("ChatBot Service - Get Conversation Error:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch conversation",
      };
    }
  },

  deleteConversation: async (conversationId) => {
    try {
      const response = await apiConnector(
        "DELETE",
        `${API_ENDPOINTS.CHATBOT.DELETE_CONVERSATION}/${conversationId}`
      );

      if (response.success) {
        return {
          success: true,
          message: response.message,
        };
      } else {
        throw new Error(response.message || "Failed to delete conversation");
      }
    } catch (error) {
      console.error("ChatBot Service - Delete Conversation Error:", error);
      return {
        success: false,
        message: error.message || "Failed to delete conversation",
      };
    }
  },

  clearAllConversations: async () => {
    try {
      const response = await apiConnector(
        "DELETE",
        API_ENDPOINTS.CHATBOT.CLEAR_CONVERSATIONS
      );

      if (response.success) {
        return {
          success: true,
          message: response.message,
          deletedCount: response.deletedCount,
        };
      } else {
        throw new Error(response.message || "Failed to clear conversations");
      }
    } catch (error) {
      console.error("ChatBot Service - Clear Conversations Error:", error);
      return {
        success: false,
        message: error.message || "Failed to clear conversations",
      };
    }
  },

  checkHealth: async () => {
    try {
      const response = await apiConnector("GET", API_ENDPOINTS.CHATBOT.HEALTH);

      return {
        success: response.success,
        data: response.data,
      };
    } catch (error) {
      console.error("ChatBot Service - Health Check Error:", error);
      return {
        success: false,
        message: error.message || "Chatbot service is unavailable",
      };
    }
  },
};

export default chatbotService;
