import {
  CAUSE_CHOICES,
  EXCITED_FEATURES,
  HARDEST_NOW,
  HELP_WITH,
  LIFE_STAGES,
  OPEN_QUESTIONS,
  PRIORITIES,
  TRACKING_NOW,
} from "@/components/waitlist/questions";

// The optional questions, in the order they are asked. One screen each, so a
// question gets the room it needs and the progress bar can count them.
const MANY = "Choose as many as you like.";

export const SURVEY_STEPS = [
  {
    field: "life_stage",
    kind: "single",
    title: "Where are you in your health journey?",
    options: LIFE_STAGES,
  },
  {
    field: "help_with",
    kind: "single",
    title: "What would you most like help with from the app?",
    options: HELP_WITH,
  },
  {
    field: "hardest_now",
    kind: "single",
    title: "What feels hardest right now?",
    options: HARDEST_NOW,
  },
  {
    field: "excited_features",
    kind: "multi",
    title: "Which features of the product are you most excited to use?",
    hint: MANY,
    options: EXCITED_FEATURES,
  },
  {
    field: "currently_tracking",
    kind: "single",
    title: "How do you track your cycle today?",
    options: TRACKING_NOW,
  },
  {
    field: "priorities",
    kind: "multi",
    title: "What matters most to you in a tracker?",
    hint: MANY,
    options: PRIORITIES,
  },
  {
    field: "causes",
    kind: "multi",
    title: "Which causes would you want your donations to support?",
    hint: MANY,
    options: CAUSE_CHOICES,
  },
  {
    field: "willing_to_test",
    kind: "yesno",
    title: "Would you try Pomi before launch and tell us what you think?",
  },
  {
    field: "feedback",
    kind: "text",
    title: "Is there anything you wish a period tracker did better?",
    placeholder: "Anything at all.",
  },
  ...OPEN_QUESTIONS.map(({ field, title, placeholder }) => ({
    field,
    kind: "text",
    title,
    placeholder,
  })),
];

// Where to pick up: the first question still unanswered.
export function firstUnansweredIndex(answers = {}) {
  const index = SURVEY_STEPS.findIndex(({ field }) => {
    const value = answers[field];
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === "boolean") return false;
    return !value;
  });
  return index === -1 ? 0 : index;
}