import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";
import PomiLogo from "@/components/alm/PomiLogo";

// Pomi is not open yet: the answers are the end of the flow, and the way
// forward is the waitlist rather than an account.

export default function WaitlistStep() {
  return (
    <div className="min-h-screen bg-background px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="mx-auto w-full max-w-xl"
      >
        <div className="flex items-center justify-between">
          <PomiLogo size="sm" />
          <span className="text-[12.5px] font-medium text-muted-foreground">
            Step 3 of 3
          </span>
        </div>
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-full rounded-full bg-primary" />
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between gap-6">
            <h1 className="font-heading text-[40px] leading-[1.05] tracking-[-0.02em] sm:text-[54px]">
              Join the waitlist
            </h1>
            <span className="relative grid shrink-0 place-items-center rounded-full bg-pomegranate-50 p-3 ring-1 ring-pomegranate-100">
              <span
                aria-hidden="true"
                className="mark-halo pointer-events-none absolute -inset-6 rounded-full blur-2xl"
              />
              <Pomegranate className="relative" size="clamp(64px, 18vw, 104px)" />
            </span>
          </div>
          <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-muted-foreground">
            Thank you for your interest in Pomi. The product is in the final
            stages of development. Join the waitlist to learn when Pomi
            launches.
          </p>
        </div>

        <Link
          to="/waitlist"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors duration-200 hover:bg-pomegranate-700 active:scale-[0.99]"
        >
          Join the waitlist
        </Link>
      </motion.div>
    </div>
  );
}