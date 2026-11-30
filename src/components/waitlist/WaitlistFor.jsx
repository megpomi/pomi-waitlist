import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

// Who the app is for, in the words used on the original landing page.
export default function WaitlistFor() {
  return (
    <section>
      <Eyebrow className="text-primary">Who it's for</Eyebrow>
      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
        Pomi is for wellness-focused adults who want a more thoughtful, informed
        approach to their wellbeing. If you like understanding your own patterns
        and want gentle support reading them, you'll feel at home here.
      </p>
    </section>
  );
}