// What someone gave when they joined, and the answers they have given so far,
// kept on their own device. Leaving the questions never loses them, and coming
// back to finish starts where they left off.
const FORM_KEY = "pomi.waitlist.form";
const answersKey = (email) => `pomi.waitlist.answers.${email}`;

function read(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the answers are still saved to the entry.
  }
}

export function rememberWaitlistForm(form) {
  write(FORM_KEY, form);
}

export function recallWaitlistForm() {
  return read(FORM_KEY);
}

export function rememberSurveyAnswers(email, answers) {
  write(answersKey(email), answers);
}

export function recallSurveyAnswers(email) {
  return read(answersKey(email)) || {};
}

export function forgetSurveyAnswers(email) {
  try {
    window.localStorage.removeItem(answersKey(email));
  } catch {
    // Nothing to clear.
  }
}