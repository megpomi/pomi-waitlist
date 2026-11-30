import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

const STEPS = [
  {
    title: "You answer a few questions",
    body: "Tell us what you most want help with so we can shape Pomi around real needs.",
  },
  {
    title: "You're on the list",
    body: "A short confirmation lets you know your place is saved.",
  },
  {
    title: "Your invite arrives",
    body: "One email when Pomi launches, with everything you need to begin.",
  },
];

// What happens after someone joins.
export default function WaitlistSteps() {
  return (
    <section>
      <Eyebrow className="text-primary">After you join</Eyebrow>
      <h2 className="mt-3 font-heading text-[26px] leading-tight sm:text-[30px]">
        Coming soon, and worth the wait.
      </h2>
      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
        The launch date isn't set yet, so joining now puts you first in line to
        hear when Pomi is ready.
      </p>

      <ol className="mt-6 space-y-5">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 font-heading text-[13px] italic text-primary">
              {index + 1}
            </span>
            <div>
              <h3 className="font-heading text-[17px] leading-snug">
                {step.title}
              </h3>
              <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}