import React from "react";
import { format } from "date-fns";
import PomiLogo from "@/components/alm/PomiLogo";
import HeaderActions from "@/components/alm/HeaderActions";

// The one-line banner every signed-in page carries: the mark and wordmark, the
// date at the centre, then the ad-free invitation, the reminders and the
// profile door.
export default function Masthead() {
  const now = new Date();

  return (
    <div
      className="px-5 pt-4 pb-3 sm:px-6"
      // Clears the phone's status bar and notch.
      style={{ paddingTop: "calc(1rem + env(safe-area-inset-top))" }}
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex flex-1 items-center justify-start">
          <PomiLogo size="sm" />
        </div>

        <span className="hidden min-w-0 truncate text-[10.5px] text-muted-foreground min-[360px]:block sm:hidden">
          {format(now, "EEE d MMM")}
        </span>
        <span className="hidden whitespace-nowrap text-[11px] font-medium tracking-[0.02em] text-muted-foreground sm:block">
          {format(now, "EEEE d MMMM")}
        </span>

        <div className="flex flex-1 items-center justify-end">
          <HeaderActions />
        </div>
      </div>

      <div className="mt-3 h-px w-full bg-border" />
    </div>
  );
}