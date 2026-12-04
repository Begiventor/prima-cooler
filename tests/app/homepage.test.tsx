import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(public)/page";
import { serviceAreas } from "@/modules/area-layanan/data";
import { homeContent } from "@/modules/home/content";
import { siteConfig } from "@/lib/config";

describe("homepage route", () => {
  it("composes all homepage sections in the intended order", () => {
    const { container } = render(<HomePage />);
    const sections = Array.from(
      container.querySelectorAll("main > section"),
    ).map((section) => section.querySelector("h1, h2")?.textContent?.trim());

    expect(sections).toHaveLength(9);
    expect(sections[0]).toContain("Jasa Service");
    expect(sections[1]).toBe(homeContent.services.title);
    expect(sections[2]).toBe(homeContent.advantages.title);
    expect(sections[3]).toBe(homeContent.process.title);
    expect(sections[4]).toBe(homeContent.serviceArea.title);
    expect(sections[5]).toBe(homeContent.testimonials.title);
    expect(sections[6]).toBe(homeContent.statistics.title);
    expect(sections[7]).toBe(homeContent.brands.title);
    expect(sections[8]).toBe(homeContent.why.title);
  });

  it("exposes accurate LocalBusiness JSON-LD without an invented address", () => {
    const { container } = render(<HomePage />);
    const jsonLd = container.querySelector(
      'script[type="application/ld+json"]',
    )?.textContent;
    const business = JSON.parse(jsonLd ?? "{}") as Record<string, unknown>;

    expect(business).toMatchObject({
      "@type": "LocalBusiness",
      name: siteConfig.brand,
      telephone: `+${siteConfig.contact.whatsapp}`,
      email: siteConfig.contact.email,
      openingHoursSpecification: siteConfig.contact.operatingHoursSchema,
      areaServed: [...serviceAreas],
    });
    expect(business).not.toHaveProperty("address");
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
