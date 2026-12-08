import React from "react";
import {
  TRACKS_SECTIONS,
  trackSlug,
} from "@/components/privacy/tracksContent";

// The four explanations of what Pomi keeps and why, so the public Privacy page
// reads as one run of prose.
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
    </>
  );
}