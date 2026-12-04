import { describe, expect, it } from "vitest";
import { siteConfig } from "@/lib/config";

describe("siteConfig", () => {
  it("uses the confirmed business contact and opening hours", () => {
    expect(siteConfig.brand).toBe("Prima Cooler");
    expect(siteConfig.contact.whatsapp).toBe("6285718435169");
    expect(siteConfig.contact.whatsappDisplay).toBe("0857-1843-5169");
    expect(siteConfig.contact.email).toBe("primacoolt@gmail.com");
    expect(siteConfig.contact.operatingHours).toBe("Setiap Hari 24 Jam");
    expect(siteConfig.contact.operatingHoursSchema).toEqual([
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ]);
  });

  it("does not claim an unconfirmed production domain", () => {
    expect(siteConfig.domain).toBeNull();
  });
});
