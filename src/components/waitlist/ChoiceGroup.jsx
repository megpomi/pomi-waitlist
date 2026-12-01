import React from "react";
import { AlmChip } from "@/components/alm/Primitives";

// One question: a row of chips, single answer or several.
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
      <div className="mt-4 flex flex-col gap-2">
        {options.map((option) => (
          <AlmChip
            key={option.value}
            on={isOn(option.value)}
            onClick={() => toggle(option.value)}
            className="flex min-h-[52px] w-full items-center px-3.5 py-2.5 text-left leading-snug"
          >
            {option.label}
          </AlmChip>
        ))}
      </div>
    </section>
  );
}