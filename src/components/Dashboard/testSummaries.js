import { MBTI_TYPES } from "../results/mbtiTypes";

// How each test's saved result is summarised on the dashboard.
// value: the headline figure; caption: short descriptor; metric: number used for trend lines.
export const TESTS = [
  {
    key: "mbti",
    name: "MBTI",
    title: "Personality type",
    takePath: "/test",
    resultPath: (id) => `/result/${id}`,
    summary: (r) => {
      const type = r.mbtiType || r.personalityType || "—";
      return { value: type, caption: MBTI_TYPES[type]?.name || "Personality type" };
    },
    metric: null,
  },
  {
    key: "perma",
    name: "PERMA",
    title: "Wellbeing",
    takePath: "/perma-test",
    resultPath: (id) => `/perma-result/${id}`,
    summary: (r) => ({
      value: (Number(r.averageScore) || 0).toFixed(1),
      unit: "/ 10",
      caption: r.wellbeingLevel ? `${r.wellbeingLevel} wellbeing` : "Wellbeing",
    }),
    metric: (r) => Number(r.averageScore) || 0,
    metricMax: 10,
  },
  {
    key: "iq",
    name: "IQ",
    title: "Reasoning",
    takePath: "/iq-test",
    resultPath: (id) => `/iq-result/${id}`,
    summary: (r) => ({ value: String(r.iqScore ?? "—"), caption: r.iqLevel || "Estimated IQ" }),
    metric: (r) => Number(r.iqScore) || 0,
    metricMax: 160,
  },
  {
    key: "eq",
    name: "EQ",
    title: "Emotional intelligence",
    takePath: "/eq-test",
    resultPath: (id) => `/eq-result/${id}`,
    summary: (r) => ({
      value: String(Math.round(Number(r.overallScore) || 0)),
      unit: "/ 100",
      caption: r.level ? `${r.level} EQ` : "Emotional intelligence",
    }),
    metric: (r) => Number(r.overallScore) || 0,
    metricMax: 100,
  },
];

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) : "";
