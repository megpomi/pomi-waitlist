import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import TourSection from "@/components/tour/TourSection";
import TourFrame from "@/components/tour/TourFrame";
import JourneyMock from "@/components/tour/mocks/JourneyMock";
import CausesMock from "@/components/tour/mocks/CausesMock";
import TodayMock from "@/components/tour/mocks/TodayMock";
import CalendarMock from "@/components/tour/mocks/CalendarMock";
import NewsMock from "@/components/tour/mocks/NewsMock";
import DonationsMock from "@/components/tour/mocks/DonationsMock";
import { Eyebrow } from "@/components/alm/Primitives";
import Pomegranate from "@/components/alm/Pomegranate";

// What Pomi looks like from the inside, for people who have not signed up yet.
// The plates are rebuilt in the app's own style, so nothing here shows a real
// person's log. Each stop sits on its own band, so the tour reads as a run of
// screens rather than one long list.
export default function Tour() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <PublicBand glow width="wide">
          <section className="flex items-start justify-between gap-10">
            <div>
              <Eyebrow className="mb-3 text-primary">The tour</Eyebrow>
              <h1 className="font-heading text-[30px] leading-[1.08] tracking-tight sm:text-[38px]">
                What Pomi looks like, screen by screen.
              </h1>
              <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">
                The setup that makes Pomi personal to you and your health journey,
                your day at a glance, the monthly view of your cycle to check back
                in, the relevant news stories and research articles selected for you,
                the donation fund you build to care for others by caring for
                yourself. Below, each one is shown with example entries, so you can
                see what the app holds and what it is before making your account.
              </p>
            </div>

            <span className="relative hidden shrink-0 place-items-center rounded-full bg-pomegranate-50 p-5 ring-1 ring-pomegranate-100 sm:grid">
              <span
                aria-hidden="true"
                className="mark-halo pointer-events-none absolute -inset-8 rounded-full blur-2xl"
              />
              <Pomegranate className="relative" size="clamp(120px, 18vw, 180px)" />
            </span>
          </section>
        </PublicBand>

        <PublicBand tone="tint" width="wide">
          <TourSection
            number="01"
            title="Your hormone journey"
            lede="Choose what you want Pomi to track."
            points={[
              "Set up Pomi to track your personal hormone changes.",
              "Update these at any point to keep Pomi with you.",
            ]}
          >
            <TourFrame label="Your hormone journey">
              <JourneyMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand width="wide">
          <TourSection
            number="02"
            title="Donate to your causes"
            lede="Choose where your donations go."
            flip
            points={[
              "Choose the areas of women and LGBTQ wellbeing that are the most relevant to you.",
              "Update these at any point to edit where your donations go.",
            ]}
          >
            <TourFrame label="Your causes">
              <CausesMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand tone="tint" width="wide">
          <TourSection
            number="03"
            title="Today"
            lede="Your day, in one place."
            points={[
              "Opens on today's date with your cycle day and phase if you track a cycle, plus the estimated fertile window.",
              "One tap to log flow, mood, sleep, symptoms and the lifestyle boxes you care about, or to write a line in the journal.",
              "The causes your donations support close the page, so you can see where the day goes.",
            ]}
          >
            <TourFrame label="Today">
              <TodayMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand width="wide">
          <TourSection
            number="04"
            title="Calendar"
            lede="Your history, at a glance."
            flip
            points={[
              "Every day you have logged, laid out by month, with period days marked, your fertile window shaded, the expected ovulation day ringed and predictions set apart.",
              "Tap any day to read or correct it, so a missed entry never becomes a wrong prediction.",
              "Cycle length, symptom patterns and period history build up quietly in the background, and you can import past periods from a screenshot.",
            ]}
          >
            <TourFrame label="Calendar">
              <CalendarMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand tone="tint" width="wide">
          <TourSection
            number="05"
            title="In the News"
            lede="Research and reporting, without the doomscroll."
            points={[
              "A short digest of stories from the causes you chose, refreshed daily.",
              "Each story is labelled with its cause and links out to the original publisher.",
              "Written by Pomi, so it stays inside the app instead of sending you to an endless feed.",
            ]}
          >
            <TourFrame label="In the News">
              <NewsMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand width="wide">
          <TourSection
            number="06"
            title="Your donations"
            lede="Where the money goes."
            flip
            points={[
              "A share of the revenue your activity generates is set aside in a personal pot.",
              "Your pot is split between the causes you picked, and you can change those at any time.",
              "Pomi shows the charities behind each cause, so you can read their work yourself.",
            ]}
          >
            <TourFrame label="Your donations">
              <DonationsMock />
            </TourFrame>
          </TourSection>
        </PublicBand>

        <PublicBand tone="ink">
          <section className="border border-border bg-card p-6 text-center text-foreground sm:p-8">
            <Eyebrow className="text-primary">If you're ready</Eyebrow>
            <h2 className="mt-2 font-heading text-[24px] leading-tight sm:text-[27px]">
              If you're ready then start with Pomi.
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              Free with ads, or ad-free with a subscription, and no card needed to
              begin.
            </p>
            <Link
              to="/waitlist"
              className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-xl bg-primary px-6 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700"
            >
              Start with Pomi
            </Link>
            <p className="mt-4 text-[12px] text-muted-foreground">
              Prefer the detail first?{" "}
              <Link
                to="/about"
                className="font-heading text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
              >
                Read our mission
              </Link>
              .
            </p>
          </section>
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}