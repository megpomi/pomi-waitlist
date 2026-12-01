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
      <h2 className="font-heading text-[26px] leading-tight sm:text-[30px]">
        Coming soon, and worth the wait.
      </h2>
      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
        The launch date isn't set yet, so joining now puts you first in line to
        hear when Pomi is ready.
      </p>

      <ol className="mt-6 space-y-5">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="shrink-0 font-heading text-[20px] italic leading-none text-primary">
              {index + 1}.
            </span>
            <div>
              <h3 className="font-heading text-[17px] leading-snug">
                {step.title}
              </h3>
              {step.body ? (
                <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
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