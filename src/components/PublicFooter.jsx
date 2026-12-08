import React from "react";
import { Link } from "react-router-dom";
import { openConsentSettings } from "@/lib/consent";

// Footer shown on the public pages, so the mission, tour and contact pages are
// always one click away.
const LINK =
  "transition-colors hover:text-foreground";

export default function PublicFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 py-10 text-center text-[12.5px] text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} Pomi · Not a medical device</p>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link to="/about" className={LINK}>
            Our mission
          </Link>
          <Link to="/tour" className={LINK}>
            The tour
          </Link>
          <Link to="/privacy" className={LINK}>
            Privacy
          </Link>
          <Link to="/contact" className={LINK}>
            Contact us
          </Link>
          <button type="button" onClick={openConsentSettings} className={LINK}>
            Cookie settings
          </button>
        </nav>
      </div>
    </footer>
  );
}