import React from "react";

// A figure in the dashboard's opening row.
export default function StatTile({ label, value, note }) {
  return (
    <div className="border border-border bg-card p-4">
      <p className="font-heading text-[26px] leading-none">
        {value === undefined ? "—" : value}
      </p>
      <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
        {label}
      </p>
      {note ? (
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground/80">
          {note}
        </p>
      ) : null}
    </div>
  );
}