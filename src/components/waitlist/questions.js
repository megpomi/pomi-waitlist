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

export const CAUSE_CHOICES = CHARITY_OPTIONS.map(({ value, label }) => ({
  value,
  label,
}));

export function optionLabel(options, value) {
  return options.find((option) => option.value === value)?.label || value;
}