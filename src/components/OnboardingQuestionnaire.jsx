import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { CHARITY_OPTIONS } from "@/lib/charities";
import {
  TRACKING_OPTIONS,
  CYCLE_FOCUS,
  addFocus,
  removeFocus,
} from "@/lib/tracking";
import { AlmButton } from "@/components/alm/Primitives";
import PomiLogo from "@/components/alm/PomiLogo";
import ChoiceCard from "@/components/onboarding/ChoiceCard";
import IntroStep from "@/components/onboarding/IntroStep";
import WaitlistStep from "@/components/onboarding/WaitlistStep";
import TrackingDependencyNote from "@/components/tracking/TrackingDependencyNote";

// Cycle tracking starts switched on — Pomi is a cycle tracker first — and can be
// turned off again. Conception tracking always travels with it.
const ALWAYS_TRACKED = CYCLE_FOCUS;

export default function OnboardingQuestionnaire({
  draft,
  startAtQuestionnaire = false,
}) {
  const [step, setStep] = useState(startAtQuestionnaire ? 1 : 0);
  const [trackingFocus, setTrackingFocus] = useState(() => {
    const saved = draft?.tracking_focus || [];
    return saved.includes(ALWAYS_TRACKED)
      ? saved
      : [ALWAYS_TRACKED, ...saved];
  });
  const [charityInterests, setCharityInterests] = useState(
    draft?.charity_interests || []
  );
  const toggle = (setter) => (value) =>
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );

  const allCharitiesSelected =
    charityInterests.length === CHARITY_OPTIONS.length;

  const toggleAllCharities = () =>
    setCharityInterests(
      allCharitiesSelected ? [] : CHARITY_OPTIONS.map((o) => o.value)
    );

  const isFirst = step === 1;
  const options = isFirst ? TRACKING_OPTIONS : CHARITY_OPTIONS;
  const selected = isFirst ? trackingFocus : charityInterests;
  const toggleCurrent = (value) => {
    if (!isFirst) {
      toggle(setCharityInterests)(value);
      return;
    }
    setTrackingFocus((prev) =>
      prev.includes(value) ? removeFocus(prev, value) : addFocus(prev, value)
    );
  };

  if (step === 0) {
    return <IntroStep onStart={() => setStep(1)} />;
  }

  if (step === 3) {
    return <WaitlistStep />;
  }

  return (
    <div className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto w-full max-w-xl">
        <div className="flex items-center justify-between">
          <PomiLogo size="sm" />
          <span className="text-[12.5px] font-medium text-muted-foreground">
            Step {step} of 3
          </span>
        </div>
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <div className="mb-8 mt-10">
          <h1 className="font-heading text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[40px]">
            {isFirst
              ? "What would you like to track?"
              : "Which causes matter to you?"}
          </h1>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted-foreground">
            {isFirst
              ? "Choose what matters to you — this shapes your personalised insights and symptoms predictions and can be updated at any point."
              : "A share of what Pomi earns is donated to these areas - Pick the ones you'd like to support directly, these can be updated at any point."}
          </p>
        </div>

        <div className="space-y-3">
          {options.map((opt) => (
            <ChoiceCard
              key={opt.value}
              icon={opt.icon}
              label={opt.label}
              desc={opt.desc}
              active={selected.includes(opt.value)}
              comingSoon={opt.comingSoon}
              onClick={() => toggleCurrent(opt.value)}
            />
          ))}
          {!isFirst && (
            <ChoiceCard
              icon={Sparkles}
              label="All of the above"
              active={allCharitiesSelected}
              onClick={toggleAllCharities}
            />
          )}
        </div>

        {isFirst && <TrackingDependencyNote />}

        <div className="mt-7 grid grid-cols-[auto_1fr] gap-3">
          <button
            type="button"
            onClick={() => setStep(isFirst ? 0 : step - 1)}
            className="h-12 rounded-xl border border-border bg-card px-6 font-body text-[15px] font-medium shadow-soft transition-colors hover:bg-secondary"
          >
            Back
          </button>
          <AlmButton
            onClick={() => setStep(step + 1)}
            disabled={!selected.length}
          >
            Continue
          </AlmButton>
        </div>
      </div>
    </div>
  );
}