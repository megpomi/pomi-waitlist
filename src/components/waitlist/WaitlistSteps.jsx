import React from "react";

const STEPS = [
  {
    title: "Enter details to hear about Pomi when we launch.",
    body: "We'll use this only to let you know when Pomi is ready. We take your privacy seriously.",
  },
  {
    title: "Help the final stages of Pomi's development.",
    body: "Answer a few questions so that we can build Pomi around real customer needs.",
  },
  {
    title: "Your invite arrives.",
    body: "One email when Pomi launches, with your input shaping the final product.",
  },
];

// What happens after someone joins.
export default function WaitlistSteps() {
  return (
    <section>
      <h2 className="font-heading text-[28px] leading-tight tracking-[-0.015em] sm:text-[34px]">
        Coming soon, and worth the wait.
      </h2>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        The launch date isn't set yet, so joining now puts you first in line to
        hear when Pomi is ready.
      </p>

      <ol className="mt-8 space-y-6">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-body text-[13px] font-semibold text-primary">
              {index + 1}
            </span>
            <div>
              <h3 className="font-heading text-[18px] leading-snug">
                {step.title}
              </h3>
              {step.body ? (
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}