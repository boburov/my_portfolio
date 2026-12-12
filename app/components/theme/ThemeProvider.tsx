"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Two themes, light and dark. Until the visitor picks one, the page follows
 * the operating system (and keeps following it live). A pick is stored and
 * wins from then on.
 */
export type Theme = "light" | "dark";
export const STORAGE_KEY = "boburov-theme";

type ThemeContextValue = {
  /** What is painted right now. */
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /** False until after hydration, so the toggle can avoid a mismatched first paint. */
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const systemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const readStored = (): Theme | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    return null;
  }
};

const paint = (theme: Theme) => document.documentElement.classList.toggle("dark", theme === "dark");

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  // The blocking script in <head> painted the first frame; sync state to it.
  useEffect(() => {
    const initial = readStored() ?? systemTheme();
    paint(initial); // hydration can reset <html class>, so re-apply it
    setThemeState(initial);
    setMounted(true);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readStored()) return; // an explicit pick wins
      const next = systemTheme();
      paint(next);
      setThemeState(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    paint(next);
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* preference simply won't persist */
    }
  }, []);

  const value = useMemo(() => ({ theme, setTheme, mounted }), [theme, setTheme, mounted]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
