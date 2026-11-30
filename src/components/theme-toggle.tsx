"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ storageKey }: { storageKey: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";

    root.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The toggle still works for this page when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground-muted transition-colors hover:border-border-focus hover:text-foreground"
      onClick={toggleTheme}
    >
      <Sun className="show-in-dark" size={17} aria-hidden="true" />
      <Moon className="show-in-light" size={17} aria-hidden="true" />
      <span className="sr-only show-in-dark">Switch to light theme</span>
      <span className="sr-only show-in-light">Switch to dark theme</span>
    </button>
  );
}
