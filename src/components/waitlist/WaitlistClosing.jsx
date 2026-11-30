import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

// The closing invitation, which sends them back up to the form.
export default function WaitlistClosing() {
  return (
    <section className="border border-border bg-card p-6 text-center sm:p-8">
      <Eyebrow className="text-primary">The waitlist</Eyebrow>
      <h2 className="mt-2 font-heading text-[24px] leading-tight sm:text-[27px]">
        Be among the first to know your patterns.
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
        Join the Pomi waitlist today and we'll reach out the moment the app is
        ready for you.
      </p>
      <a
        href="#join"
        className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-[3px] bg-primary px-6 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
      >
        Join the waitlist
      </a>
      <p className="mt-4 text-[12px] text-muted-foreground">
        Free to join. One email when it's your turn.
      </p>
    </section>
  );
}