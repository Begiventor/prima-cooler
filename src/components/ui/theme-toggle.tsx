"use client";

import { useEffect } from "react";

interface ThemeToggleProps {
  className: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("prima-cooler-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.dataset.theme = savedTheme;
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  function toggleTheme() {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem("prima-cooler-theme", nextTheme);
  }

  return (
    <button
      aria-label="Ubah tema tampilan"
      className={className}
      onClick={toggleTheme}
      title="Ubah tema tampilan"
      type="button"
    >
      <svg
        aria-hidden="true"
        className="theme-toggle-icon theme-toggle-sun"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
      <svg
        aria-hidden="true"
        className="theme-toggle-icon theme-toggle-moon"
        viewBox="0 0 24 24"
      >
        <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
      </svg>
    </button>
  );
}
