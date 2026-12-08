import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import MissionContent from "@/components/mission/MissionContent";
import { Eyebrow } from "@/components/alm/Primitives";

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <MissionContent banded tracksLast />

        <PublicBand tone="paper">
          <div className="text-center">
            <Eyebrow className="text-primary">The tour</Eyebrow>
            <h2 className="mt-2 font-heading text-[24px] leading-tight sm:text-[27px]">
              Want to see it first?
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              A short walk through the app: what you log, what you get back, and
              where the donations go.
            </p>
            <Link
              to="/tour"
              className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
            >
              Start the tour
            </Link>
          </div>
        </PublicBand>

        <PublicBand tone="ink">
          <section className="rounded-3xl border border-border/60 bg-card p-8 text-center text-foreground shadow-lift sm:p-10">
            <Eyebrow className="text-primary">If you're ready</Eyebrow>
            <h2 className="mt-3 font-heading text-[26px] leading-tight tracking-[-0.015em] sm:text-[32px]">
              If you're ready then start with Pomi.
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              Free with ads, or ad-free with a subscription, and no card needed to
              begin.
            </p>
            <Link
              to="/waitlist"
              className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
            >
              Start with Pomi
            </Link>
          </section>

          <p className="mt-10 text-center text-xs text-primary-foreground/70">
            Pomi is an independent app. Your data is used to provide the app and to
            calculate donations, and nothing else.
          </p>
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}