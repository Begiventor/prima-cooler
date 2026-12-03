import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/components/sections/hero";

describe("Hero", () => {
  it("renders the main service heading, supporting image, and trust points", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Jasa Service Kulkas/,
    );
    expect(
      screen.getByRole("img", { name: "Teknisi dan workshop Prima Cooler" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("provides a WhatsApp CTA with an icon and a working destination", () => {
    render(<Hero />);

    const cta = screen.getByRole("link", {
      name: "Konsultasi layanan Prima Cooler melalui WhatsApp",
    });
    const url = new URL(cta.getAttribute("href") ?? "");

    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain(
      "service peralatan pendingin",
    );
    expect(cta.querySelector("svg")).not.toBeNull();
  });
});
