import React from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlmButton } from "@/components/alm/Primitives";

// Step one: who they are and how to reach them. Only the first name and the
// email are needed to join; the rest is a help to the team.
export default function WaitlistDetails({
  form,
  onChange,
  onSubmit,
  sending,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="waitlist-first-name">First name</Label>
          <Input
            id="waitlist-first-name"
            value={form.first_name}
            onChange={(event) => onChange("first_name", event.target.value)}
            maxLength={60}
            autoComplete="given-name"
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="waitlist-last-name">Last name</Label>
          <Input
            id="waitlist-last-name"
            value={form.last_name}
            onChange={(event) => onChange("last_name", event.target.value)}
            maxLength={60}
            autoComplete="family-name"
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="waitlist-email">Your email</Label>
        <Input
          id="waitlist-email"
          type="email"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          maxLength={160}
          autoComplete="email"
          required
          className="mt-1.5"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="waitlist-city">City</Label>
          <Input
            id="waitlist-city"
            value={form.city}
            onChange={(event) => onChange("city", event.target.value)}
            maxLength={80}
            autoComplete="address-level2"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="waitlist-country">Country</Label>
          <Input
            id="waitlist-country"
            value={form.country}
            onChange={(event) => onChange("country", event.target.value)}
            maxLength={80}
            autoComplete="country-name"
            className="mt-1.5"
          />
        </div>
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