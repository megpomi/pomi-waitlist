import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FAQ_ITEMS } from "./faqItems";

// A hairline list of questions that opens one at a time, the way the rest of the
// public pages let a visitor read at their own pace.
export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      <p className="eyebrow text-primary">FAQ</p>
      <h2 className="mt-3 font-heading text-[38px] leading-[1.02] tracking-[-0.02em] sm:text-[48px]">
        Your <span className="italic text-primary">questions</span>. The{" "}
        <span className="italic text-primary">answers</span>.
      </h2>

      <div className="mt-9 border-b border-border/80">
        {FAQ_ITEMS.map((item, index) => {
          const open = openIndex === index;
          return (
            <div key={item.question} className="border-t border-border/80">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
                >
                  <span className="text-[17px] font-medium leading-snug text-foreground sm:text-[19px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                      open && "rotate-180 text-primary"
                    )}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="answer"
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 pr-6 text-[14.5px] leading-relaxed text-muted-foreground sm:pr-10">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-[13.5px] leading-relaxed text-muted-foreground">
        Still curious?{" "}
        <Link
          to="/about"
          className="font-medium text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
        >
          Learn more
        </Link>
      </p>
    </div>
  );
}