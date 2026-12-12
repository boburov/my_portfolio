"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

/**
 * Same behaviour as boburov.uz: until the visitor picks a theme the page
 * follows the operating system (live). A pick is stored and wins from then on.
 * Built on useSyncExternalStore, since the theme lives outside React.
 */
export type Theme = "light" | "dark";
export const STORAGE_KEY = "boburov-theme";
const CHANGE_EVENT = "boburov-theme-change";

type ThemeContextValue = {
  /** What is painted right now. */
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /** False during the server render and hydration, so the toggle avoids a mismatched first paint. */
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const query = "(prefers-color-scheme: dark)";

const readStored = (): Theme | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    return null;
  }
};

const current = (): Theme => readStored() ?? (window.matchMedia(query).matches ? "dark" : "light");

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore<Theme | null>(subscribe, current, () => null);
  const theme = snapshot ?? "dark";

  // Hydration can reset <html class>, so keep it in step with the store.
  useEffect(() => {
    if (snapshot) document.documentElement.classList.toggle("dark", snapshot === "dark");
  }, [snapshot]);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* preference simply won't persist */
    }
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo(() => ({ theme, setTheme, mounted: snapshot !== null }), [theme, setTheme, snapshot]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
