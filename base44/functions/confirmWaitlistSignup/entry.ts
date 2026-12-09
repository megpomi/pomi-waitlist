import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { greetingName } from '../../shared/waitlist.ts';

// The click at the end of the confirmation mail: it proves the address belongs
// to whoever opened it, so this is the only place the welcome mail is sent from.
export default async function (req: Request): Promise<Response> {
  try {
    if (req.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const token = String(body?.token ?? '').trim().slice(0, 64);
    if (!token) {
      return Response.json({ error: 'That link is missing its code.' }, { status: 400 });
    }

    const matches = await base44.asServiceRole.entities.WaitlistSignup.filter({
      confirm_token: token,
    });
    const record = Array.isArray(matches) ? matches[0] : matches?.items?.[0];
    if (!record) {
      return Response.json(
        { error: 'That link has already been used, or it has expired.' },
        { status: 404 }
      );
    }

    // The link keeps working: a second click, or a mail client that opens the
    // link before the person does, still lands on a confirmed place instead of
    // an error. Only the first confirmation marks the entry and sends the note.
    if (record.confirmed_at) {
      return Response.json({ ok: true, already: true });
    }

    await base44.asServiceRole.entities.WaitlistSignup.update(record.id, {
      confirmed_at: new Date().toISOString(),
    });

    // The thank you only goes to an address whose owner has just proved it is
    // theirs by opening the link sent to it. The greeting is reduced to letters,
    // and a send that fails never undoes the confirmation.
    try {
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: record.email,
        template_name: 'WaitlistWelcome',
        variables: { first_name: greetingName(record.first_name) },
        category: 'marketing',
      });
    } catch (error) {
      console.error('waitlist welcome email failed', error);
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error('confirmWaitlistSignup failed', error);
    return Response.json(
      { error: 'Something went wrong confirming your place.' },
      { status: 500 }
    );
  }
}