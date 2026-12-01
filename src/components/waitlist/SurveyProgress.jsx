import React from "react";

// How far through the questions someone is: the count, then a hairline bar.
export default function SurveyProgress({ step, total }) {
  const percent = Math.round((step / total) * 100);

  return (
    <div className="mb-9">
      <div className="flex items-baseline justify-between">
        <p className="eyebrow text-primary">
          Question {step} of {total}
        </p>
        <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {percent}%
        </p>
      </div>
      <div
        className="mt-2.5 h-[3px] w-full overflow-hidden bg-foreground/10"
        role="progressbar"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}