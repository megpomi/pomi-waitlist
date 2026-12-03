import React from "react";

// A screen of Pomi, set inside a thin rule the way an almanac sets a plate
// inside its frame. The label names the screen, not a live session.
export default function TourFrame({ label, children }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-secondary/40 px-4 py-2.5">
        <span className="eyebrow text-muted-foreground">{label}</span>
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}