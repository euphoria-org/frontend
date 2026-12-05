import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { mbtiService } from "../../services/mbtiService";
import { permaService } from "../../services/permaService";
import { iqService } from "../../services/iqService";
import { eqService } from "../../services/eqService";

/*
  Loads one test result for the shared ResultPage. In order:
  1. Signed in with a guest attempt waiting in localStorage → claim it.
  2. A result ID in the URL → fetch that result.
  3. Signed in, no ID → show the most recent result.
  Otherwise the person needs to sign in.
  Returns { status: "loading" | "ready" | "empty" | "login" | "error", result, error }.
*/

const SOURCES = {
  mbti: { prefix: "mbti", getOne: (id) => mbtiService.getResult(id), getAll: () => mbtiService.getUserResults() },
  perma: { prefix: "perma", getOne: (id) => permaService.getResult(id), getAll: () => permaService.getUserResults() },
  iq: { prefix: "iq", getOne: (id) => iqService.getResultDetails(id), getAll: () => iqService.getUserResults() },
  eq: { prefix: "eq", getOne: (id) => eqService.getResult(id), getAll: () => eqService.getUserResults() },
};

const clearPending = (prefix) =>
  ["answers", "completed", "time_remaining", "start_time"]
    .map((k) => `${prefix}_test_${k}`)
    .concat(`${prefix}_session_id`)
    .forEach((k) => localStorage.removeItem(k));

const listOf = (data) => (Array.isArray(data) ? data : data?.results || []);

export default function useTestResult(test, resultId, claim) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [state, setState] = useState({ status: "loading", result: null, error: "" });
  const claimed = useRef(false);
  // Context functions are recreated every render; keep the latest in a ref so the effect runs once.
  const claimRef = useRef(claim);
  claimRef.current = claim;

  useEffect(() => {
    if (authLoading) return;
    const src = SOURCES[test];
    let cancelled = false;
    const set = (s) => !cancelled && setState(s);

    const latest = async () => {
      const res = await src.getAll();
      const first = listOf(res?.data)[0];
      if (res?.success && first) return set({ status: "ready", result: first, error: "" });
      if (res?.success) return set({ status: "empty", result: null, error: "" });
      return set({ status: "error", result: null, error: res?.message || "We couldn't load your results." });
    };

    (async () => {
      set({ status: "loading", result: null, error: "" });
      try {
        const sessionId = localStorage.getItem(`${src.prefix}_session_id`);
        const pending = localStorage.getItem(`${src.prefix}_test_completed`) === "true";

        if (isAuthenticated && pending && sessionId && !claimed.current) {
          claimed.current = true;
          await claimRef.current(sessionId);
          clearPending(src.prefix);
          // Load the full saved result (also covers a result that was already claimed).
          return latest();
        }

        if (resultId) {
          if (!isAuthenticated) return set({ status: "login", result: null, error: "" });
          const res = await src.getOne(resultId);
          if (res?.success && res.data) return set({ status: "ready", result: res.data, error: "" });
          return set({
            status: "error",
            result: null,
            error: "We couldn't find this result, or it belongs to a different account.",
          });
        }

        if (isAuthenticated) return latest();
        return set({ status: "login", result: null, error: "" });
      } catch (e) {
        set({ status: "error", result: null, error: e?.message || "Something went wrong loading your result." });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [test, resultId, isAuthenticated, authLoading]);

  return state;
}
