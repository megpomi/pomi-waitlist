import React from "react";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";
import WaitlistNext from "@/components/waitlist/WaitlistNext";
import WaitlistShare from "@/components/waitlist/WaitlistShare";
import WaitlistInstagram from "@/components/waitlist/WaitlistInstagram";
import TourInvite from "@/components/public/TourInvite";

// Shown the moment they join: they are in, and there is an optional next step.
export default function WaitlistThanks({ email, onAnswerQuestions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <PublicBand glow>
        <div className="flex items-start justify-between gap-10">
          <div className="max-w-lg">
            <Eyebrow className="text-primary">The POMI waitlist</Eyebrow>
            <h1 className="mt-4 font-heading text-[36px] leading-[1.04] tracking-[-0.02em] sm:text-[48px]">
              You're in.
            </h1>

            <p className="mt-5 text-[15.5px] leading-relaxed text-muted-foreground">
              Congratulations! You've joined the Pomi waitlist, so you'll be among
              the first to hear when the app is ready. Thanks for wanting a kinder
              way to understand hormone changes. We can't wait for you to start
              using our app.
            </p>

            {email ? (
              <p className="mt-3 text-[13px] text-muted-foreground">
                We've saved your spot against{" "}
                <span className="text-foreground">{email}</span>.
              </p>
            ) : null}
          </div>
          <span className="relative hidden shrink-0 place-items-center rounded-full bg-pomegranate-50 p-5 ring-1 ring-pomegranate-100 sm:grid">
            <span
              aria-hidden="true"
              className="mark-halo pointer-events-none absolute -inset-8 rounded-full blur-2xl"
            />
            <Pomegranate className="relative" size="clamp(120px, 18vw, 180px)" />
          </span>
        </div>
      </PublicBand>

      <WaitlistInstagram />

      <PublicBand tone="tint">
        <div className="max-w-md">
          <h2 className="font-heading text-[22px] leading-snug tracking-[-0.01em] sm:text-[26px]">
            Would you like to help in the development of Pomi by answering a few
            questions?
          </h2>
          <button
            type="button"
            onClick={onAnswerQuestions}
            className="mt-5 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
          >
            Answer the questions
          </button>
        </div>
      </PublicBand>

      <TourInvite className="border-t border-border" />

      <PublicBand>
        <WaitlistNext />
      </PublicBand>

      <PublicBand tone="tint">
        <WaitlistShare />
      </PublicBand>
    </motion.div>
  );
}