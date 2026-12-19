import React from "react";

// How the donation pot is filled, set as a deep berry plate so it reads as the
// heart of the page. It stays burgundy in both themes.
const STEPS = [
  {
    n: "01",
    title: "Where the money comes from",
    body: "20% of Pomi's revenue — from subscriptions and from the ads on the free plan — goes into the donation pot. The share is set before launch and published on this page, and it never comes from selling your data.",
  },
  {
    n: "02",
    title: "What your use does",
    body: "Logging doesn't earn money from your data. Your activity is what builds your pot, and you choose which causes it supports. The pot is split equally between them, and you can change your causes at any time.",
  },
  {
    n: "03",
    title: "How you'll know",
    body: "Your dashboard shows exactly what your own tracking has added. Every quarter we'll publish the total donated, who received it and the receipts. If we miss a quarter, you'll hear it from us first.",
  },
];

export default function GivingSection() {
  return (
    <section className="bg-pomegranate-900 px-5 py-16 text-pomegranate-50 sm:px-8 sm:py-24">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="font-heading text-[34px] leading-[1.05] tracking-[-0.02em] sm:text-[46px]">
          How giving will work, in plain numbers
        </h2>

        <ol className="mt-10 space-y-8 sm:mt-12 sm:space-y-9">
          {STEPS.map((step) => (
            <li key={step.n} className="grid grid-cols-[auto_1fr] gap-x-5">
              <span className="pt-1 font-body text-[13px] font-semibold tracking-[0.08em] text-gold">
                {step.n}
              </span>
              <div>
                <h3 className="text-[17px] font-semibold leading-snug sm:text-[19px]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pomegranate-50/80 sm:text-[16.5px]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 border-t border-pomegranate-50/20 pt-6 sm:mt-12">
          <p className="text-[14px] leading-relaxed text-pomegranate-50/70 sm:text-[15px]">
            Shortlisted cause areas: period poverty, endometriosis research, PMOS
            research, fertility care, trans aid, and support for survivors of
            sexual and domestic violence.
          </p>
        </div>
      </div>
    </section>
  );
}