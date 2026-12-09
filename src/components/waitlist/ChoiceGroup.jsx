import React from "react";
import SurveyOption from "@/components/waitlist/SurveyOption";

// One question: a list of options, single answer or several.
export default function ChoiceGroup({
  title,
  titleClassName = "text-[17px]",
  hint,
  options,
  value,
  onChange,
  multi = false,
}) {
  const isOn = (choice) =>
    multi ? Array.isArray(value) && value.includes(choice) : value === choice;

  const toggle = (choice) => {
    if (!multi) {
      onChange(value === choice ? "" : choice);
      return;
    }
    const list = Array.isArray(value) ? value : [];
    onChange(
      list.includes(choice)
        ? list.filter((item) => item !== choice)
        : [...list, choice]
    );
  };

  return (
    <section>
      <h3 className={`font-heading leading-snug ${titleClassName}`}>{title}</h3>
      {hint ? (
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          {hint}
        </p>
      ) : null}
      <div className="mt-4 flex flex-col gap-2.5">
        {options.map((option) => (
          <SurveyOption
            key={option.value}
            on={isOn(option.value)}
            multi={multi}
            onClick={() => toggle(option.value)}
          >
            {option.label}
          </SurveyOption>
        ))}
      </div>
    </section>
  );
}