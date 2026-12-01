import React from "react";
import Pomegranate from "@/components/alm/Pomegranate";
import { Eyebrow } from "@/components/alm/Primitives";

// The opening of the waitlist page, in the words used on the original landing page.
export default function WaitlistIntro() {
  return (
    <section className="flex items-start justify-between gap-6">
      <div className="max-w-xl">
        <Eyebrow className="text-primary">The Pomi waitlist</Eyebrow>
        <h1 className="mt-3 font-heading text-[34px] leading-[1.05] tracking-tight sm:text-[44px]">
          Understand your health, one cycle at a time.
        </h1>
        <p className="mt-4 text-[15.5px] leading-relaxed">
          Pomi is a health tracking app with a different purpose.
        </p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
          Our founder wanted an inclusive women's health app, one that would
          generate donations to accelerate women's health research. Now Pomi's
          mission is to direct funds to 7 causes helping women and LGBTQ+
          persons worldwide.
        </p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
          Follow your hormone cycles, notice patterns in your wellbeing, get
          personalised insights that help you make informed choices, and fund
          the areas important to you.
        </p>
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("join")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          className="mt-6 inline-flex h-12 items-center justify-center rounded-[3px] bg-primary px-6 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
        >
          Join the waitlist
        </button>
      </div>
      <Pomegranate
        size="clamp(120px, 20vw, 210px)"
        className="hidden shrink-0 sm:block"
      />
    </section>
  );
}