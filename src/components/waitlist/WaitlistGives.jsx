import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

const ITEMS = [
  {
    eyebrow: "Personalised insights",
    title: "Insights made for you",
    body: "Tailored health suggestions drawn from your own tracking, so guidance fits your life rather than a generic average.",
  },
  {
    eyebrow: "Cycles and trends",
    title: "See your rhythms clearly",
    body: "Track your health cycles and watch trends in your wellbeing emerge over time, so patterns become something you can actually read.",
  },
  {
    eyebrow: "Transparent giving",
    title: "Health that gives back",
    body: "See how your engagement supports meaningful causes through transparent donations, so caring for yourself helps others too.",
  },
];

// What the app offers, above the fold and in plain terms.
export default function WaitlistGives() {
  return (
    <section>
      <Eyebrow className="text-primary">What Pomi gives you</Eyebrow>
      <h2 className="mt-4 font-heading text-[28px] leading-tight tracking-[-0.015em] sm:text-[34px]">
        A thoughtful way to know your own patterns.
      </h2>

      <div className="mt-8 space-y-4">
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft"
          >
            <Eyebrow className="text-primary/80">{item.eyebrow}</Eyebrow>
            <h3 className="mt-2.5 font-heading text-[20px] leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}