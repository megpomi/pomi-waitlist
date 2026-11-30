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

      <main className="flex-1">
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