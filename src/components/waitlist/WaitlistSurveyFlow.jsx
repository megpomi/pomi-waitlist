import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { AlmButton, AlmChip } from "@/components/alm/Primitives";
import ChoiceGroup from "@/components/waitlist/ChoiceGroup";
import SurveyProgress from "@/components/waitlist/SurveyProgress";
import { SURVEY_STEPS } from "@/components/waitlist/surveySteps";

const TITLE = "text-[23px] leading-tight sm:text-[27px]";

const FIELD =
  "mt-4 w-full rounded-[3px] border border-input bg-card px-3 py-2 text-[14px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

// The optional questions, one screen at a time. Every answer can be left blank;
// the last screen sends them.
export default function WaitlistSurveyFlow({
  form,
  onChange,
  onSubmit,
  onSkip,
  sending,
  error,
  initialIndex = 0,
  onStepChange,
}) {
  const [index, setIndex] = useState(initialIndex);
  const step = SURVEY_STEPS[index];
  const isLast = index === SURVEY_STEPS.length - 1;

  const goTo = (next) => {
    setIndex(next);
    // Moving on is the moment to keep the answer just given, even if the
    // visitor closes the page straight after.
    onStepChange?.();
  };

  const advance = (event) => {
    event.preventDefault();
    if (isLast) {
      onSubmit(event);
      return;
    }
    goTo(Math.min(index + 1, SURVEY_STEPS.length - 1));
  };

  return (
    <form onSubmit={advance}>
      <SurveyProgress step={index + 1} total={SURVEY_STEPS.length} />

      {step.kind === "yesno" ? (
        <section>
          <h2 className={`font-heading ${TITLE}`}>{step.title}</h2>
          <div className="mt-4 flex flex-col gap-2">
            <AlmChip
              on={form[step.field] === true}
              onClick={() => onChange(step.field, true)}
              className="flex min-h-[52px] w-full items-center px-3.5 py-2.5 text-left leading-snug"
            >
              Yes, I'd like to
            </AlmChip>
            <AlmChip
              on={form[step.field] === false}
              onClick={() => onChange(step.field, false)}
              className="flex min-h-[52px] w-full items-center px-3.5 py-2.5 text-left leading-snug"
            >
              Not for now
            </AlmChip>
          </div>
        </section>
      ) : step.kind === "text" ? (
        <section>
          <h2 className={`font-heading ${TITLE}`}>{step.title}</h2>
          <textarea
            value={form[step.field]}
            onChange={(event) => onChange(step.field, event.target.value)}
            maxLength={2000}
            rows={5}
            className={FIELD}
            placeholder={step.placeholder}
          />
        </section>
      ) : (
        <ChoiceGroup
          title={step.title}
          titleClassName={TITLE}
          hint={step.hint}
          options={step.options}
          value={form[step.field]}
          onChange={(value) => onChange(step.field, value)}
          multi={step.kind === "multi"}
        />
      )}

      {error ? <p className="mt-6 text-[13px] text-destructive">{error}</p> : null}

      <div className="mt-8 space-y-4">
        <AlmButton type="submit" disabled={sending}>
          {sending ? (
            <Loader2 className="mr-2 inline h-4 w-4 animate-spin" />
          ) : null}
          {isLast ? "Send my answers" : "Next question"}
        </AlmButton>

        <div className="flex items-center justify-between text-[13px]">
          <button
            type="button"
            onClick={() => goTo(Math.max(index - 1, 0))}
            disabled={index === 0}
            className="text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary disabled:invisible"
          >
            Back
          </button>
          <button
            type="button"
            onClick={onSkip}
            disabled={sending}
            className="text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary disabled:opacity-50"
          >
            Skip the questions
          </button>
        </div>
      </div>
    </form>
  );
}