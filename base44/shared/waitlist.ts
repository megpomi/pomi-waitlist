// The only part of a waitlist mail that comes from the caller: their name,
// reduced to letters so no wording, link or markup of theirs can ever be
// carried into a mail sent from the app's own address.
export function greetingName(value: unknown): string {
  const letters = String(value ?? '')
    .replace(/[^\p{L}\p{M}' -]/gu, '')
    .trim()
    .slice(0, 40);
  return letters || 'there';
}