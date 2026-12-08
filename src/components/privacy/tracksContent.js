// The "What Pomi tracks" copy, kept in one place so the signed-in mission page
// and the public Privacy page always say the same thing.
export const TRACKS_LEDE =
  "You choose what you want to track when you sign up, and you can change it at any time from your profile. Cycle tracking covers period days, flow, predicted fertile windows and symptoms. Wellbeing tracking gives you a daily check-in, a journalling prompt and a place to note how you feel, with or without a cycle. Everything you log stays in one place, so you can look back over time and spot patterns. Here is exactly what that means in practice.";

export const TRACKS_SECTIONS = [
  {
    title: "The data we actually save",
    body: "Only what you enter yourself: which days you bled and how heavy the flow was, the symptoms you tick, your mood, how you slept, any discharge, whether you had sex, and the lifestyle boxes you keep - alcohol, caffeine, light or intense exercise, water. If you use them, we also keep an ovulation test result, a basal body temperature, a free-text note, a written journal reflection or a voice note, plus any symptom or tracker you add yourself. Alongside that we hold the settings that make the app yours: the name you go by, the areas you asked to track, your chosen causes, your currency, and whether you want reminder emails or notifications.",
  },
  {
    title: "What we use it for",
    body: "To show your own history back to you, to work out the estimates on the calendar and the patterns you see over time, and to send a reminder only when you have asked for one. What funds your donation is how much you engaged with the app, never the content of what you wrote: a hard week and an easy one earn the same. Your entries are never sold, rented or shared with advertisers or data brokers, and Pomi runs no third-party analytics on what you enter.",
  },
  {
    title: "Your controls and deletion",
    body: "You can change or remove any day from the calendar, switch a tracking area off in your profile, and ask for a copy of everything you have logged. Deleting your account erases every cycle log, daily entry, journal note and custom tracker from the server, not just from your screen. Nobody else can read your entries: there is no sharing option and no public link to your data. On a shared device, log out when you are finished.",
  },
  {
    title: "Advertising arrangements",
    body: "Pomi is free with ads, or ad-free with a subscription, and both earn the revenue that funds donations. The ads on the free version come from Google AdSense, which may use its own cookies to decide what to show. You are asked to accept or decline those cookies when you first arrive, and you can change your answer at any time through Cookie settings in the footer. Google never receives your entries, symptoms or journal: the ads are chosen from the page you are on, not from what you logged.",
  },
];

// The anchor each section is linked to from the page's contents list.
export const trackSlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const TRACKS_NOTE =
  "Pomi is not a medical device and does not provide medical advice. Predictions are estimates based on what you log, and they should never replace a conversation with a healthcare professional.";