import React from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import WaitlistThanks from "@/components/waitlist/WaitlistThanks";

// Where someone lands the moment they join. Visiting it without a fresh signup
// sends them back to the form.
export default function WaitlistConfirmed() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const form = state?.form;

  if (!form?.email) return <Navigate to="/waitlist" replace />;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <WaitlistThanks
          email={form.email}
          onAnswerQuestions={() =>
            navigate("/waitlist/survey", { state: { form } })
          }
        />
      </main>

      <PublicFooter />
    </div>
  );
}