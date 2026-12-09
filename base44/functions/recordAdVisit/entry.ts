import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Records the ad view a free (ad-supported) visit earns.
//
// This is the only place an ad view is ever counted: the counter lives in AdView rows that the
// user can read but cannot create, so the donation pot built from them can never be inflated
// from the browser. One row per user per UTC day caps the count a caller can reach.
export default async function (req) {
  try {
    if (req.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const base44 = createClientFromRequest(req);
    const user = await base44.auth
      .me()
      .catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const day = new Date().toISOString().slice(0, 10);
    const month = day.slice(0, 7);
    const db = base44.asServiceRole;

    const existing = await db.entities.AdView.filter({ user_id: user.id, day });
    if (!existing || existing.length === 0) {
      await db.entities.AdView.create({ user_id: user.id, day, month });
    }

    const thisMonth = await db.entities.AdView.count({ user_id: user.id, month });
    const allTime = await db.entities.AdView.count({ user_id: user.id });

    return Response.json({ thisMonth, allTime });
  } catch (error) {
    console.error('recordAdVisit failed', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}