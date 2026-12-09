import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { callerIdentity, withinLimit } from '../../shared/rateLimit.ts';
import { greetingName } from '../../shared/waitlist.ts';
import { issueFormToken, useFormToken } from '../../shared/waitlistToken.ts';

// Public waitlist form: anyone can join without an account. Entries are stored
// admin-only; only the shape is validated here and nothing else is trusted.
const LIMITS = {
  name: 80,
  email: 160,
  location: 120,
  first_name: 60,
  last_name: 60,
  city: 80,
  country: 80,
  feedback: 2000,
  launch_wishes: 2000,
  founder_note: 2000,
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ONE_OF = {
  life_stage: [
    'tracking_cycle',
    'trying_to_conceive',
    'avoiding_pregnancy',
    'perimenopause',
    'exploring',
    'other',
  ],
  help_with: [
    'understanding_cycle',
    'spotting_trends',
    'personalised_insights',
    'wellness_habits',
    'specific_journey',
  ],
  hardest_now: [
    'knowing_what_to_track',
    'staying_consistent',
    'making_sense_of_data',
    'finding_advice',
    'sourcing_info',
  ],
  currently_tracking: ['another_app', 'paper', 'memory', 'not_tracking'],
};

const LIST_ONE_OF = {
  priorities: ['privacy', 'accuracy', 'donations', 'news', 'simplicity', 'journal'],
  excited_features: [
    'symptom_patterns',
    'cycle_predictions',
    'journalling',
    'journey_resources',
    'news_digest',
    'donation_fund',
  ],
  causes: [
    'period_poverty',
    'fertility',
    'cancer',
    'endometriosis',
    'pmos',
    'trans_aid',
    'violence_survivors',
  ],
};

function clean(value, max) {
  return String(value ?? '').trim().slice(0, max);
}

// Two names count as the same when only their spacing or capitalisation differ.
function sameName(a, b) {
  const norm = (value) =>
    String(value ?? '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  return Boolean(norm(a)) && norm(a) === norm(b);
}

function pickOne(value, allowed) {
  const text = String(value ?? '').trim();
  return allowed.includes(text) ? text : '';
}

function pickList(value, allowed) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => String(item)).filter((item) => allowed.includes(item)))];
}

// Drops the answers that were left blank, so a later visit never erases an
// answer given the first time.
function answeredOnly(entry) {
  const patch = {};
  Object.entries(entry).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value) && value.length === 0) return;
    patch[key] = value;
  });
  return patch;
}

