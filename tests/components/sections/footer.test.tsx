import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/sections/footer";
import { siteConfig } from "@/lib/config";

describe("Footer", () => {
  it("renders the configured contact details and operating hours", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", {
        name: `WhatsApp ${siteConfig.contact.whatsappDisplay}`,
      }),
    ).toHaveAttribute("href", expect.stringContaining("wa.me/6285718435169"));
    expect(
      within(footer).getByRole("link", { name: siteConfig.contact.email }),
    ).toHaveAttribute("href", `mailto:${siteConfig.contact.email}`);
    expect(footer).toHaveTextContent(siteConfig.contact.operatingHours);
  });

  it("renders service and company-information navigation", () => {
    render(<Footer />);

    expect(
      screen.getByRole("navigation", { name: "Layanan footer" }),
    ).toHaveTextContent("Service Kulkas");
    expect(
      screen.getByRole("navigation", { name: "Informasi perusahaan" }),
    ).toHaveTextContent("Testimoni");
  });
});
