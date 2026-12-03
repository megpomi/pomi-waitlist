import React from "react";
import Pomegranate from "@/components/alm/Pomegranate";
import { Eyebrow } from "@/components/alm/Primitives";

// The opening of the waitlist page, in the words used on the original landing page.
export default function WaitlistIntro() {
  return (
    <section className="flex items-start justify-between gap-10">
      <div className="max-w-xl">
        <Eyebrow className="text-primary">The Pomi waitlist</Eyebrow>
        <h1 className="mt-4 font-heading text-[36px] leading-[1.04] tracking-[-0.02em] sm:text-[52px]">
          Understand your health, one cycle at a time.
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed">
          Pomi is a health tracking app with a different purpose.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Our founder wanted an inclusive women's health app, one that would
          generate donations to accelerate women's health research. Now Pomi's
          mission is to direct funds to 7 causes helping women and LGBTQ+
          persons worldwide.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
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
          className="mt-7 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
        >
          Join the waitlist
        </button>
      </div>

      <div className="relative hidden shrink-0 place-items-center rounded-full bg-pomegranate-50 p-5 ring-1 ring-pomegranate-100 sm:grid">
        <span
          aria-hidden="true"
          className="mark-halo pointer-events-none absolute -inset-8 rounded-full blur-2xl"
        />
        <Pomegranate
          className="relative"
          size="clamp(120px, 18vw, 180px)"
        />
      </div>
    </section>
  );
}