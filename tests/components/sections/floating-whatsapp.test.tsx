import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FloatingWhatsapp } from "@/components/sections/floating-whatsapp";

describe("FloatingWhatsapp", () => {
  it("uses an accessible WhatsApp icon link instead of placeholder text", () => {
    render(<FloatingWhatsapp />);

    const link = screen.getByRole("link", {
      name: "Chat Prima Cooler melalui WhatsApp",
    });

    expect(link).toHaveAttribute("href", expect.stringContaining("wa.me/"));
    expect(link.querySelector("svg")).not.toBeNull();
    expect(link).not.toHaveTextContent(/\bWA\b/);
  });
});
