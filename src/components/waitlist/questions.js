import { CHARITY_OPTIONS } from "@/lib/charities";

// The optional questions on the waitlist. The same lists label the answers in
// the report, so a choice reads the same wherever it appears.

export const LIFE_STAGES = [
  { value: "tracking_cycle", label: "Tracking my cycle" },
  { value: "trying_to_conceive", label: "Trying to conceive" },
  { value: "avoiding_pregnancy", label: "Avoiding pregnancy" },
  { value: "perimenopause", label: "Perimenopause or menopause" },
  { value: "exploring", label: "Exploring my hormonal health" },
  { value: "other", label: "Something else" },
];

export const TRACKING_NOW = [
  { value: "another_app", label: "Another app" },
  { value: "paper", label: "A paper diary or calendar" },
  { value: "memory", label: "In my head" },
  { value: "not_tracking", label: "I don't track at the moment" },
];

export const PRIORITIES = [
  { value: "privacy", label: "Privacy" },
  { value: "accuracy", label: "Accurate predictions" },
  { value: "donations", label: "Donations to causes" },
  { value: "news", label: "News and research" },
  { value: "simplicity", label: "Keeping it simple" },
  { value: "journal", label: "Journaling and notes" },
];

export const HELP_WITH = [
  {
    value: "understanding_cycle",
    label: "Understanding my cycle and hormone changes better",
  },
  {
    value: "spotting_trends",
    label: "Spotting trends in my health and wellbeing",
  },
  {
    value: "personalised_insights",
    label: "Getting personalised insights such as accurate cycle predictions",
  },
  { value: "wellness_habits", label: "Building better wellness habits" },
  {
    value: "specific_journey",
    label:
      "Tracking a particular hormone journey (perimenopause, menopause, gender affirming, pregnancy, post-natal)",
  },
];

export const HARDEST_NOW = [
  { value: "knowing_what_to_track", label: "Knowing what to track" },
  { value: "staying_consistent", label: "Staying consistent" },
  { value: "making_sense_of_data", label: "Making sense of my data" },
  { value: "finding_advice", label: "Finding advice I trust" },
  { value: "sourcing_info", label: "Sourcing the information I need" },
];

export const EXCITED_FEATURES = [
  {
    value: "symptom_patterns",
    label:
      "Tracking a wide variety of symptoms to find patterns in my hormone cycles",
  },
  {
    value: "cycle_predictions",
    label: "Menstrual cycle predictions (periods and fertile windows)",
  },
  {
    value: "journalling",
    label: "Journalling using optional prompts and voice notes",
  },
  {
    value: "journey_resources",
    label:
      "Resources for a particular hormone change journey (gender affirming, premenopausal and menopausal, pregnancy and post natal)",
  },
  {
    value: "news_digest",
    label:
      "News and research articles relevant to my donations summarised for my ease",
  },
  {
    value: "donation_fund",
    label: "Tracking the growth of my donation fund",
  },
];

export const CAUSE_CHOICES = CHARITY_OPTIONS.map(({ value, label }) => ({
  value,
  label,
}));

// The questions answered in the visitor's own words, shared by the form and the
// report so a question reads the same in both.
export const OPEN_QUESTIONS = [
  {
    field: "launch_wishes",
    title: "Anything else you'd want to see from the app when it launches?",
    placeholder: "Anything at all.",
  },
  {
    field: "founder_note",
    title:
      "Anything else you just want to share with the founder and product developer?",
    placeholder: "Whatever you'd like to pass on.",
  },
];

export function optionLabel(options, value) {
  return options.find((option) => option.value === value)?.label || value;
}