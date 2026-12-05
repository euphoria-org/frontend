import React, { useEffect, useRef, useState } from "react";

// Chapter start times (seconds) in /media/euphoria-launch.mp4.
const CHAPTERS = [
  { label: "Four tests", at: 0 },
  { label: "Answer", at: 6 },
  { label: "Results", at: 10 },
  { label: "Ask Aura", at: 14 },
  { label: "Get started", at: 18 },
];

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const ProductTour = () => {
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(21);
  const userPaused = useRef(false);

  // Play only while the video is on screen (and never auto-play for reduced motion).
  useEffect(() => {
    const v = videoRef.current;
    const el = frameRef.current;
    if (!v || !el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.35) {
          if (!userPaused.current && !prefersReducedMotion()) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: [0, 0.35, 0.7] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const seek = (t) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = t + 0.05;
    userPaused.current = false;
    v.play().catch(() => {});
  };

  const active = CHAPTERS.reduce((idx, c, i) => (time >= c.at ? i : idx), 0);

  return (
    <section id="tour" className="scroll-mt-16 border-t border-line bg-white">
      <div className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">Meet Euphoria</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Twenty seconds on what you get: four tests, results in plain language, and a guide to help you make sense of them.
          </p>
        </div>

        <div ref={frameRef} className="relative mx-auto mt-12 max-w-[1240px]">
          {/* Soft glow behind the frame */}
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-10 -inset-y-8 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_40%,rgba(30,111,106,0.16),transparent_70%)]" />

          <div className="relative overflow-hidden rounded-2xl border border-line bg-night shadow-[0_30px_80px_-30px_rgba(11,20,22,0.45)]">
            {/* Window bar */}
            <div className="flex items-center gap-3 border-b border-night-line bg-night-2 px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="mx-auto rounded-md bg-white/[0.06] px-3 py-1 text-[12px] text-white/55">euphoria.fonder.tech</span>
              <span className="w-[42px]" aria-hidden="true" />
            </div>

            <div className="group relative aspect-video bg-paper">
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                src="/media/euphoria-launch.mp4"
                poster="/media/euphoria-launch.jpg"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Euphoria launch film: four tests, clear results, and Aura, your guide"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 21)}
                onClick={toggle}
              />

              {!playing && (
                <button
                  type="button"
                  onClick={toggle}
                  className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-ink/85 text-white shadow-xl backdrop-blur transition hover:scale-105 hover:bg-teal"
                  aria-label="Play the product tour"
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l10.5-6.5z" />
                  </svg>
                </button>
              )}

              {playing && (
                <button
                  type="button"
                  onClick={toggle}
                  className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/75 text-white opacity-0 backdrop-blur transition focus:opacity-100 group-hover:opacity-100"
                  aria-label="Pause the product tour"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Chapters double as a progress bar */}
          <ol className="relative mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {CHAPTERS.map((c, i) => {
              const end = CHAPTERS[i + 1]?.at ?? duration;
              const progress = i < active ? 1 : i === active ? Math.min(1, Math.max(0, (time - c.at) / (end - c.at))) : 0;
              return (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={() => seek(c.at)}
                    className={`w-full rounded-lg px-1 pb-1 pt-2 text-left transition ${i === active ? "text-ink" : "text-muted hover:text-ink"}`}
                    aria-current={i === active ? "step" : undefined}
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-line">
                      <span className="block h-full rounded-full bg-teal transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
                    </span>
                    <span className="mt-2 block text-[13px] font-medium">{c.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProductTour;
