import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import { Loader2, Search } from "lucide-react";
import MessageCard from "@/components/messages/MessageCard";

const PAGE = 25;

// What people send through the contact form, newest first, for the Pomi team.
export default function ContactMessages() {
  const [user, setUser] = useState(undefined);
  const [messages, setMessages] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    base44.auth
      .me()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  // Typing settles before the database is asked, so each keystroke is not a query.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError("");
      try {
        const filter = search
          ? {
              $or: [
                { name: { $regex: search } },
                { email: { $regex: search } },
                { message: { $regex: search } },
              ],
            }
          : {};
        const [page, count] = await Promise.all([
          base44.entities.ContactMessage.filter(filter, {
            sort: "-created_date",
            limit: PAGE,
          }),
          base44.entities.ContactMessage.count(),
        ]);
        if (cancelled) return;
        setMessages(page.items || []);
        setCursor(page.next_cursor || null);
        setHasMore(!!page.has_more);
        setTotal(count);
      } catch {
        if (!cancelled) setError("We couldn't load the messages just now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAdmin, search]);

  const loadMore = async () => {
    if (!cursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const filter = search
        ? {
            $or: [
              { name: { $regex: search } },
              { email: { $regex: search } },
              { message: { $regex: search } },
            ],
          }
        : {};
      const page = await base44.entities.ContactMessage.filter(filter, {
        sort: "-created_date",
        limit: PAGE,
        cursor,
      });
      setMessages((current) => [...current, ...(page.items || [])]);
      setCursor(page.next_cursor || null);
      setHasMore(!!page.has_more);
    } catch {
      setError("We couldn't load more messages just now.");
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
            Sign in with an admin account to read the messages.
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

  return (
    <div className="min-h-screen bg-background px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Eyebrow className="text-primary">The contact form</Eyebrow>
            <h1 className="mt-3 font-heading text-[30px] leading-[1.08] tracking-tight sm:text-[38px]">
              Messages to the team.
            </h1>
          </div>
          <Link
            to="/waitlist-responses"
            className="mt-1 text-[13px] text-primary underline decoration-1 underline-offset-4"
          >
            The waitlist questions
          </Link>
        </div>

        <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
          Everything sent through the contact form, newest first.{" "}
          {total ? `${total} message${total === 1 ? "" : "s"} so far.` : ""}
        </p>

        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, email or words in the message"
            className="h-11 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-[16px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary sm:text-[14px]"
          />
        </div>

        <Rule className="mt-6" />

        {error ? (
          <p className="py-8 text-[13px] text-destructive">{error}</p>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : messages.length === 0 ? (
          <p className="py-12 text-center text-[14px] text-muted-foreground">
            {search
              ? "No messages match that search."
              : "No messages yet. Anything sent through the contact form lands here."}
          </p>
        ) : (
          <>
            <div>
              {messages.map((message) => (
                <MessageCard key={message.id} message={message} />
              ))}
            </div>

            {hasMore && (
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card px-6 font-body text-[14px] font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
              >
                {loadingMore ? "Loading…" : "Load older messages"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}