import { describe, expect, it } from "vitest";
import { siteConfig } from "@/lib/config";

describe("siteConfig", () => {
  it("uses the confirmed business contact and opening hours", () => {
    expect(siteConfig.brand).toBe("Prima Cooler");
    expect(siteConfig.contact.whatsapp).toBe("6285718435169");
    expect(siteConfig.contact.whatsappDisplay).toBe("0857-1843-5169");
    expect(siteConfig.contact.email).toBe("primacoolt@gmail.com");
    expect(siteConfig.contact.operatingHours).toBe("Setiap hari, 08.00–19.00");
    expect(siteConfig.contact.operatingHoursSchema).toBe("Mo-Su 08:00-19:00");
  });

  it("does not claim an unconfirmed production domain", () => {
    expect(siteConfig.domain).toBeNull();
  });
});
