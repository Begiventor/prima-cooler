import { describe, expect, it } from "vitest";
import {
  advantages,
  areas,
  brands,
  heroTrust,
  homeContent,
  processSteps,
  services,
  statistics,
  testimonials,
  whyReasons,
} from "@/modules/home/content";

describe("home content module", () => {
  it("provides the homepage SEO and hero copy", () => {
    expect(homeContent.seo.title).toContain("Jasa Service Kulkas");
    expect(homeContent.seo.description).toContain("Jabodetabek");
    expect(homeContent.hero.title).toContain("Freezer & Chiller");
    expect(heroTrust).toHaveLength(4);
  });

  it("provides one data record for each primary service", () => {
    expect(services.map(({ image }) => image)).toEqual([
      "kulkas",
      "freezer",
      "chiller",
    ]);
    expect(
      services.every(({ message }) => message.includes("Prima Cooler")),
    ).toBe(true);
  });

  it("provides the expected content for the main homepage sections", () => {
    expect(advantages).toHaveLength(5);
    expect(processSteps).toHaveLength(5);
    expect(areas).toHaveLength(10);
    expect(testimonials).toHaveLength(3);
    expect(statistics).toHaveLength(4);
    expect(brands).toHaveLength(12);
    expect(whyReasons).toHaveLength(4);
  });

  it("keeps the third statistic sourced from configured operating hours", () => {
    expect(statistics[2]).toEqual({
      value: null,
      label: "jam operasional",
    });
    expect(homeContent.testimonials.rating).toEqual({
      score: "4.9",
      reviewCount: "500+",
      source: "Google",
    });
  });
});
