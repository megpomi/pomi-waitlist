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
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}