import React from "react";
import DonationCauses from "@/components/donations/DonationCauses";
import { currencyOf, formatMoney } from "@/lib/currency";
import useIsSubscriber from "@/hooks/use-is-subscriber";
import useDonationTotals from "@/hooks/use-donation-totals";
import { Eyebrow } from "@/components/alm/Primitives";

export default function DonationTracker({ user }) {
  const money = (value) => formatMoney(value, currencyOf(user));
  const subscriber = useIsSubscriber();
  const totals = useDonationTotals(user, subscriber);
  const subscribed = totals.mode === "subscription";

  const countLabel = (count) =>
    subscribed
      ? `${count} ${count === 1 ? "day" : "days"} subscribed`
      : `${count} ${count === 1 ? "ad view" : "ad views"}`;

  return (
    <section>
      <Eyebrow>Your contribution</Eyebrow>
      <p className="mt-2 max-w-md text-[14px] leading-relaxed text-muted-foreground">
        Track the growth of your donation pot. Everything in it is split equally
        between your chosen causes.
      </p>

      <div className="mt-5 grid grid-cols-2 divide-x divide-border border-y border-border">
        <div className="py-4 pr-4">
          <p className="eyebrow text-muted-foreground">This month</p>
          <p className="mt-2 font-heading text-[30px] leading-none text-primary">
            {money(totals.thisMonth)}
          </p>
          <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
            {countLabel(totals.thisMonthCount)}
          </p>
        </div>
        <div className="py-4 pl-4">
          <p className="eyebrow text-muted-foreground">All time</p>
          <p className="mt-2 font-heading text-[30px] leading-none">
            {money(totals.allTime)}
          </p>
          <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
            {countLabel(totals.allTimeCount)}
          </p>
        </div>
      </div>

      <DonationCauses user={user} pot={totals.allTime} />

      {!subscribed && (
        <p className="mt-4 text-[12px] italic leading-relaxed text-muted-foreground">
          Go ad-free to grow your pot faster.
        </p>
      )}
    </section>
  );
}