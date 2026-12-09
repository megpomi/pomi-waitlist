import React from "react";
import { ArrowRight } from "lucide-react";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";

// The optional invitation to help shape the app before it launches: a few
// questions, answered in a couple of minutes.
export default function WaitlistQuestionnaire({ onAnswerQuestions }) {
  return (
    <PublicBand tone="tint" className="border-t border-border">
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="max-w-md">
            <Eyebrow className="text-primary">Questionnaire</Eyebrow>
            <h2 className="mt-3 font-heading text-[22px] leading-snug tracking-[-0.01em] sm:text-[26px]">
              Help shape Pomi before it launches
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
              A few questions about how you track today and what you'd want from
              us. Every answer goes straight into what we build next.
            </p>
          </div>

          <div className="shrink-0 sm:text-right">
            <button
              type="button"
              onClick={onAnswerQuestions}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700 sm:w-auto"
            >
              Answer the questions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-2 text-center text-[12px] text-muted-foreground sm:text-right">
              Optional · about 2 minutes
            </p>
          </div>
        </div>
      </div>
    </PublicBand>
  );
}