import { useEffect, useRef } from "react";

// Writes a scroll progress value to the element as the CSS variable --p.
// --p is 1 when the section's centre is one viewport below the screen centre,
// 0 when centred, and -1 when one viewport above. Children use it in transforms,
// so scrolling never re-renders React. Stays at 0 for people who prefer reduced motion.
export default function useParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return ref;
}
