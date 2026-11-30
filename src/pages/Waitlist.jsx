import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { Rule } from "@/components/alm/Primitives";
import WaitlistIntro from "@/components/waitlist/WaitlistIntro";
import WaitlistDetails from "@/components/waitlist/WaitlistDetails";
import WaitlistQuestions from "@/components/waitlist/WaitlistQuestions";
import WaitlistThanks from "@/components/waitlist/WaitlistThanks";
import WaitlistGives from "@/components/waitlist/WaitlistGives";
import WaitlistFor from "@/components/waitlist/WaitlistFor";
import WaitlistSteps from "@/components/waitlist/WaitlistSteps";
import WaitlistClosing from "@/components/waitlist/WaitlistClosing";

const EMPTY = {
  name: "",
  email: "",
  location: "",
  news_opt_in: true,
  survey_opt_in: true,
  life_stage: "",
  help_with: "",
  hardest_now: "",
  excited_features: [],
  currently_tracking: "",
  priorities: [],
  causes: [],
  willing_to_test: null,
  feedback: "",
  launch_wishes: "",
  founder_note: "",
};

export default function Waitlist() {
  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState("details");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const change = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async (includeAnswers) => {
    setError("");
    setSending(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        location: form.location,
        news_opt_in: form.news_opt_in,
        survey_opt_in: includeAnswers,
      };
      if (includeAnswers) {
        payload.life_stage = form.life_stage;
        payload.help_with = form.help_with;
        payload.hardest_now = form.hardest_now;
        payload.excited_features = form.excited_features;
        payload.currently_tracking = form.currently_tracking;
        payload.priorities = form.priorities;
        payload.causes = form.causes;
        payload.willing_to_test = form.willing_to_test;
        payload.feedback = form.feedback;
        payload.launch_wishes = form.launch_wishes;
        payload.founder_note = form.founder_note;
      }
      const response = await base44.functions.invoke(
        "submitWaitlistSignup",
        payload
      );
      if (response.data?.error) {
        setError(response.data.error);
        return;
      }
      setStep("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(
        e?.response?.data?.error ||
          "We couldn't add you to the waitlist. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  const handleDetails = (event) => {
    event.preventDefault();
    setError("");
    if (form.survey_opt_in) {
      setStep("questions");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    submit(false);
  };

  const handleQuestions = (event) => {
    event.preventDefault();
    submit(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <WaitlistIntro />

        <Rule className="my-8" />

        <section id="join" className="scroll-mt-8">
          {step === "done" ? (
            <WaitlistThanks />
          ) : (
            <>
              <h2 className="font-heading text-[26px] leading-tight sm:text-[30px]">
                Join the waitlist
              </h2>
              {step === "details" ? (
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted-foreground">
                  Free. Register in under a minute. One email when it's ready.
                </p>
              ) : null}

              <div className="mt-6">
                {step === "details" ? (
                  <WaitlistDetails
                    form={form}
                    onChange={change}
                    onSubmit={handleDetails}
                    sending={sending}
                    error={error}
                  />
                ) : (
                  <WaitlistQuestions
                    form={form}
                    onChange={change}
                    onSubmit={handleQuestions}
                    onSkip={() => submit(false)}
                    sending={sending}
                    error={error}
                  />
                )}
              </div>

              {step === "questions" ? (
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="mt-6 text-[13px] text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary"
                >
                  Back to your details
                </button>
              ) : null}
            </>
          )}
        </section>

        <Rule className="my-10" />

        <WaitlistGives />

        <Rule className="my-10" />

        <WaitlistFor />

        <Rule className="my-10" />

        <WaitlistSteps />

        <Rule className="my-10" />

        <WaitlistClosing />
      </main>

      <PublicFooter />
    </div>
  );
}