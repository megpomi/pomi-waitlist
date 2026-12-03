import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

// One stop of the tour: what the screen is for, beside a picture of it.
export default function TourSection({
  number,
  title,
  lede,
  points = [],
  flip = false,
  children,
}) {
  return (
    <section className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-8">
      <div className={flip ? "sm:order-2" : ""}>
        <Eyebrow className="mb-2 text-primary">
          {number} · {title}
        </Eyebrow>
        <h2 className="font-heading text-[24px] leading-tight tracking-[-0.015em] sm:text-[28px]">
          {lede}
        </h2>
        <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-muted-foreground">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={flip ? "sm:order-1" : ""}>{children}</div>
    </section>
  );
}