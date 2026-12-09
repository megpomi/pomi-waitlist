import React from "react";
import { Link } from "react-router-dom";
import PomiLogo from "@/components/alm/PomiLogo";
import ThemeToggle from "@/components/ThemeToggle";

// Header for the public pages: the mark and wordmark, the plain links a visitor
// needs and the light/dark switch. It stays pinned with a soft blur, so the
// pages feel continuous as they scroll. The secondary links step aside on small
// screens so the row never crowds, but the switch stays put.
const LINK =
  "rounded-full px-3 py-2 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground";

export default function PublicHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl"
      // Clears the phone's status bar and notch.
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <PomiLogo />
        <nav className="flex items-center gap-1 text-[13px] sm:gap-1.5">
          <Link
            to="/waitlist"
            className="rounded-full bg-pomegranate-50 px-2.5 py-1.5 text-[12px] font-medium text-primary ring-1 ring-pomegranate-100 transition-colors hover:text-pomegranate-700 sm:px-3.5 sm:py-2 sm:text-[13px]"
          >
            Join the waitlist
          </Link>
          <Link to="/about" className={`hidden sm:block ${LINK}`}>
            Our mission
          </Link>
          <Link to="/tour" className={`hidden sm:block ${LINK}`}>
            The tour
          </Link>
          <Link to="/privacy" className={`hidden sm:block ${LINK}`}>
            Privacy
          </Link>
          <Link to="/contact" className={`hidden sm:block ${LINK}`}>
            Contact us
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}