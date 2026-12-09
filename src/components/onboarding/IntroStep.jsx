import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import Pomegranate from "@/components/alm/Pomegranate";
import { AlmButton } from "@/components/alm/Primitives";

export default function IntroStep() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const points = [
    "Our purpose is built on the simple idea that every cycle is powerful and should be used for further good.",
    "Your data powers personalised health insights.",
    "Tracking generates transparent donations made to charitable causes important to you.",
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex flex-1 flex-col">
        <PublicBand
          glow
          width="tight"
          className="flex flex-1 flex-col justify-center"
        >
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
                  As in the pomegranate - Symbolic of health, abundance and
                  natural cycles.
                </p>
              </motion.div>
            )}

            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="w-full"
              >
                <ul className="mx-auto mt-9 max-w-sm space-y-4 text-left text-[15px] leading-relaxed">
                  {points.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="mx-auto mt-10 w-full max-w-xs">
                  <AlmButton onClick={() => navigate("/about")}>
                    Learn more
                  </AlmButton>
                  <Link
                    to="/waitlist"
                    className="mt-3 flex h-12 w-full items-center justify-center rounded-xl border border-pomegranate-100 bg-pomegranate-50 px-6 font-body text-[15px] font-medium text-primary shadow-soft transition-colors hover:text-pomegranate-700"
                  >
                    Join the waitlist
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}