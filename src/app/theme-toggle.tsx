"use client";

import { useEffect } from "react";
import { applyTheme, themeKey } from "./theme";

// Both icons are rendered and CSS shows the right one, so the button is
// correct before hydration.
export function ThemeToggle() {
  useEffect(() => {
    // Brings the browser's theme-color in line with a restored theme.
    applyTheme(document.documentElement.dataset.theme ?? null);
    const sync = (event: StorageEvent) => {
      if (event.key === themeKey) applyTheme(event.newValue);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle() {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // Storage can be blocked; the theme still changes for this page.
    }
  }

  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Toggle dark mode"
      onClick={toggle}
    >
      <svg
        className="icon-sun"
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <circle cx="8" cy="8" r="2.75" />
        <path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M12.6 3.4l-.85.85M4.25 11.75l-.85.85" />
      </svg>
      <svg
        className="icon-moon"
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      >
        <path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z" />
      </svg>
    </button>
  );
}
