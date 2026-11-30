import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Pomegranate from "@/components/alm/Pomegranate";
import { Eyebrow, Rule } from "@/components/alm/Primitives";

// The end of the flow: they are on the list, and there is somewhere to go next.
export default function WaitlistThanks() {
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
            You're on the list.
          </h1>
        </div>
        <Pomegranate size={72} className="hidden sm:block" />
      </div>

      <Rule className="my-8" />

      <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
        Thank you for your interest in Pomi. We'll write to you the moment it
        launches, and if you offered to answer our questions, we'll be in touch
        about those too.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/tour"
          className="inline-flex h-12 items-center justify-center rounded-[3px] bg-primary px-8 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
        >
          Take the tour
        </Link>
        <Link
          to="/"
          className="inline-flex h-12 items-center justify-center rounded-[3px] border border-foreground/25 px-8 font-heading text-[16px] tracking-wide text-foreground transition-colors hover:bg-secondary"
        >
          Back to the start
        </Link>
      </div>
    </motion.div>
  );
}