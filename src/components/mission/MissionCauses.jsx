import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";
import { CHARITY_OPTIONS } from "@/lib/charities";

// The public "Our mission" page lists the seven causes rather than every
// partner organisation: one box per cause, carrying the cause's mark, with the
// partner organisations kept as plain links inside it.
export default function MissionCauses() {
  return (
    <section>
      <Eyebrow className="mb-4">The causes we support</Eyebrow>
      <p className="mb-5 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
        Seven causes, each delivered through partner organisations. Here is what
        each one covers, and who does the work on the ground.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {CHARITY_OPTIONS.map((cause) => {
          const Icon = cause.icon;
          return (
            <div
              key={cause.value}
              className="flex flex-col border border-border bg-card p-5"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-border bg-secondary text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-[16px] leading-snug">
                  {cause.label}
                </h3>
              </div>
              <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                {cause.summary}
              </p>
              <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">
                {cause.partners.map((partner, index) => (
                  <React.Fragment key={partner.name}>
                    {index > 0 ? " · " : null}
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-1 underline-offset-2 transition-colors hover:text-primary"
                    >
                      {partner.name}
                    </a>
                  </React.Fragment>
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}