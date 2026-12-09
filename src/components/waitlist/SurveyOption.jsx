import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// One answer in the questionnaire: a full-width row with a tick box, so a list
// of choices reads like a set of options rather than a row of pills.
export default function SurveyOption({
  on = false,
  multi = false,
  children,
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      {...props}
      className={cn(
        "group flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left font-body text-[15px] leading-snug text-foreground transition-colors duration-200",
        on
          ? "border-primary bg-pomegranate-50"
          : "border-border bg-card hover:border-primary/40 hover:bg-accent",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center border transition-colors duration-200",
          multi ? "rounded-[6px]" : "rounded-full",
          on
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background text-transparent group-hover:border-primary/50"
        )}
      >
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      <span className="flex-1">{children}</span>
    </button>
  );
}