import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Sections use scroll-margin (scroll-mt-16) for the sticky header, which Lenis respects.
const HEADER_OFFSET = 0;

// Inertia-style smooth scrolling for the landing page (Lenis drives the native scroll, so
// sticky and parallax sections keep working). Touch devices keep native scrolling.
// Disabled for people who prefer reduced motion. Removed when the page unmounts.
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: HEADER_OFFSET },
    });

    // Links like "/#how-it-works" (used in the header) should glide too while on the home page.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="/#"]');
      if (!a || window.location.pathname !== "/") return;
      const target = document.querySelector(a.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: HEADER_OFFSET });
      history.replaceState(null, "", a.getAttribute("href"));
    };
    document.addEventListener("click", onClick);

    // Arriving with a hash (e.g. from another page) → glide to it once.
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) setTimeout(() => lenis.scrollTo(target, { offset: HEADER_OFFSET }), 150);
    }

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
}
