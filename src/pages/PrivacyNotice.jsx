import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import TracksSections from "@/components/privacy/TracksSections";
import { Eyebrow } from "@/components/alm/Primitives";
import { TRACKS_LEDE } from "@/components/privacy/tracksContent";

// The public Privacy page, laid out as a long-form article: a headline, a note
// on how to ask about your data, then one narrow column of readable prose.
export default function PrivacyNotice() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <PublicBand glow>
          <Eyebrow className="mb-3 text-primary">Privacy</Eyebrow>
          <h1 className="font-heading text-[32px] leading-[1.08] tracking-[-0.02em] sm:text-[42px]">
            What Pomi tracks
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">
            {TRACKS_LEDE}
          </p>

          <div className="mt-8 flex flex-col gap-1.5 rounded-2xl border border-border/80 bg-card p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              Questions about your data?
            </p>
            <Link
              to="/contact"
              className="font-heading text-[14px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
            >
              Get in touch
            </Link>
          </div>
        </PublicBand>

        <PublicBand>
          <article className="max-w-2xl">
            <TracksSections />
          </article>
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}