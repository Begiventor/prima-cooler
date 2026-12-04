import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/components/sections/hero";
import { siteConfig } from "@/lib/config";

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

  it("provides an accessible phone CTA with an international tel destination", () => {
    render(<Hero />);

    const cta = screen.getByRole("link", { name: "Telepon Prima Cooler" });

    expect(cta).toHaveAttribute("href", `tel:${siteConfig.contact.phone}`);
    expect(cta.querySelector("svg")).not.toBeNull();
  });
});
