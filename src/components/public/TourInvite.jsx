import React from "react";
import { Link } from "react-router-dom";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";

// The invitation to look around before joining, shared by the public pages.
export default function TourInvite({ tone = "paper", className = "" }) {
  return (
    <PublicBand tone={tone} className={className}>
      <div className="text-center">
        <Eyebrow className="text-primary">The tour</Eyebrow>
        <h2 className="mt-3 font-heading text-[26px] leading-tight tracking-[-0.015em] sm:text-[32px]">
          Want to see it first?
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          A short walk through the app: what you log, what you get back, and where
          the donations go.
        </p>
        <Link
          to="/tour"
          className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
        >
          Start the tour
        </Link>
      </div>
    </PublicBand>
  );
}