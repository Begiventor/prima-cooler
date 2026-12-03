"use client";

export function ThemeToggle() {
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Ubah tema terang atau gelap"
      className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink shadow-sm hover:border-brand min-[640px]:size-8 lg:size-9"
    >
      <span aria-hidden="true" className="text-base font-bold">
        ◐
      </span>
    </button>
  );
}
