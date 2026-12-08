import React from "react";
import { cn } from "@/lib/utils";

// One full-bleed band of a public page. Alternating the tone of each band is
// what gives the pages their rhythm as you scroll: cream paper, a pale berry
// wash, then ink for a closing call to action.
const TONES = {
  paper: "bg-background",
  tint: "bg-pomegranate-50",
  ink: "bg-primary text-primary-foreground",
};

const WIDTHS = {
  tight: "max-w-xl",
  narrow: "max-w-3xl",
  wide: "max-w-5xl",
};

export default function PublicBand({
  tone = "paper",
  width = "narrow",
  glow = false,
  id,
  className = "",
  children,
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-24 md:py-28",
        TONES[tone] || TONES.paper,
        className
      )}
    >
      {glow ? (
        <div
          aria-hidden="true"
          className="hero-wash pointer-events-none absolute inset-0 -z-10"
        />
      ) : null}

      <div className={cn("mx-auto w-full", WIDTHS[width] || WIDTHS.narrow)}>
        {children}
      </div>
    </section>
  );
}