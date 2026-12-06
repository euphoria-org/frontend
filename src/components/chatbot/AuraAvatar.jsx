import React, { useId } from "react";

/*
  Aura, Euphoria's guide: a soft mint blob with a friendly face and a little marigold sparkle.
  mood: "idle" (blinks now and then), "thinking" (eyes look up, small "o" mouth, sparkle spins)
  or "happy" (closed smiling eyes). Animations stop for people who prefer reduced motion.
*/
const AuraAvatar = ({ className = "h-8 w-8", mood = "idle", float = false }) => {
  const id = useId().replace(/:/g, "");
  const thinking = mood === "thinking";
  const happy = mood === "happy";

  return (
    <span className={`relative inline-flex shrink-0 ${float ? "aura-float" : ""} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`b${id}`} x1="10" y1="6" x2="54" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7FD1C3" />
            <stop offset="0.55" stopColor="#3FA597" />
            <stop offset="1" stopColor="#1E6F6A" />
          </linearGradient>
          <radialGradient id={`s${id}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(22 18) rotate(40) scale(18 12)">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* body: a soft, slightly squished blob */}
        <path
          d="M32 7c13.5 0 24 9.8 24 23.6 0 6.3-1.7 11.6-4.9 15.7-3.9 5-10.6 8.7-19.1 8.7-8.6 0-15.3-3.5-19.2-8.6C9.6 42.3 8 37 8 30.6 8 16.8 18.5 7 32 7Z"
          fill={`url(#b${id})`}
        />
        <ellipse cx="22" cy="19" rx="11" ry="7.5" fill={`url(#s${id})`} />
        {/* little feet */}
        <ellipse cx="24" cy="55.5" rx="5" ry="2.6" fill="#1E6F6A" />
        <ellipse cx="40" cy="55.5" rx="5" ry="2.6" fill="#1E6F6A" />

        {/* cheeks */}
        <ellipse cx="18.5" cy="37" rx="4.2" ry="2.6" fill="#F4A6B4" opacity="0.75" />
        <ellipse cx="45.5" cy="37" rx="4.2" ry="2.6" fill="#F4A6B4" opacity="0.75" />

        {/* eyes */}
        {happy ? (
          <g fill="none" stroke="#14232A" strokeWidth="2.6" strokeLinecap="round">
            <path d="M21 31.5q3.5-4 7 0" />
            <path d="M36 31.5q3.5-4 7 0" />
          </g>
        ) : (
          <g className={thinking ? "aura-look-up" : "aura-blink"} style={{ transformOrigin: "32px 31px" }}>
            <ellipse cx="24.5" cy="30.5" rx="3.3" ry="4.2" fill="#14232A" />
            <ellipse cx="39.5" cy="30.5" rx="3.3" ry="4.2" fill="#14232A" />
            <circle cx="25.7" cy="28.8" r="1.25" fill="#ffffff" />
            <circle cx="40.7" cy="28.8" r="1.25" fill="#ffffff" />
          </g>
        )}

        {/* mouth */}
        {thinking ? (
          <ellipse cx="32" cy="40.5" rx="2.2" ry="2.4" fill="#14232A" />
        ) : (
          <path d="M27.5 38.5q4.5 4.6 9 0" fill="none" stroke="#14232A" strokeWidth="2.4" strokeLinecap="round" />
        )}

        {/* sparkle */}
        <g className={thinking ? "aura-spin" : "aura-twinkle"} style={{ transformOrigin: "50px 10px" }}>
          <path d="M50 3.5c.5 3.6 2.4 5.6 6 6.1-3.6.5-5.5 2.5-6 6.1-.5-3.6-2.4-5.6-6-6.1 3.6-.5 5.5-2.5 6-6.1Z" fill="#E9A23B" />
        </g>
      </svg>
    </span>
  );
};

export default AuraAvatar;
