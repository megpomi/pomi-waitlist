import React from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlmButton } from "@/components/alm/Primitives";

// Step one: who they are and how to reach them.
export default function WaitlistDetails({
  form,
  onChange,
  onSubmit,
  sending,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <Label htmlFor="waitlist-name">Your name</Label>
        <Input
          id="waitlist-name"
          value={form.name}
          onChange={(event) => onChange("name", event.target.value)}
          maxLength={80}
          required
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="waitlist-email">Your email</Label>
        <Input
          id="waitlist-email"
          type="email"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          maxLength={160}
          required
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="waitlist-location">Where are you?</Label>
        <Input
          id="waitlist-location"
          value={form.location}
          onChange={(event) => onChange("location", event.target.value)}
          placeholder="City, country"
          maxLength={120}
          required
          className="mt-1.5"
        />
      </div>

      {error ? <p className="text-[13px] text-destructive">{error}</p> : null}

      <AlmButton type="submit" disabled={sending}>
        {sending ? (
          <Loader2 className="mr-2 inline h-4 w-4 animate-spin" />
        ) : null}
        Join the waitlist
      </AlmButton>
    </form>
  );
}