import React from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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

      <div className="space-y-3 border-t border-border pt-5">
        <div className="flex items-start gap-3">
          <Checkbox
            id="waitlist-news"
            checked={form.news_opt_in}
            onCheckedChange={(checked) => onChange("news_opt_in", checked === true)}
            className="mt-0.5"
          />
          <Label
            htmlFor="waitlist-news"
            className="text-[13.5px] font-normal leading-relaxed text-foreground"
          >
            Email me when Pomi launches. Nothing else, and you can ask us to
            remove you at any time.
          </Label>
        </div>

        <div className="flex items-start gap-3">
          <Checkbox
            id="waitlist-survey"
            checked={form.survey_opt_in}
            onCheckedChange={(checked) =>
              onChange("survey_opt_in", checked === true)
            }
            className="mt-0.5"
          />
          <Label
            htmlFor="waitlist-survey"
            className="text-[13.5px] font-normal leading-relaxed text-foreground"
          >
            I'm happy to answer a few questions to help shape Pomi before launch.
          </Label>
        </div>
      </div>

      {error ? <p className="text-[13px] text-destructive">{error}</p> : null}

      <AlmButton type="submit" disabled={sending}>
        {sending ? (
          <Loader2 className="mr-2 inline h-4 w-4 animate-spin" />
        ) : null}
        {form.survey_opt_in ? "Continue to the questions" : "Join the waitlist"}
      </AlmButton>
    </form>
  );
}