import React from "react";
import { Instagram } from "lucide-react";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";

// Where the journey continues while the app is still being built: the
// Instagram account, one tap away.
const INSTAGRAM_URL = "https://www.instagram.com/wearepomi";

export default function WaitlistInstagram() {
  return (
    <PublicBand className="border-t border-border">
      <div className="flex flex-col gap-6 rounded-2xl border border-pomegranate-100 bg-pomegranate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-md">
          <Eyebrow className="text-primary">Follow along</Eyebrow>
          <h2 className="mt-3 font-heading text-[22px] leading-snug tracking-[-0.01em] sm:text-[26px]">
            Come and say hello on Instagram
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
            We share how the app is coming together, the causes we're supporting
            and the day it launches, over at{" "}
            <span className="text-foreground">@wearepomi</span>.
          </p>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
        >
          <Instagram className="h-4 w-4" aria-hidden="true" />
          Follow @wearepomi
        </a>
      </div>
    </PublicBand>
  );
}