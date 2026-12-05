import React from "react";

// Euphoria's original logo (teal mind swirl), kept for the 2026 refresh.
const BrandMark = ({ className = "w-7 h-7" }) => (
  <img src="/Logo.png" alt="" aria-hidden="true" className={`object-contain ${className}`} />
);

export default BrandMark;
