import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WhyCta } from "@/components/sections/why-cta";
import { homeContent, whyReasons } from "@/modules/home/content";

describe("WhyCta", () => {
  it("renders all reasons and the technician image with its caption", () => {
    render(<WhyCta />);

    expect(
      screen.getByRole("heading", { name: homeContent.why.title, level: 2 }),
    ).toBeInTheDocument();

    const reasons = screen.getAllByRole("listitem");
    expect(reasons).toHaveLength(whyReasons.length);
    for (const [index, reason] of whyReasons.entries()) {
      expect(within(reasons[index]!).getByText(reason)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("img", {
        name: "Teknisi Prima Cooler sedang memperbaiki peralatan pendingin",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(homeContent.why.technicianCaptionTop),
    ).toBeInTheDocument();
    expect(
      screen.getByText(homeContent.why.technicianCaptionBottom),
    ).toBeInTheDocument();
  });

  it("links its primary CTA to WhatsApp", () => {
    render(<WhyCta />);

    expect(
      screen.getByRole("link", { name: /Konsultasi via WhatsApp/ }),
    ).toHaveAttribute("href", expect.stringContaining("wa.me/6285718435169"));
  });
});
