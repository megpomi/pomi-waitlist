import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Search } from "lucide-react";
import WaitlistEntry from "@/components/waitlist/WaitlistEntry";

const PAGE_SIZE = 40;

// Everything the waitlist has collected, for the Pomi team only.
export default function WaitlistReport() {
  const [user, setUser] = useState(undefined);
  const [entries, setEntries] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [stats, setStats] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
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
        const page = await base44.entities.WaitlistSignup.filter(
          search ? { email: { $regex: search } } : {},
          { sort: "-created_date", limit: PAGE_SIZE }
        );
        if (cancelled) return;
        setEntries(page.items);
        setCursor(page.next_cursor);
        setHasMore(!!page.has_more);
      } catch (e) {
        if (!cancelled) setError("We couldn't load the waitlist just now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAdmin, search]);

  useEffect(() => {
    if (!isAdmin) return;
    Promise.all([
      base44.entities.WaitlistSignup.count(),
      base44.entities.WaitlistSignup.count({ survey_opt_in: true }),
      base44.entities.WaitlistSignup.count({ willing_to_test: true }),
      base44.entities.WaitlistSignup.count({ news_opt_in: true }),
    ])
      .then(([total, answered, testers, news]) =>
        setStats({ total, answered, testers, news })
      )
      .catch(() => setStats(null));
  }, [isAdmin]);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const page = await base44.entities.WaitlistSignup.filter(
        search ? { email: { $regex: search } } : {},
        { sort: "-created_date", limit: PAGE_SIZE, cursor }
      );
      setEntries((prev) => [...prev, ...page.items]);
      setCursor(page.next_cursor);
      setHasMore(!!page.has_more);
    } finally {
      setLoadingMore(false);
    }
  };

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
            Sign in with an admin account to read the waitlist.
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

  const figures = [
    ["On the list", stats?.total],
    ["Answered questions", stats?.answered],
    ["Will test Pomi", stats?.testers],
    ["Want launch news", stats?.news],
  ];

  return (
    <div className="min-h-screen bg-background px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Eyebrow className="text-primary">The waitlist</Eyebrow>
            <h1 className="mt-3 font-heading text-[30px] leading-[1.08] tracking-tight sm:text-[38px]">
              Everyone waiting for Pomi.
            </h1>
          </div>
          <Link
            to="/waitlist-responses"
            className="mt-1 text-[13px] text-primary underline decoration-1 underline-offset-4"
          >
            What the answers add up to
          </Link>
        </div>
        <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
          First and last names, emails, cities and countries, plus the answers
          of everyone who offered to help shape the final stages.
        </p>

        <Rule className="my-7" />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {figures.map(([label, value]) => (
            <div key={label} className="border border-border bg-card p-4">
              <p className="font-heading text-[26px] leading-none">
                {value === undefined ? "—" : value}
              </p>
              <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSearch(searchInput.trim().toLowerCase());
          }}
          className="mt-6 flex gap-2"
        >
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Find someone by email"
            className="max-w-xs"
          />
          <Button type="submit" variant="outline" className="gap-2">
            <Search className="h-4 w-4" />
            Search
          </Button>
          {search ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setSearch("");
                setSearchInput("");
              }}
            >
              Clear
            </Button>
          ) : null}
        </form>

        <Rule className="my-6" />

        {error ? (
          <p className="text-[13px] text-destructive">{error}</p>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : entries.length === 0 ? (
          <p className="py-12 text-center text-[14px] text-muted-foreground">
            {search ? "No one matches that email." : "No one has joined yet."}
          </p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <WaitlistEntry key={entry.id} entry={entry} />
            ))}
          </div>
        )}

        {hasMore ? (
          <div className="mt-6 flex justify-center">
            <Button
              variant="outline"
              onClick={loadMore}
              disabled={loadingMore}
              className="gap-2"
            >
              {loadingMore ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Load more
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}