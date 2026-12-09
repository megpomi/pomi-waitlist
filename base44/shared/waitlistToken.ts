// Single-use form tokens for the public waitlist form.
//
// The confirmation email is the one outbound send an anonymous visitor can
// trigger, so a signup only mails an address when it carries a token this app
// handed out: random, single use, short lived. Handing one out is itself rate
// limited, so the number of mails per hour is bounded by the number of tokens
// issued, and a token can never be replayed against another address.

const TOKEN_MINUTES = 30;
const TOKEN_PATTERN = /^[a-f0-9]{32}$/;

const tokenKey = (token: string) => `waitlist-form-token:${token}`;

export async function issueFormToken(base44: any) {
  const token = crypto.randomUUID().replace(/-/g, '');
  await base44.asServiceRole.entities.RateLimit.create({
    key: tokenKey(token),
    kind: 'waitlist-form-token',
    count: 0,
    window_start: new Date().toISOString(),
  });
  return token;
}

// True only for a token this app issued, not yet used, and not yet expired. The
// token is marked used before the caller acts on it, so it works exactly once.
export async function useFormToken(base44: any, token: unknown) {
  const value = String(token ?? '').trim();
  if (!TOKEN_PATTERN.test(value)) return false;

  const matches = await base44.asServiceRole.entities.RateLimit.filter({
    key: tokenKey(value),
  });
  const record = matches && matches[0];
  if (!record || (record.count || 0) > 0) return false;

  const issued = Date.parse(record.created_date || '');
  if (!Number.isFinite(issued) || Date.now() - issued > TOKEN_MINUTES * 60 * 1000) {
    return false;
  }

  await base44.asServiceRole.entities.RateLimit.update(record.id, { count: 1 });
  return true;
}