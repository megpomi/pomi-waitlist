import React from "react";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";
import WaitlistNext from "@/components/waitlist/WaitlistNext";
import WaitlistShare from "@/components/waitlist/WaitlistShare";

// Shown the moment they join: they are in, and there is an optional next step.
export default function WaitlistThanks({ email, onAnswerQuestions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <PublicBand glow>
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
            <span className="text-foreground">{email}</span>. Click the link in
            the email we just sent to confirm it.
          </p>
        ) : null}
      </PublicBand>

      <PublicBand tone="tint">
        <div className="max-w-md">
          <h2 className="font-heading text-[19px] leading-snug sm:text-[21px]">
            Would you like to help in the development of Pomi by answering a few
            questions?
          </h2>
          <button
            type="button"
            onClick={onAnswerQuestions}
            className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-primary px-10 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
          >
            Answer the questions
          </button>
        </div>
      </PublicBand>

      <PublicBand>
        <WaitlistNext />
      </PublicBand>

      <PublicBand tone="tint">
        <WaitlistShare />
      </PublicBand>
    </motion.div>
  );
}