import React from "react";

// Aura's avatar: a calm teal disc with a soft four-point spark.
const AuraAvatar = ({ className = "h-8 w-8" }) => (
  <span
    className={`relative flex shrink-0 items-center justify-center rounded-full bg-teal ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]">
      <path
        d="M12 3c.5 4.2 2.8 6.5 7 7-4.2.5-6.5 2.8-7 7-.5-4.2-2.8-6.5-7-7 4.2-.5 6.5-2.8 7-7Z"
        fill="var(--color-paper)"
      />
      <circle cx="18.5" cy="18.5" r="2" fill="var(--color-sage)" />
    </svg>
  </span>
);

export default AuraAvatar;
