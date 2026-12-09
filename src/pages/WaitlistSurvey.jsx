import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";
import WaitlistSurveyFlow from "@/components/waitlist/WaitlistSurveyFlow";
import { firstUnansweredIndex } from "@/components/waitlist/surveySteps";
import {
  forgetSurveyAnswers,
  recallSurveyAnswers,
  recallWaitlistForm,
  rememberSurveyAnswers,
} from "@/lib/waitlistDraft";
import { requestFormToken } from "@/lib/waitlistToken";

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

// The optional questions, on their own page after joining. Every answer is
// added to the waitlist entry as it is given, so leaving partway through keeps
// it, and coming back starts at the first question left open.
export default function WaitlistSurvey() {
  const { state } = useLocation();
  const navigate = useNavigate();
  // Read once: a fresh copy on every render would restart the background save
  // below each time the page redrew, firing a request per keystroke.
  const [form] = useState(() => state?.form || recallWaitlistForm());

  const [answers, setAnswers] = useState(() =>
    form?.email ? { ...EMPTY, ...recallSurveyAnswers(form.email) } : EMPTY
  );
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const latest = useRef(answers);
  const timer = useRef(null);

  // Kept on the device at once and sent to the entry a moment later, so an
  // answer survives closing the page in the middle of a question.
  const save = useCallback(
    (values) => {
      rememberSurveyAnswers(form.email, values);
      base44.functions
        .invoke("submitWaitlistSignup", {
          partial: true,
          email: form.email,
          first_name: form.first_name,
          last_name: form.last_name,
          city: form.city,
          country: form.country,
          news_opt_in: form.news_opt_in,
          survey_opt_in: true,
          ...values,
        })
        .catch(() => {
          // A background save never interrupts the questions.
        });
    },
    [form]
  );

  // Sends whatever is waiting to be saved right now.
  const flush = useCallback(() => {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    save(latest.current);
  }, [save]);

  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  if (!form?.email) return <Navigate to="/waitlist" replace />;

  const change = (field, value) => {
    const next = { ...answers, [field]: value };
    setAnswers(next);
    latest.current = next;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = null;
      save(next);
    }, 600);
  };

  const skip = () => {
    flush();
    navigate("/waitlist/confirmed", { state: { form } });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const formToken = await requestFormToken();
      if (!formToken) {
        setError("We couldn't save your answers. Please try again.");
        return;
      }
      const response = await base44.functions.invoke("submitWaitlistSignup", {
        form_token: formToken,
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
      forgetSurveyAnswers(form.email);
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
              className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700 sm:inline-flex sm:w-auto"
            >
              Back to the start
            </Link>
          </PublicBand>
        ) : (
          <>
            <PublicBand>
              <p className="mb-8 text-[14px] leading-relaxed text-muted-foreground">
                A few questions, all optional, only used to shape Pomi before
                launch.
              </p>

              <WaitlistSurveyFlow
                form={answers}
                onChange={change}
                onSubmit={submit}
                onSkip={skip}
                onStepChange={flush}
                initialIndex={firstUnansweredIndex(answers)}
                sending={sending}
                error={error}
              />
            </PublicBand>
          </>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}