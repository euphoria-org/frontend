import React from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

// Wrapper for pages that use the 2026 redesign: new header, paper background, new footer.
const PageShell = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-paper text-ink antialiased">
    <SiteHeader />
    <main className="flex-1">{children}</main>
    <SiteFooter />
  </div>
);

export default PageShell;
