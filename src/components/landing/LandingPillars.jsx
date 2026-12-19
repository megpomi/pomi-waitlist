import React from "react";
import { Compass, Heart, Sparkles } from "lucide-react";

// The three promises of the landing page, set as a row of plates in the same
// language as the mission pillars.
const PILLARS = [
  {
    icon: Compass,
    text: "Our purpose is built on the simple idea that every cycle is powerful and should be used for further good.",
  },
  {
    icon: Sparkles,
    text: "Your data powers personalised health insights.",
  },
  {
    icon: Heart,
    text: "Tracking generates transparent donations made to charitable causes important to you.",
  },
];

export default function LandingPillars() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {PILLARS.map((pillar) => (
        <div
          key={pillar.text}
          className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
            <pillar.icon className="h-[18px] w-[18px]" />
          </span>
          <p className="mt-3.5 text-[13.5px] leading-relaxed text-foreground/85">
            {pillar.text}
          </p>
        </div>
      ))}
    </div>
  );
}