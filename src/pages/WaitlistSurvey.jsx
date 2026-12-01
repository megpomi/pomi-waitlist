import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";
import WaitlistQuestions from "@/components/waitlist/WaitlistQuestions";

const EMPTY = {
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

// The optional questions, on their own page after joining. The answers are
// added to the waitlist entry saved in the previous step.
export default function WaitlistSurvey() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const form = state?.form;

  const [answers, setAnswers] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (!form?.email) return <Navigate to="/waitlist" replace />;

  const change = (field, value) =>
    setAnswers((prev) => ({ ...prev, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const response = await base44.functions.invoke("submitWaitlistSignup", {
        name: [form.first_name, form.last_name].filter(Boolean).join(" "),
        location: [form.city, form.country].filter(Boolean).join(", "),
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        city: form.city,
        country: form.country,
        news_opt_in: form.news_opt_in,
        survey_opt_in: true,
        ...answers,
      });
      if (response.data?.error) {
        setError(response.data.error);
        return;
      }
      setDone(true);
    } catch (e) {
      setError(
        e?.response?.data?.error ||
          "We couldn't save your answers. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        {done ? (
          <PublicBand glow>
            <Eyebrow className="text-primary">Thank you</Eyebrow>
            <h1 className="mt-3 font-heading text-[32px] leading-[1.05] tracking-tight sm:text-[40px]">
              Your answers are saved.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Thank you for helping shape Pomi before launch. We'll write to you
              the moment the app is ready.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-[3px] bg-primary px-8 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
            >
              Back to the start
            </Link>
          </PublicBand>
        ) : (
          <>
            <PublicBand>
              <WaitlistQuestions
                form={answers}
                onChange={change}
                onSubmit={submit}
                onSkip={() => navigate("/waitlist/confirmed", { state: { form } })}
                sending={sending}
                error={error}
              />

              <button
                type="button"
                onClick={() =>
                  navigate("/waitlist/confirmed", { state: { form } })
                }
                className="mt-8 text-[13px] text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary"
              >
                Back to your confirmation
              </button>
            </PublicBand>
          </>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}