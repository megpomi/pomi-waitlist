import React from "react";
import { Mail } from "lucide-react";

const when = (value) =>
  value
    ? new Date(value).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

// One message from the contact form: who wrote, how to reach them, and what
// they said, kept in full rather than clipped.
export default function MessageCard({ message }) {
  return (
    <article className="border-b border-border/70 py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-heading text-[17px] leading-snug text-foreground">
          {message.name}
        </h2>
        <span className="text-[12px] text-muted-foreground">
          {when(message.created_date)}
        </span>
      </div>

      <a
        href={`mailto:${message.email}`}
        className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
      >
        <Mail className="h-3.5 w-3.5" />
        {message.email}
      </a>

      <p className="mt-3 whitespace-pre-wrap text-[14.5px] leading-[1.7] text-foreground">
        {message.message}
      </p>

      <a
        href={`mailto:${message.email}?subject=${encodeURIComponent(
          "Re: your message to Pomi"
        )}`}
        className="mt-3 inline-flex font-heading text-[13px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
      >
        Reply
      </a>
    </article>
  );
}