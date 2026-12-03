import React from "react";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";

// The three promises that open the mission, set as a row of plates.
const PILLARS = [
  {
    icon: Heart,
    title: "Health data, given back",
    body: "Every day you log adds to your personal donation pot, not a company's bottom line.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    body: "Your cycle and your journal belong to you. Only you can see what you log.",
  },
  {
    icon: Sparkles,
    title: "Built for every body",
    body: "Cycles, conception, wellbeing or a gender affirming journey — you choose what Pomi follows.",
  },
];

export default function MissionPillars({ className = "" }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-3 ${className}`}>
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
            {pillar.body}
          </p>
        </div>
      ))}
    </div>
  );
}