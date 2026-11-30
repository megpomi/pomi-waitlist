import React from "react";
import { cn } from "@/lib/utils";

// One full-bleed band of a public page. Alternating the tone of each band is
// what gives the pages their rhythm as you scroll: paper, a pale pomegranate
// wash, then ink for a closing call to action.
const TONES = {
  paper: "bg-background",
  tint: "bg-pomegranate-100",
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
        "relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-20 md:py-24",
        TONES[tone] || TONES.paper,
        className
      )}
    >
      {glow ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
        />
      ) : null}

      <div className={cn("mx-auto w-full", WIDTHS[width] || WIDTHS.narrow)}>
        {children}
      </div>
    </section>
  );
}