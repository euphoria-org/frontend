// Formats chat text (from the person or from Aura) as safe HTML for the chat bubbles.
// Everything is HTML-escaped first, so neither typed input nor model output can inject
// markup or scripts. Then only the formatting Aura is told to use is applied:
// **bold**, *italic*, `code`, and "- " or "* " bullet lists. Colours come from the bubble.

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const inline = (s) =>
  s
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

export const formatChatText = (text) => {
  if (!text || typeof text !== "string") return "";
  const lines = escapeHtml(text).split(/\r?\n/);
  const out = [];
  let list = [];
  const flush = () => {
    if (list.length) out.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const line of lines) {
    const m = line.match(/^\s*[-*•]\s+(.*)$/);
    if (m) {
      list.push(m[1]);
      continue;
    }
    flush();
    if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  flush();
  return out.join("");
};
