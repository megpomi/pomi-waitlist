import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MissionPillars from "@/components/mission/MissionPillars";
import MissionCauses from "@/components/mission/MissionCauses";
import MissionTracks from "@/components/mission/MissionTracks";
import PublicBand from "@/components/public/PublicBand";
import { CHARITY_OPTIONS } from "@/lib/charities";

// The mission text, shared by the signed-in Mission page and the public
// "Our mission" page, so both always say the same thing. On the public page
// each block becomes its own full-bleed band, so the page reads as a run of
// sections rather than one long column.

const STEPS = [
  {
    title: "Your activity generates revenue",
    body: `Pomi is free with ads, or ad-free with a subscription. Both earn the app revenue — every ad view and every subscription day counts.`,
  },
  {
    title: "A proportion of that revenue fills your donation fund",
    body: "A proportion of the revenue your activity generates is added to your personal donation fund. The rest keeps Pomi running.",
  },
  {
    title: "Your whole fund is donated to your causes",
    body: "All of your donation fund is donated, split equally between the causes you chose in your profile. Distributions to our partner organisations are made periodically, and you can change your causes at any time.",
  },
];

const PARTNER_NOTE =
  "Partner organisations and their websites are listed for information. Pomi is not affiliated with them beyond our donation distributions.";

function Block({ banded, tone = "paper", glow = false, children }) {
  if (!banded) return <>{children}</>;
  return (
    <PublicBand tone={tone} glow={glow}>
      {children}
    </PublicBand>
  );
}

export default function MissionContent({
  banded = false,
  tracksLast = false,
  beforeCauses = null,
}) {
  return (
    <>
      <Block banded={banded} glow>
        <section>
          <Eyebrow className="mb-3 text-primary">Our mission</Eyebrow>
          <h1 className="font-heading text-[32px] leading-[1.06] tracking-[-0.02em] sm:text-[42px]">
            Tracking should really be giving something back.
          </h1>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted-foreground">
            Health data is some of the most personal information there is, and it
            is usually collected for profit - Pomi's purpose is different. We've
            used similar apps and felt uncomfortable for years with the money going
            to sit in someone's bank account. Our founder had an idea for an
            inclusive health tracking app, one that would generate donations to
            accelerate women's health research and work for all stages of hormone
            journeys. Pomi's mission is to direct more funding to the seven causes
            given below, chosen to help not only women but all those who are facing
            similar impacts.
          </p>

          <MissionPillars className="mt-6" />
        </section>
      </Block>

      {banded ? null : <Rule className="my-6" />}

      {tracksLast ? null : (
        <Block banded={banded} tone="tint">
          <MissionTracks />
        </Block>
      )}

      {banded ? null : <Rule className="my-6" />}

      <Block banded={banded} tone={tracksLast ? "tint" : "paper"}>
        <section>
          <Eyebrow className="mb-4">How we donate</Eyebrow>
          <ol className="space-y-6">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-body text-[13px] font-semibold text-primary">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[18px] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Block>

      {banded ? null : <Rule className="my-7" />}

      {beforeCauses}

      <Block banded={banded} tone={tracksLast ? "paper" : "tint"}>
        {banded ? (
          <MissionCauses />
        ) : (
          <section>
            <Eyebrow className="mb-4">The causes we support</Eyebrow>
            <p className="mb-5 text-[13.5px] leading-relaxed text-muted-foreground">
              Each cause is delivered through more than one charitable
              organisation. Here is what they do and links to find out more
              information.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {CHARITY_OPTIONS.flatMap((cause) =>
                cause.partners.map((partner) => {
                  const Icon = cause.icon;
                  return (
                    <div
                      key={`${cause.value}-${partner.name}`}
                      className="flex flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-soft"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-heading text-[16px] leading-snug">
                            {partner.name}
                          </h3>
                          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                            {cause.label}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                        {partner.blurb}
                      </p>
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 font-heading text-[13.5px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
                      >
                        Visit website
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {banded ? (
          <p className="mt-8 text-[11.5px] leading-relaxed text-muted-foreground">
            {PARTNER_NOTE}
          </p>
        ) : null}
      </Block>

      {banded ? null : (
        <>
          <Rule className="my-7" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">
            {PARTNER_NOTE}
          </p>
        </>
      )}

      {tracksLast ? (
        <>
          {banded ? null : <Rule className="my-7" />}
          <Block banded={banded} tone="tint">
            <MissionTracks />
          </Block>
        </>
      ) : null}
    </>
  );
}