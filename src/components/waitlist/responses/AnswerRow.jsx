import React from "react";

// One answer to a question: how many people chose it, and a bar showing how it
// compares with the most popular answer.
export default function AnswerRow({ label, count, max }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[13px] leading-snug">{label}</p>
        <p className="shrink-0 font-heading text-[14px] tabular-nums">
          {count}
        </p>
      </div>
      <div className="mt-1.5 h-[5px] w-full bg-foreground/10">
        <div
          className="h-full bg-primary transition-[width] duration-300"
          style={{ width: `${count === 0 ? 0 : Math.max(4, (count / max) * 100)}%` }}
        />
      </div>
    </div>
  );
}