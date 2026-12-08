import React, { useState } from "react";
import { Eyebrow } from "@/components/alm/Primitives";
import ShareOptions from "@/components/waitlist/ShareOptions";

// Invite a friend: opens the ways to send it on (WhatsApp, email, text) or to
// copy the link.
export default function WaitlistShare() {
  const [open, setOpen] = useState(false);

  return (
    <section className="text-center">
      <Eyebrow className="text-primary">Pass it on</Eyebrow>

      <h2 className="mt-4 font-heading text-[26px] leading-tight tracking-[-0.015em] sm:text-[32px]">
        Know someone who'd love this too?
      </h2>

      <p className="mx-auto mt-3 max-w-sm text-[14.5px] leading-relaxed text-muted-foreground">
        Share the waitlist with a friend who cares about their wellbeing. Early
        spots are easy to pass along.
      </p>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
      >
        Share the waitlist
      </button>

      <p className="mt-4 text-[12px] text-muted-foreground">
        One email when it's your turn. Nothing noisy in between.
      </p>

      <ShareOptions open={open} onOpenChange={setOpen} />
    </section>
  );
}