import React, { useState } from "react";
import { Eyebrow } from "@/components/alm/Primitives";

const MESSAGE =
  "I've joined the Pomi waitlist: a kinder way to understand your cycle, with donations to women's health charities built in.";

// Invite a friend: the phone's own share sheet where there is one, otherwise
// the invite is copied to the clipboard.
export default function WaitlistShare() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/waitlist`;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Pomi", text: MESSAGE, url });
      } catch {
        // Closed the share sheet: nothing to do.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(`${MESSAGE} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // No clipboard access: the button simply does nothing.
    }
  };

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
        onClick={share}
        className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
      >
        {copied ? "Invite copied" : "Share the waitlist"}
      </button>

      <p className="mt-4 text-[12px] text-muted-foreground">
        One email when it's your turn. Nothing noisy in between.
      </p>
    </section>
  );
}