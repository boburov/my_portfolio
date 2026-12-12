"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

/** A pill switch: sun on the left, moon on the right, a knob that slides between. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme, mounted } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light" : "Switch to dark"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={`relative inline-flex h-8 w-[60px] shrink-0 items-center rounded-full border border-line-strong bg-bg-subtle p-[3px] transition-colors hover:border-fg-faint ${className}`}
    >
      {/* Knob */}
      <span
        aria-hidden="true"
        className={`absolute top-[3px] left-[3px] h-6 w-6 rounded-full bg-fg shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          dark ? "translate-x-7" : "translate-x-0"
        } ${mounted ? "" : "opacity-0"}`}
      />
      <span className="relative z-10 flex w-full items-center justify-between">
        <span className={`flex h-6 w-6 items-center justify-center transition-colors ${mounted && !dark ? "text-bg" : "text-fg-faint"}`}>
          <Sun size={13} strokeWidth={2} aria-hidden="true" />
        </span>
        <span className={`flex h-6 w-6 items-center justify-center transition-colors ${mounted && dark ? "text-bg" : "text-fg-faint"}`}>
          <Moon size={13} strokeWidth={2} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
