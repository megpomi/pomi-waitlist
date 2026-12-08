import React, { useState } from "react";
import { Mail, MessageCircle, MessageSquare, Copy, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const MESSAGE =
  "I've joined the Pomi waitlist: a kinder way to understand your cycle, with donations to women's health charities built in.";

const ROW =
  "flex w-full items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-left font-body text-[15px] font-medium text-foreground transition-colors hover:bg-secondary";

// The ways to pass the invite on: WhatsApp, email, a text message, or the link
// itself copied to the clipboard.
export default function ShareOptions({ open, onOpenChange }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/waitlist`;
  const invite = `${MESSAGE} ${url}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(invite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // No clipboard access: nothing to do.
    }
  };

  const links = [
    {
      label: "WhatsApp",
      icon: MessageCircle,
      href: `https://wa.me/?text=${encodeURIComponent(invite)}`,
    },
    {
      label: "Email",
      icon: Mail,
      href: `mailto:?subject=${encodeURIComponent(
        "Join me on the Pomi waitlist"
      )}&body=${encodeURIComponent(invite)}`,
    },
    {
      label: "Text message",
      icon: MessageSquare,
      href: `sms:?&body=${encodeURIComponent(invite)}`,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl border-border/80 bg-card p-6">
        <DialogHeader>
          <DialogTitle className="font-heading text-[22px] leading-snug tracking-[-0.01em]">
            Share the waitlist
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-2.5">
          {links.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              onClick={() => onOpenChange(false)}
              className={ROW}
            >
              <Icon className="h-[18px] w-[18px] shrink-0 text-primary" />
              {label}
            </a>
          ))}

          <button type="button" onClick={copy} className={ROW}>
            {copied ? (
              <Check className="h-[18px] w-[18px] shrink-0 text-primary" />
            ) : (
              <Copy className="h-[18px] w-[18px] shrink-0 text-primary" />
            )}
            {copied ? "Invite copied" : "Copy the invite"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}