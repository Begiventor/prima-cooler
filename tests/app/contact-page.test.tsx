import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactUsPage from "@/app/(public)/kontak-kami/page";
import { siteConfig } from "@/lib/config";

describe("contact page route", () => {
  it("uses the configured operating hours in LocalBusiness JSON-LD", () => {
    const { container } = render(<ContactUsPage />);
    const businessJsonLd = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]'),
    )
      .map(
        (script) =>
          JSON.parse(script.textContent ?? "{}") as Record<string, unknown>,
      )
      .find((jsonLd) => jsonLd["@type"] === "LocalBusiness");

    expect(container).toHaveTextContent(siteConfig.contact.operatingHours);
    expect(businessJsonLd).toMatchObject({
      openingHoursSpecification: siteConfig.contact.operatingHoursSchema,
    });
  });
});
