import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import PublicBand from "@/components/public/PublicBand";
import { Eyebrow } from "@/components/alm/Primitives";

const BUTTON =
  "mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-body text-[15px] font-medium text-primary-foreground shadow-glow transition-colors hover:bg-pomegranate-700";

// Where the confirmation link in the email lands. The link is the proof that the
// address is theirs, so this is the moment their place is locked in.
export default function WaitlistConfirm() {
  const [status, setStatus] = useState("checking");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token") || "";
    if (!token) {
      setStatus("error");
      setMessage("That link is missing its code. Please use the link in the email we sent you.");
      return;
    }

    base44.functions
      .invoke("confirmWaitlistSignup", { token })
      .then((response) => {
        if (response.data?.error) {
          setStatus("error");
          setMessage(response.data.error);
          return;
        }
        setStatus("done");
      })
      .catch((e) => {
        setStatus("error");
        setMessage(
          e?.response?.data?.error ||
            "We couldn't confirm your place. Please try the link in your email again."
        );
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <PublicBand glow>
          {status === "checking" ? (
            <p className="text-[15px] text-muted-foreground">Confirming your email…</p>
          ) : null}

          {status === "done" ? (
            <>
              <Eyebrow className="text-primary">The waitlist</Eyebrow>
              <h1 className="mt-3 font-heading text-[34px] leading-[1.05] tracking-tight sm:text-[44px]">
                Your place is confirmed.
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Thank you for confirming your email. A welcome note is on its way,
                and you'll be among the first to hear when Pomi is ready.
              </p>
              <Link to="/" className={BUTTON}>
                Back to Pomi
              </Link>
            </>
          ) : null}

          {status === "error" ? (
            <>
              <Eyebrow className="text-primary">The waitlist</Eyebrow>
              <h1 className="mt-3 font-heading text-[30px] leading-[1.1] tracking-tight sm:text-[38px]">
                We couldn't confirm that link.
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                {message}
              </p>
              <Link to="/waitlist" className={BUTTON}>
                Join the waitlist
              </Link>
            </>
          ) : null}
        </PublicBand>
      </main>

      <PublicFooter />
    </div>
  );
}