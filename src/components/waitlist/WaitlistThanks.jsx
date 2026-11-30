import React from "react";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import WaitlistNext from "@/components/waitlist/WaitlistNext";
import WaitlistShare from "@/components/waitlist/WaitlistShare";

// Shown the moment they join: they are in, and there is an optional next step.
export default function WaitlistThanks({ email, answered, onAnswerQuestions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <Eyebrow className="text-primary">The waitlist</Eyebrow>
          <h1 className="mt-3 font-heading text-[34px] leading-[1.05] tracking-tight sm:text-[44px]">
            You're in.
          </h1>
        </div>
        <Pomegranate size={72} className="hidden sm:block" />
      </div>

      <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
        Congratulations! You've joined the Pomi waitlist, so you'll be among the
        first to hear when the app is ready. Thanks for wanting a kinder way to
        understand your health.
      </p>

      {email ? (
        <p className="mt-3 text-[13px] text-muted-foreground">
          We've saved your spot against{" "}
          <span className="text-foreground">{email}</span>. Keep an eye on that
          inbox.
        </p>
      ) : null}

      <Rule className="my-8" />

      {answered ? (
        <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
          Thank you for answering our questions. Your answers are saved, and
          they'll shape how Pomi is built before launch.
        </p>
      ) : (
        <div className="max-w-md">
          <h2 className="font-heading text-[19px] leading-snug sm:text-[21px]">
            Would you like to help in the development of Pomi by answering a few
            questions?
          </h2>
          <button
            type="button"
            onClick={onAnswerQuestions}
            className="mt-3 font-heading text-[15px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
          >
            Answer the questions
          </button>
        </div>
      )}

      <Rule className="my-8" />

      <WaitlistNext />

      <Rule className="my-8" />

      <WaitlistShare />
    </motion.div>
  );
}