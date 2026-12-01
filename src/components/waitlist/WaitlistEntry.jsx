import React from "react";
import { CHARITY_OPTIONS } from "@/lib/charities";
import {
  EXCITED_FEATURES,
  HARDEST_NOW,
  HELP_WITH,
  LIFE_STAGES,
  PRIORITIES,
  TRACKING_NOW,
  optionLabel,
} from "@/components/waitlist/questions";

const CAUSE_LABELS = Object.fromEntries(
  CHARITY_OPTIONS.map((cause) => [cause.value, cause.label])
);

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Chips({ items }) {
  if (!items?.length) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-[3px] border border-border px-2 py-0.5 text-[12px] text-muted-foreground"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

// One waitlist entry, with every answer the visitor gave.
export default function WaitlistEntry({ entry }) {
  const fullName =
    [entry.first_name, entry.last_name].filter(Boolean).join(" ") || entry.name;
  // Entries from before the form was split still carry one name and one place.
  const facts = [
    entry.first_name && ["First name", entry.first_name],
    entry.last_name && ["Last name", entry.last_name],
    ["Email", entry.email],
    entry.city && ["City", entry.city],
    entry.country && ["Country", entry.country],
    !entry.city && !entry.country && entry.location && ["Location", entry.location],
    ["Joined", formatDate(entry.created_date)],
  ].filter(Boolean);

  const causes = (entry.causes || []).map((value) => CAUSE_LABELS[value] || value);
  const priorities = (entry.priorities || []).map((value) =>
    optionLabel(PRIORITIES, value)
  );
  const excited = (entry.excited_features || []).map((value) =>
    optionLabel(EXCITED_FEATURES, value)
  );

  const answers = [
    entry.life_stage && [
      "Journey",
      optionLabel(LIFE_STAGES, entry.life_stage),
    ],
    entry.help_with && ["Wants help with", optionLabel(HELP_WITH, entry.help_with)],
    entry.hardest_now && [
      "Hardest right now",
      optionLabel(HARDEST_NOW, entry.hardest_now),
    ],
    entry.currently_tracking && [
      "Tracks today with",
      optionLabel(TRACKING_NOW, entry.currently_tracking),
    ],
    entry.willing_to_test !== undefined &&
      entry.willing_to_test !== null && [
        "Will test before launch",
        entry.willing_to_test ? "Yes" : "No",
      ],
  ].filter(Boolean);

  return (
    <article className="border border-border bg-card p-5">
      <h2 className="font-heading text-[18px] leading-snug">
        {fullName || entry.email}
      </h2>

      <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-[13px] sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="flex gap-2">
            <dt className="w-24 shrink-0 text-muted-foreground">{label}</dt>
            <dd className="min-w-0 break-words text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {entry.news_opt_in ? (
          <span className="rounded-[3px] bg-secondary px-2 py-0.5 text-[12px] text-secondary-foreground">
            Wants launch news
          </span>
        ) : null}
        {entry.survey_opt_in ? (
          <span className="rounded-[3px] bg-secondary px-2 py-0.5 text-[12px] text-secondary-foreground">
            Answered questions
          </span>
        ) : null}
      </div>

      {answers.length ? (
        <dl className="mt-4 space-y-1.5 text-[13px]">
          {answers.map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="w-44 shrink-0 text-muted-foreground">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {excited.length ? (
        <div className="mt-4">
          <p className="eyebrow text-muted-foreground">Excited to use</p>
          <Chips items={excited} />
        </div>
      ) : null}

      {priorities.length ? (
        <div className="mt-4">
          <p className="eyebrow text-muted-foreground">What matters most</p>
          <Chips items={priorities} />
        </div>
      ) : null}

      {causes.length ? (
        <div className="mt-4">
          <p className="eyebrow text-muted-foreground">Causes</p>
          <Chips items={causes} />
        </div>
      ) : null}

      {[
        ["In their words", entry.feedback],
        ["Wants to see at launch", entry.launch_wishes],
        ["For the founder", entry.founder_note],
      ]
        .filter(([, text]) => text)
        .map(([label, text]) => (
          <div key={label} className="mt-4 border-t border-border pt-3">
            <p className="eyebrow text-muted-foreground">{label}</p>
            <p className="mt-1.5 whitespace-pre-line text-[13.5px] leading-relaxed text-foreground">
              {text}
            </p>
          </div>
        ))}
    </article>
  );
}