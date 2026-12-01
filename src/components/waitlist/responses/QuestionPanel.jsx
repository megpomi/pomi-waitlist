import React from "react";
import AnswerRow from "@/components/waitlist/responses/AnswerRow";

// One question in the dashboard: its choices as bars, or the answers written in
// someone's own words.
export default function QuestionPanel({
  n,
  title,
  hint,
  rows,
  answers = [],
  truncated = false,
  emptyText,
}) {
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <section className="border border-border bg-card p-5 sm:p-6">
      <p className="eyebrow text-muted-foreground">Question {n}</p>
      <h2 className="mt-2 font-heading text-[19px] leading-snug">{title}</h2>
      {hint ? (
        <p className="mt-1.5 text-[12.5px] text-muted-foreground">{hint}</p>
      ) : null}

      {rows.length > 0 ? (
        <div className="mt-5 space-y-3.5">
          {rows.map((row) => (
            <AnswerRow
              key={row.label}
              label={row.label}
              count={row.count}
              max={max}
            />
          ))}
        </div>
      ) : null}

      {rows.length === 0 && answers.length === 0 ? (
        <p className="mt-5 text-[13px] text-muted-foreground">{emptyText}</p>
      ) : null}

      {answers.length > 0 ? (
        <ul className="mt-5 space-y-4">
          {answers.map((answer) => (
            <li
              key={answer.id}
              className="border-l-2 border-primary/40 pl-3.5"
            >
              <p className="text-[13.5px] leading-relaxed">{answer.text}</p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {answer.name}
                {answer.place ? ` · ${answer.place}` : ""}
                {answer.date ? ` · ${answer.date}` : ""}
              </p>
            </li>
          ))}
          {truncated ? (
            <li className="text-[12px] text-muted-foreground">
              Showing the most recent answers.
            </li>
          ) : null}
        </ul>
      ) : null}
    </section>
  );
}