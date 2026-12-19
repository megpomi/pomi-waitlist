import React from "react";
import { Link } from "react-router-dom";
import Pomegranate from "@/components/alm/Pomegranate";
import { cn } from "@/lib/utils";

// The Pomi lockup: the same pomegranate mark, set in a soft rounded tile so it
// reads clearly at small sizes, beside the wordmark in the app's serif.
const SIZES = {
  sm: { tile: 32, mark: 21, text: "text-[18px]" },
  md: { tile: 38, mark: 25, text: "text-[21px]" },
  lg: { tile: 52, mark: 34, text: "text-[27px]" },
};

export default function PomiLogo({
  size = "md",
  showWordmark = true,
  link = true,
  className = "",
}) {
  const s = SIZES[size] || SIZES.md;

  const content = (
    <>
      <span
        className="grid shrink-0 place-items-center rounded-[11px] bg-pomegranate-50 ring-1 ring-pomegranate-100"
        style={{ width: s.tile, height: s.tile }}
      >
        <Pomegranate size={s.mark} />
      </span>
      {showWordmark ? (
        <span
          className={cn(
            "font-heading italic leading-none tracking-[-0.01em] text-primary",
            s.text
          )}
        >
          Pomi
        </span>
      ) : null}
    </>
  );

  const classes = cn("inline-flex items-center gap-2.5", className);

  if (!link) return <span className={classes}>{content}</span>;

  return (
    <Link to="/" aria-label="Pomi home" className={classes}>
      {content}
    </Link>
  );
}