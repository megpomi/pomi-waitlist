import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import { Loader2 } from "lucide-react";
import QuestionPanel from "@/components/waitlist/responses/QuestionPanel";
import StatTile from "@/components/waitlist/responses/StatTile";
import { SURVEY_STEPS } from "@/components/waitlist/surveySteps";

const YES_NO = [
  { value: true, label: "Yes, I'd like to" },
  { value: false, label: "Not for now" },
];
const WRITTEN_LIMIT = 50;

const shortDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      })
    : "";

// The counts for one question, worked out by the database rather than by
// loading every entry.
async function loadStep(step) {
  if (step.kind === "single") {
    const { rows } = await base44.entities.WaitlistSignup.aggregate({
      query: {},
      groupBy: step.field,
    });
    const counts = new Map(
      (rows || []).map((row) => [row[step.field] ?? "", row.count])
    );
    return {
      field: step.field,
      rows: step.options.map((option) => ({
        label: option.label,
        count: counts.get(option.value) || 0,
      })),
    };
  }

  if (step.kind === "multi") {
    const counts = await Promise.all(
      step.options.map((option) =>
        base44.entities.WaitlistSignup.count({ [step.field]: option.value })
      )
    );
    return {
      field: step.field,
      rows: step.options.map((option, index) => ({
        label: option.label,
        count: counts[index] || 0,
      })),
    };
  }

  if (step.kind === "yesno") {
    const [yes, no] = await Promise.all(
      YES_NO.map((choice) =>
        base44.entities.WaitlistSignup.count({ [step.field]: choice.value })
      )
    );
    return {
      field: step.field,
      rows: YES_NO.map((choice, index) => ({
        label: choice.label,
        count: index === 0 ? yes : no,
      })),
    };
  }

  const page = await base44.entities.WaitlistSignup.filter(
    { [step.field]: { $regex: ".+" } },
    { sort: "-updated_date", limit: WRITTEN_LIMIT }
  );
  return {
    field: step.field,
    rows: [],
    answers: (page.items || []).map((entry) => ({
      id: entry.id,
      text: entry[step.field],
      name: entry.first_name || entry.name || "Someone",
      place: entry.location || "",
      date: shortDate(entry.updated_date || entry.created_date),
    })),
    truncated: !!page.has_more,
  };
}

// What everyone told us in the questions after joining, for the Pomi team only.
export default function WaitlistResponses() {
  const [user, setUser] = useState(undefined);
  const [stats, setStats] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    base44.auth
      .me()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError("");
      try {
        const [total, answered, testers] = await Promise.all([
          base44.entities.WaitlistSignup.count(),
          base44.entities.WaitlistSignup.count({ survey_opt_in: true }),
          base44.entities.WaitlistSignup.count({ willing_to_test: true }),
        ]);
        const steps = await Promise.all(SURVEY_STEPS.map(loadStep));
        if (cancelled) return;
        setStats({ total, answered, testers });
        setResults(steps);
      } catch {
        if (!cancelled) setError("We couldn't load the answers just now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAdmin]);

  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-sm text-center">
          <h1 className="font-heading text-[24px] leading-tight">
            This page is for the Pomi team.
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            Sign in with an admin account to read the answers.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex text-[13px] text-primary underline decoration-1 underline-offset-4"
          >
            Back to Pomi
          </Link>
        </div>
      </div>
    );
  }

  const choiceSteps = SURVEY_STEPS.filter((step) => step.kind !== "text");
  const writtenSteps = SURVEY_STEPS.filter((step) => step.kind === "text");
  const byField = new Map(results.map((result) => [result.field, result]));

  return (
    <div className="min-h-screen bg-background px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Eyebrow className="text-primary">The questions</Eyebrow>
            <h1 className="mt-3 font-heading text-[30px] leading-[1.08] tracking-tight sm:text-[38px]">
              What people told us.
            </h1>
          </div>
          <Link
            to="/waitlist-report"
            className="mt-1 text-[13px] text-primary underline decoration-1 underline-offset-4"
          >
            The waitlist itself
          </Link>
        </div>

        <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
          Every answer given after joining, added up. Questions can be left
          blank, so the totals differ from one question to the next.
        </p>

        <Rule className="my-7" />

        {error ? (
          <p className="text-[13px] text-destructive">{error}</p>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : stats?.answered === 0 ? (
          <p className="py-12 text-center text-[14px] text-muted-foreground">
            No one has answered the questions yet.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatTile label="On the list" value={stats?.total} />
              <StatTile
                label="Started the questions"
                value={stats?.answered}
                note="Answered at least one, or are part way through"
              />
              <StatTile label="Would test Pomi" value={stats?.testers} />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {choiceSteps.map((step) => {
                const result = byField.get(step.field);
                if (!result) return null;
                return (
                  <QuestionPanel
                    key={step.field}
                    n={SURVEY_STEPS.indexOf(step) + 1}
                    title={step.title}
                    hint={step.hint}
                    rows={result.rows}
                    emptyText="No answers yet."
                  />
                );
              })}
            </div>

            <div className="mt-10 space-y-4">
              {writtenSteps.map((step) => {
                const result = byField.get(step.field);
                if (!result) return null;
                return (
                  <QuestionPanel
                    key={step.field}
                    n={SURVEY_STEPS.indexOf(step) + 1}
                    title={step.title}
                    rows={[]}
                    answers={result.answers}
                    truncated={result.truncated}
                    emptyText="No one has written an answer to this yet."
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}