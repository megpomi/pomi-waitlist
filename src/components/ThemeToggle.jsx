import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import {
  readThemePreference,
  saveThemePreference,
  systemPrefersDark,
} from "@/lib/theme";

// The light/dark switch for the public pages. It reads and writes the same
// device preference the profile uses, so the choice carries across the app.
const currentIsDark = () => {
  const stored = readThemePreference();
  return stored ? stored === "dark" : systemPrefersDark();
};

export default function ThemeToggle() {
  const [dark, setDark] = useState(currentIsDark);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setDark(currentIsDark());
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const toggle = () => {
    const next = !dark;
    saveThemePreference(next ? "dark" : "light");
    setDark(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full border border-border bg-secondary transition-colors"
    >
      <span
        className={`absolute left-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-transform duration-200 ${
          dark ? "translate-x-[24px]" : "translate-x-0"
        }`}
      >
        {dark ? (
          <Moon className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Sun className="h-3 w-3" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}