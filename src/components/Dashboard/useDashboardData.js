import { useCallback, useEffect, useState } from "react";
import { mbtiService } from "../../services/mbtiService";
import { permaService } from "../../services/permaService";
import { iqService } from "../../services/iqService";
import { eqService } from "../../services/eqService";

const SOURCES = {
  mbti: () => mbtiService.getUserResults(),
  perma: () => permaService.getUserResults(),
  iq: () => iqService.getUserResults(),
  eq: () => eqService.getUserResults(),
};

const listOf = (data) => (Array.isArray(data) ? data : data?.results || []);
const byNewest = (a, b) => new Date(b.completedAt) - new Date(a.completedAt);

// Loads every saved result for all four tests in parallel. Each test loads independently,
// so one failing doesn't block the others.
export default function useDashboardData() {
  const [state, setState] = useState(() =>
    Object.fromEntries(Object.keys(SOURCES).map((k) => [k, { status: "loading", results: [] }]))
  );

  const load = useCallback(() => {
    Object.entries(SOURCES).forEach(async ([key, fetcher]) => {
      setState((s) => ({ ...s, [key]: { ...s[key], status: "loading" } }));
      try {
        const res = await fetcher();
        const results = res?.success ? listOf(res.data).slice().sort(byNewest) : [];
        setState((s) => ({ ...s, [key]: { status: res?.success ? "ready" : "error", results } }));
      } catch {
        setState((s) => ({ ...s, [key]: { status: "error", results: [] } }));
      }
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { data: state, reload: load };
}
