import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

const STEPS = [
  {
    title: "We'll email you first",
    body: "When the app opens, your invite lands in your inbox before we tell anyone else.",
  },
  {
    title: "No launch date just yet",
    body: "We're still building. As soon as a date is set, you'll be the first to know.",
  },
  {
    title: "Look out for Pomi news",
    body: "Between now and launch, we'll share how the app is shaping up and the causes it supports.",
  },
];

// The timeline shown once someone is on the list.
export default function WaitlistNext() {
  return (
    <section>
      <Eyebrow className="text-primary">What happens next</Eyebrow>

      <ol className="mt-6 space-y-6">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background font-heading text-[13px] italic text-primary">
                {index + 1}
              </span>
              {index < STEPS.length - 1 ? (
                <span className="mt-1 w-px flex-1 bg-border" />
              ) : null}
            </div>
            <div className="pb-1">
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