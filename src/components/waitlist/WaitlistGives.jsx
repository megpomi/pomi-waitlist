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
    <section className="text-center">
      <Eyebrow className="text-primary">What Pomi gives you</Eyebrow>
      <h2 className="mx-auto mt-3 max-w-lg font-heading text-[26px] leading-tight sm:text-[30px]">
        A thoughtful way to know your own patterns.
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.title} className="border border-border bg-card p-5">
            <Eyebrow className="text-muted-foreground">{item.eyebrow}</Eyebrow>
            <h3 className="mt-2 font-heading text-[18px] leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}