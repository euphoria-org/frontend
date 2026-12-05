import React from "react";

// One placeholder block for loading states. Soft mist shimmer on the paper theme.
const Bone = ({ className = "", rounded = "rounded-lg", style }) => (
  <div aria-hidden="true" className={`skeleton-bone ${rounded} ${className}`} style={style} />
);

export default Bone;
