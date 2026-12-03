import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/ui/theme-toggle";

describe("ThemeToggle", () => {
  it("toggles the dark class on the document root", () => {
    render(<ThemeToggle className="theme-toggle-test" />);

    const button = screen.getByRole("button", {
      name: "Ubah tema tampilan",
    });

    fireEvent.click(button);
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    fireEvent.click(button);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
