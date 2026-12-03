import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/sections/theme-toggle";

describe("ThemeToggle", () => {
  it("toggles the dark class on the document root", () => {
    render(<ThemeToggle />);

    const button = screen.getByRole("button", {
      name: "Ubah tema terang atau gelap",
    });

    fireEvent.click(button);
    expect(document.documentElement).toHaveClass("dark");

    fireEvent.click(button);
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
