import { MBTI_TYPES } from "./mbtiTypes";

// Headline (title, subtitle, summary) shown in the result hero for each test.
export const mbtiHeadline = (r) => {
  const type = r.mbtiType || r.personalityType || "";
  const info = MBTI_TYPES[type];
  return {
    title: type || "Your type",
    subtitle: info?.name,
    summary: info?.summary || r.description,
  };
};

export const permaHeadline = (r) => ({
  title: `${(Number(r.averageScore) || 0).toFixed(1)} / 10`,
  subtitle: r.wellbeingLevel ? `${r.wellbeingLevel} wellbeing` : "Your wellbeing",
  summary: r.description || "Your overall score is the average of the five pillars below. Compare them to see what is carrying you and what needs care.",
});

export const iqHeadline = (r) => ({
  title: String(r.iqScore ?? "—"),
  subtitle: r.iqLevel ? `${r.iqLevel} · estimated IQ` : "Estimated IQ",
  summary: r.percentile != null ? `That's higher than about ${r.percentile}% of people on the IQ scale. ${r.description || ""}`.trim() : r.description,
});

export const eqHeadline = (r) => ({
  title: `${Math.round(Number(r.overallScore) || 0)} / 100`,
  subtitle: r.level ? `${r.level} emotional intelligence` : "Your emotional intelligence",
  summary: r.description || "Your overall score is the average of the four areas below.",
});
