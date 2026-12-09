import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { donationTotals, utcMonthKey } from "@/lib/donations";

// Ad views are only ever written by the server (recordAdVisit), so the free-plan pot is built
// from rows the browser can read but not create: the figures are the app's own, not the caller's.
export default function useDonationTotals(user, subscriber) {
  const [adViews, setAdViews] = useState(null);

  useEffect(() => {
    if (subscriber !== false || !user?.id) return;
    let active = true;
    Promise.all([
      base44.entities.AdView.count({ user_id: user.id, month: utcMonthKey() }),
      base44.entities.AdView.count({ user_id: user.id }),
    ])
      .then(([thisMonth, allTime]) => {
        if (active) setAdViews({ thisMonth, allTime });
      })
      .catch(() => {
        if (active) setAdViews({ thisMonth: 0, allTime: 0 });
      });
    return () => {
      active = false;
    };
  }, [subscriber, user?.id]);

  return donationTotals(user, subscriber, adViews);
}