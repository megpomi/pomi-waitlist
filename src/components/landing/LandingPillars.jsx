import React from "react";
import { Compass, Heart, Sparkles } from "lucide-react";

// The three promises of the landing page, set as a row of plates in the same
// language as the mission pillars.
const PILLARS = [
  {
    icon: Compass,
    title: "Our purpose",
    text: "To be a conscious and inclusive app for everyone, where tracking your needs, mental wellbeing or hormone cycles builds a donation pot for essential causes.",
  },
  {
    icon: Sparkles,
    title: "Your insights",
    text: "Your data powers personalised health insights - and is never, and will never be, collected or used for anything else.",
  },
  {
    icon: Heart,
    title: "Your donations",
    text: "Select the causes that matter to you, and support them with the transparent donations earned through tracking your everyday health with Pomi.",
  },
];

export default function LandingPillars() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {PILLARS.map((pillar) => (
        <div
          key={pillar.title}
          className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
            <pillar.icon className="h-[18px] w-[18px]" />
          </span>
          <h2 className="mt-3.5 font-heading text-[17px] leading-snug text-foreground">
            {pillar.title}
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            {pillar.text}
          </p>
        </div>
      ))}
    </div>
  );
}