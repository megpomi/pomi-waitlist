import React from "react";
import { Check } from "lucide-react";

// A choice row: a soft card that lifts a little on hover and fills with the
// berry wash once chosen.
export default function ChoiceCard({
  icon: Icon,
  label,
  desc,
  active,
  onClick,
  comingSoon,
  locked,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={locked}
      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
        locked ? "cursor-default" : "hover:-translate-y-[1px]"
      } ${
        active
          ? "border-primary/50 bg-accent shadow-soft ring-1 ring-primary/15"
          : "border-border bg-card hover:border-primary/30 hover:shadow-soft"
      }`}
    >
      {Icon && (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
            active
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-primary"
          }`}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
      )}
      <span className="flex-1">
        <span className="flex flex-wrap items-baseline gap-2">
          <span className="font-body text-[15.5px] font-medium leading-snug">
            {label}
          </span>
          {comingSoon && (
            <span className="eyebrow text-muted-foreground">Coming soon</span>
          )}
        </span>
        {desc && (
          <span className="mt-1 block text-[13.5px] leading-relaxed text-muted-foreground">
            {desc}
          </span>
        )}
      </span>
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
          active
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background"
        }`}
      >
        {active && <Check className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}