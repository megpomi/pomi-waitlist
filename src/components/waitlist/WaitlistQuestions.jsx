import React from "react";
import { Loader2 } from "lucide-react";
import { AlmButton, AlmChip, Eyebrow } from "@/components/alm/Primitives";
import ChoiceGroup from "@/components/waitlist/ChoiceGroup";
import {
  CAUSE_CHOICES,
  EXCITED_FEATURES,
  HARDEST_NOW,
  HELP_WITH,
  LIFE_STAGES,
  OPEN_QUESTIONS,
  PRIORITIES,
  TRACKING_NOW,
} from "@/components/waitlist/questions";

// Step two: the optional questions. Every one can be left blank, and skipping
// still saves the details from step one.
export default function WaitlistQuestions({
  form,
  onChange,
  onSubmit,
  onSkip,
  sending,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <Eyebrow className="text-primary">A few questions</Eyebrow>
      <p className="text-[13.5px] leading-relaxed text-muted-foreground">
        All optional, and only used to shape Pomi before launch.
      </p>

      <ChoiceGroup
        title="Where are you in your health journey?"
        options={LIFE_STAGES}
        value={form.life_stage}
        onChange={(value) => onChange("life_stage", value)}
      />

      <ChoiceGroup
        title="What would you most like help with from the app?"
        options={HELP_WITH}
        value={form.help_with}
        onChange={(value) => onChange("help_with", value)}
      />

      <ChoiceGroup
        title="What feels hardest right now?"
        options={HARDEST_NOW}
        value={form.hardest_now}
        onChange={(value) => onChange("hardest_now", value)}
      />

      <ChoiceGroup
        title="Which features of the product are you most excited to use?"
        hint="Choose as many as you like."
        options={EXCITED_FEATURES}
        value={form.excited_features}
        onChange={(value) => onChange("excited_features", value)}
        multi
      />

      <ChoiceGroup
        title="How do you track your cycle today?"
        options={TRACKING_NOW}
        value={form.currently_tracking}
        onChange={(value) => onChange("currently_tracking", value)}
      />

      <ChoiceGroup
        title="What matters most to you in a tracker?"
        hint="Choose as many as you like."
        options={PRIORITIES}
        value={form.priorities}
        onChange={(value) => onChange("priorities", value)}
        multi
      />

      <ChoiceGroup
        title="Which causes would you want your donations to support?"
        hint="Choose as many as you like."
        options={CAUSE_CHOICES}
        value={form.causes}
        onChange={(value) => onChange("causes", value)}
        multi
      />

      <section>
        <h3 className="font-heading text-[17px] leading-snug">
          Would you try Pomi before launch and tell us what you think?
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <AlmChip
            on={form.willing_to_test === true}
            onClick={() => onChange("willing_to_test", true)}
          >
            Yes, I'd like to
          </AlmChip>
          <AlmChip
            on={form.willing_to_test === false}
            onClick={() => onChange("willing_to_test", false)}
          >
            Not for now
          </AlmChip>
        </div>
      </section>

      <section>
        <h3 className="font-heading text-[17px] leading-snug">
          Is there anything you wish a period tracker did better?
        </h3>
        <textarea
          value={form.feedback}
          onChange={(event) => onChange("feedback", event.target.value)}
          maxLength={2000}
          rows={4}
          className="mt-3 w-full rounded-[3px] border border-input bg-card px-3 py-2 text-[14px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
          placeholder="Anything at all."
        />
      </section>

      {OPEN_QUESTIONS.map((question) => (
        <section key={question.field}>
          <h3 className="font-heading text-[17px] leading-snug">
            {question.title}
          </h3>
          <textarea
            value={form[question.field]}
            onChange={(event) => onChange(question.field, event.target.value)}
            maxLength={2000}
            rows={4}
            className="mt-3 w-full rounded-[3px] border border-input bg-card px-3 py-2 text-[14px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            placeholder={question.placeholder}
          />
        </section>
      ))}

      {error ? <p className="text-[13px] text-destructive">{error}</p> : null}

      <div className="space-y-3">
        <AlmButton type="submit" disabled={sending}>
          {sending ? (
            <Loader2 className="mr-2 inline h-4 w-4 animate-spin" />
          ) : null}
          Join the waitlist
        </AlmButton>
        <button
          type="button"
          onClick={onSkip}
          disabled={sending}
          className="w-full text-[13px] text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary disabled:opacity-50"
        >
          Skip the questions and just join
        </button>
      </div>
    </form>
  );
}