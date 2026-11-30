import React from "react";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";

// Pomi is not open yet: the answers are the end of the flow, and the way
// forward is the waitlist rather than an account.
const WAITLIST_URL = "https://megan-8ogrleid.scoreapp.com";

export default function WaitlistStep() {
  return (
    <div className="min-h-screen bg-background px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="mx-auto w-full max-w-xl"
      >
        <span className="font-heading text-[24px] italic leading-none text-primary">
          Pomi
        </span>
        <div className="mt-3 h-[4px] border-y border-foreground" />

        <div className="mt-10">
          <div className="flex items-center justify-between gap-6">
            <h1 className="font-heading text-[40px] leading-[1.05] tracking-tight sm:text-[56px]">
              Join the waitlist
            </h1>
            <Pomegranate size="clamp(84px, 22vw, 132px)" />
          </div>
          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Thank you for your interest in Pomi. The product is in the final
            stages of development. Join the waitlist to learn when Pomi
            launches.
          </p>
        </div>

        <a
          href={WAITLIST_URL}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-[3px] bg-primary px-8 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors duration-200 hover:bg-pomegranate-700 active:scale-[0.99]"
        >
          Join the waitlist
        </a>
      </motion.div>
    </div>
  );
}