import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";
import TracksSections from "@/components/privacy/TracksSections";
import { TRACKS_LEDE } from "@/components/privacy/tracksContent";

// The "What Pomi tracks" section of the mission, kept in its own file so the
// page can place it where it reads best.
export default function MissionTracks() {
  return (
    <section>
      <Eyebrow className="mb-4">What Pomi tracks</Eyebrow>
      <p className="text-[13.5px] leading-relaxed text-muted-foreground">
        {TRACKS_LEDE}
      </p>

      <div className="mt-6">
        <TracksSections />
      </div>
    </section>
  );
}