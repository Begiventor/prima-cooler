import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FloatingWhatsapp } from "@/components/sections/floating-whatsapp";

const positionStorageKey = "prima-cooler-whatsapp-position";

describe("FloatingWhatsapp", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("uses an accessible WhatsApp icon link instead of placeholder text", () => {
    render(<FloatingWhatsapp />);

    const link = screen.getByRole("link", {
      name: "Chat Prima Cooler melalui WhatsApp",
    });

    expect(link).toHaveAttribute("href", expect.stringContaining("wa.me/"));
    expect(link.querySelector("svg")).not.toBeNull();
    expect(link).not.toHaveTextContent(/\bWA\b/);
  });

  it("supports keyboard repositioning and saves the new position", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(100, 100, 48, 48),
    );

    render(<FloatingWhatsapp />);

    const link = screen.getByRole("link", {
      name: "Chat Prima Cooler melalui WhatsApp",
    });

    fireEvent.keyDown(link, { key: "ArrowRight" });

    expect(link).toHaveStyle({ left: "108px", top: "100px" });
    expect(window.localStorage.getItem(positionStorageKey)).toBe(
      JSON.stringify({ x: 108, y: 100 }),
    );
  });

  it("restores the saved position within the viewport", async () => {
    window.localStorage.setItem(
      positionStorageKey,
      JSON.stringify({ x: 999, y: 999 }),
    );
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(100, 100, 48, 48),
    );

    render(<FloatingWhatsapp />);

    const link = await screen.findByRole("link", {
      name: "Chat Prima Cooler melalui WhatsApp",
    });

    expect(link).toHaveStyle({ left: "960px", top: "704px" });
  });
});
