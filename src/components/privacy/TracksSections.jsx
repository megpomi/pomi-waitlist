import React from "react";
import { TRACKS_NOTE, TRACKS_SECTIONS } from "@/components/privacy/tracksContent";

// The four explanations of what Pomi keeps and why, plus the medical note, so
// the mission page and the public Privacy page say exactly the same thing.
export default function TracksSections() {
  return (
    <>
      <div className="space-y-7">
        {TRACKS_SECTIONS.map((section) => (
          <div key={section.title}>
            <h3 className="font-heading text-[17px] leading-snug">
              {section.title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              {section.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[13px] leading-relaxed text-muted-foreground">
        {TRACKS_NOTE}
      </p>
    </>
  );
}