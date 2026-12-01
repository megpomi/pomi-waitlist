import React from "react";
import Pomegranate from "@/components/alm/Pomegranate";
import { Eyebrow } from "@/components/alm/Primitives";

// The opening of the waitlist page, in the words used on the original landing page.
export default function WaitlistIntro() {
  return (
    <section>
      <div className="flex items-start gap-4 sm:gap-6">
        <div className="min-w-0 max-w-lg">
          <Eyebrow className="text-primary">The Pomi waitlist</Eyebrow>
          <h1 className="mt-3 font-heading text-[34px] leading-[1.05] tracking-tight sm:text-[44px]">
            Understand your health, one cycle at a time.
          </h1>
        </div>
        <Pomegranate
          size="clamp(120px, 20vw, 210px)"
          className="hidden shrink-0 sm:block"
        />
      </div>

      <div className="mt-6 max-w-xl space-y-4">
        <p className="text-[15.5px] leading-relaxed">
          Pomi is a health tracking app with a different purpose.
        </p>
        <p className="text-[14.5px] leading-relaxed text-muted-foreground">
          Our founder wanted an inclusive women's health app, one that would
          generate donations to accelerate women's health research. Now Pomi's
          mission is to direct funds to 7 causes helping women and LGBTQ+
          persons worldwide.
        </p>
        <p className="text-[14.5px] leading-relaxed text-muted-foreground">
          Follow your hormone cycles, notice patterns in your wellbeing, get
          personalised insights that help you make informed choices, and fund
          the areas important to you.
        </p>
      </div>
    </section>
  );
}