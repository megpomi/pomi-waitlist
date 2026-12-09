import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import WaitlistIntro from "@/components/waitlist/WaitlistIntro";
import WaitlistDetails from "@/components/waitlist/WaitlistDetails";
import WaitlistGives from "@/components/waitlist/WaitlistGives";
import WaitlistSteps from "@/components/waitlist/WaitlistSteps";
import WaitlistShare from "@/components/waitlist/WaitlistShare";
import { rememberWaitlistForm } from "@/lib/waitlistDraft";
import { requestFormToken } from "@/lib/waitlistToken";

const EMPTY = {
  first_name: "",
  last_name: "",
  email: "",
  city: "",
  country: "",
  news_opt_in: true,
};

export default function Waitlist() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const formToken = await requestFormToken();
      if (!formToken) {
        setError("We couldn't start your signup. Please try again.");
        return;
      }
      const response = await base44.functions.invoke("submitWaitlistSignup", {
        form_token: formToken,
        // The joined name and place are sent as well, so the entry still reads
        // the same wherever the full name is shown.
        name: [form.first_name, form.last_name].filter(Boolean).join(" "),
        location: [form.city, form.country].filter(Boolean).join(", "),
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        city: form.city,
        country: form.country,
        news_opt_in: form.news_opt_in,
        survey_opt_in: false,
      });
      if (response.data?.error) {
        setError(response.data.error);
        return;
      }
      // Remembered on the device so the questions can be picked up later.
      rememberWaitlistForm(form);
      navigate("/waitlist/confirmed", { state: { form } });
    } catch (e) {
      setError(
        e?.response?.data?.error ||
          "We couldn't add you to the waitlist. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <PublicBand glow>
          <WaitlistIntro />
        </PublicBand>

        <PublicBand tone="tint">
          <WaitlistGives />
        </PublicBand>

        <PublicBand>
          <WaitlistSteps />
        </PublicBand>

        <PublicBand tone="tint" id="join" className="scroll-mt-8">
          <h2 className="font-heading text-[26px] leading-tight sm:text-[30px]">
            Join the waitlist
          </h2>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted-foreground">
            Free. Register in under a minute. One email when it's ready.
          </p>

          <div className="mt-6">
            <WaitlistDetails
              form={form}
              onChange={change}
              onSubmit={submit}
              sending={sending}
              error={error}
            />
          </div>
        </PublicBand>

        <PublicBand>
          <WaitlistShare />
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}