import React from "react";
import {
  TRACKS_NOTE,
  TRACKS_SECTIONS,
  trackSlug,
} from "@/components/privacy/tracksContent";

// The four explanations of what Pomi keeps and why, plus the medical note, so
// the mission page and the public Privacy page say exactly the same thing.
export default function TracksSections() {
  return (
    <>
      <div className="space-y-9">
        {TRACKS_SECTIONS.map((section) => (
          <section
            key={section.title}
            id={trackSlug(section.title)}
            className="scroll-mt-28"
          >
            <h2 className="font-heading text-[21px] leading-snug tracking-[-0.01em]">
              {section.title}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.75] text-muted-foreground">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <p className="mt-10 border-t border-border/70 pt-6 text-[13px] leading-relaxed text-muted-foreground">
        {TRACKS_NOTE}
      </p>
    </>
  );
}