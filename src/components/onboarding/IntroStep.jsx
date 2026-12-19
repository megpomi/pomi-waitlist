import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import Pomegranate from "@/components/alm/Pomegranate";
import { AlmButton } from "@/components/alm/Primitives";
import LandingPillars from "@/components/landing/LandingPillars";
import LandingFaq from "@/components/landing/LandingFaq";
import LandingPhoto from "@/components/landing/LandingPhoto";
import GivingSection from "@/components/landing/GivingSection";

export default function IntroStep() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex flex-1 flex-col">
        <PublicBand glow width="tight">
          <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
            <motion.div
              layout
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="relative grid place-items-center rounded-full bg-pomegranate-50 p-5 ring-1 ring-pomegranate-100 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="mark-halo pointer-events-none absolute -inset-10 rounded-full blur-2xl"
              />
              {/* Sized in viewport units only: a percentage here would resolve
                  against a shrink-to-fit parent and collapse the mark. */}
              <Pomegranate
                className="hero-mark relative"
                size={revealed ? "min(22vh, 128px)" : "min(28vh, 168px)"}
              />
            </motion.div>

            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-full"
              >
                <h1 className="mt-8 font-heading text-[42px] leading-[1.03] tracking-[-0.02em] sm:text-[56px]">
                  Welcome to Pomi
                </h1>
                <p className="mx-auto mt-4 max-w-sm text-[16px] leading-relaxed text-muted-foreground">
                  Track your cycle, learn your patterns, and turn every day you
                  log into donations for the causes you choose.
                </p>
                <Link
                  to="/waitlist"
                  className="mt-6 inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
                >
                  Join the waitlist
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            )}

          </div>
        </PublicBand>

        <PublicBand tone="tint" width="narrow">
          <LandingPillars />

          <div className="mx-auto mt-8 w-full max-w-md">
            <div className="grid gap-3 sm:grid-cols-2">
              <AlmButton onClick={() => navigate("/waitlist")}>
                Join the waitlist
              </AlmButton>
              <Link
                to="/about"
                className="flex h-12 w-full items-center justify-center rounded-xl border border-pomegranate-200 bg-card px-6 font-body text-[15px] font-medium text-foreground shadow-soft transition-colors hover:text-pomegranate-700"
              >
                Our mission
              </Link>
            </div>
            <p className="mt-3 text-center text-[12.5px] leading-relaxed text-muted-foreground">
              One email at launch. No spam, ever.
            </p>
          </div>
        </PublicBand>

        <GivingSection />

        <LandingPhoto />

        <PublicBand width="narrow">
          <LandingFaq />
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}