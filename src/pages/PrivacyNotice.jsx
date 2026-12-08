import React from "react";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import TracksSections from "@/components/privacy/TracksSections";
import { Eyebrow } from "@/components/alm/Primitives";
import { TRACKS_LEDE } from "@/components/privacy/tracksContent";

// The public Privacy page: what Pomi tracks, kept off the mission page so the
// mission reads as the story and this page holds the detail.
export default function PrivacyNotice() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <PublicBand glow>
          <Eyebrow className="mb-3 text-primary">Privacy</Eyebrow>
          <h1 className="font-heading text-[32px] leading-[1.06] tracking-[-0.02em] sm:text-[42px]">
            What Pomi tracks
          </h1>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted-foreground">
            {TRACKS_LEDE}
          </p>
        </PublicBand>

        <PublicBand tone="tint">
          <TracksSections />
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}