export default async function (req: Request): Promise<Response> {
  try {
    if (req.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    // The form opens by asking for a token. Handing one out is capped for the
    // caller and for the app, so the number of confirmation mails the public can
    // trigger per hour is bounded, and a scripted request without a fresh token
    // can never make the app mail an address the form never collected.
    if (body?.issue_token === true) {
      const callerToken = await withinLimit(base44, {
        kind: 'waitlist-form-token',
        identity: callerIdentity(req, null),
        limit: 6,
        windowMinutes: 60,
      });
      const everyToken = await withinLimit(base44, {
        kind: 'waitlist-form-token-total',
        identity: 'app',
        limit: 60,
        windowMinutes: 60,
      });
      if (!callerToken.allowed || !everyToken.allowed) {
        return Response.json(
          { error: 'The waitlist is very busy right now. Please try again shortly.' },
          { status: 429 }
        );
      }
      return Response.json({ token: await issueFormToken(base44) });
    }

    // The optional questions are saved one answer at a time, so someone who
    // leaves partway through keeps what they gave. Those saves only ever top up
    // an entry that already exists.
    const partial = body?.partial === true;

    const email = clean(body?.email, LIMITS.email).toLowerCase();
    const city = clean(body?.city, LIMITS.city);
    const country = clean(body?.country, LIMITS.country);
    // The form sends the name in two parts. A single name field is still read,
    // so an older copy of the form can never fail to join.
    const single = clean(body?.name, LIMITS.name);
    const first_name =
      clean(body?.first_name, LIMITS.first_name) || single.split(' ')[0] || '';
    const last_name =
      clean(body?.last_name, LIMITS.last_name) || single.split(' ').slice(1).join(' ');
    // The admin list shows one name and one place, so both are kept in step
    // with the separate fields.
    const name = clean([first_name, last_name].filter(Boolean).join(' '), LIMITS.name);
    const location = clean(
      [city, country].filter(Boolean).join(', ') ||
        clean(body?.location, LIMITS.location),
      LIMITS.location
    );
    const feedback = clean(body?.feedback, LIMITS.feedback);
    const launch_wishes = clean(body?.launch_wishes, LIMITS.launch_wishes);
    const founder_note = clean(body?.founder_note, LIMITS.founder_note);

    if (!first_name || !email) {
      return Response.json(
        { error: 'Please add your first name and email.' },
        { status: 400 }
      );
    }
    if (!EMAIL_PATTERN.test(email)) {
      return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // Joining spends the token the form was given; the answer saves behind the
    // questions never mail anything, so they need none.
    if (!partial && !(await useFormToken(base44, body?.form_token))) {
      return Response.json(
        { error: 'Your form has expired. Please try joining again.' },
        { status: 403 }
      );
    }

    const caller = await withinLimit(base44, {
      kind: partial ? 'waitlist-answers' : 'waitlist',
      identity: callerIdentity(req, null),
      limit: partial ? 60 : 3,
      windowMinutes: 60,
    });
    if (!caller.allowed) {
      return Response.json(
        {
          error: partial
            ? 'Your answers are kept as you go. Please try again in an hour.'
            : 'You have already joined a few times. Please try again in an hour.',
        },
        { status: 429 }
      );
    }

    if (!partial) {
      const everyone = await withinLimit(base44, {
        kind: 'waitlist-total',
        identity: 'app',
        limit: 60,
        windowMinutes: 60,
      });
      if (!everyone.allowed) {
        return Response.json(
          { error: 'The waitlist is very busy right now. Please try again shortly.' },
          { status: 429 }
        );
      }
    }

    const entry = answeredOnly({
      name,
      first_name,
      last_name,
      email,
      location,
      city,
      country,
      news_opt_in: body?.news_opt_in !== false,
      // Only ever set, never cleared: someone who has answered the questions
      // keeps that mark when they join or top up again.
      ...(body?.survey_opt_in === true ? { survey_opt_in: true } : {}),
      life_stage: pickOne(body?.life_stage, ONE_OF.life_stage),
      help_with: pickOne(body?.help_with, ONE_OF.help_with),
      hardest_now: pickOne(body?.hardest_now, ONE_OF.hardest_now),
      excited_features: pickList(body?.excited_features, LIST_ONE_OF.excited_features),
      currently_tracking: pickOne(body?.currently_tracking, ONE_OF.currently_tracking),
      priorities: pickList(body?.priorities, LIST_ONE_OF.priorities),
      causes: pickList(body?.causes, LIST_ONE_OF.causes),
      willing_to_test:
        typeof body?.willing_to_test === 'boolean' ? body.willing_to_test : undefined,
      feedback,
      launch_wishes,
      founder_note,
      source: 'website',
    });

    const matches = await base44.asServiceRole.entities.WaitlistSignup.filter({ email });
    const prior = Array.isArray(matches) ? matches[0] : matches?.items?.[0];

    // Someone who signs up twice keeps one entry: the newest answers are added
    // to the ones they gave before. Only a caller who already knows the name the
    // entry was joined with can top it up, so a stranger who types someone
    // else's address cannot rewrite their answers. Every reply looks the same,
    // so the endpoint never reveals whether an address is on the list.
    if (prior) {
      if (sameName(prior.first_name, first_name)) {
        await base44.asServiceRole.entities.WaitlistSignup.update(prior.id, entry);
      }
      return Response.json({ ok: true });
    }

    // Nothing to top up: a background save never creates an entry of its own.
    if (partial) {
      return Response.json({ ok: true });
    }

    const confirmToken = crypto.randomUUID();
    await base44.asServiceRole.entities.WaitlistSignup.create({
      ...entry,
      confirm_token: confirmToken,
    });

    // Nothing else is mailed yet: this first note only carries a one-click
    // confirmation link, and the thank you follows once that link is used, so no
    // mail ever reaches an inbox whose owner has not asked for it. The greeting
    // is stripped to letters only, one inbox is asked at most once a month however
    // often it is submitted, and a send that fails never undoes the signup.
    const mailing = await withinLimit(base44, {
      kind: 'waitlist-confirm-email',
      identity: email,
      limit: 1,
      windowMinutes: 43200,
    });
    if (mailing.allowed) {
      try {
        await base44.asServiceRole.integrations.Core.SendEmail({
          to: email,
          template_name: 'WaitlistConfirm',
          variables: {
            first_name: greetingName(first_name),
            confirm_url: `https://wearepomi.com/waitlist/confirm?token=${confirmToken}`,
          },
          category: 'transactional',
        });
      } catch (error) {
        console.error('waitlist confirmation email failed', error);
      }
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error('submitWaitlistSignup failed', error);
    return Response.json(
      { error: 'Something went wrong adding you to the waitlist.' },
      { status: 500 }
    );
  }
}