import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import TracksSections from "@/components/privacy/TracksSections";
import { Eyebrow } from "@/components/alm/Primitives";
import {
  TRACKS_LEDE,
  TRACKS_SECTIONS,
  trackSlug,
} from "@/components/privacy/tracksContent";

// The public Privacy page, laid out as a long-form article: a headline, a
// contents list that stays beside the text on wide screens, and one narrow
// column of readable prose.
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
        </PublicBand>

        <PublicBand width="wide">
          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
            <aside className="mb-10 lg:mb-0">
              <div className="lg:sticky lg:top-24">
                <Eyebrow className="mb-3">On this page</Eyebrow>
                <nav className="space-y-1 border-l border-border/80 pl-4">
                  {TRACKS_SECTIONS.map((section) => (
                    <a
                      key={section.title}
                      href={`#${trackSlug(section.title)}`}
                      className="block py-1 text-[14px] leading-snug text-muted-foreground transition-colors hover:text-primary"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-7 hidden rounded-2xl border border-border/80 bg-card p-5 shadow-soft lg:block">
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    Questions about your data?
                  </p>
                  <Link
                    to="/contact"
                    className="mt-2 inline-block font-heading text-[13.5px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </aside>

            <article className="max-w-2xl">
              <TracksSections />
            </article>
          </div>
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}