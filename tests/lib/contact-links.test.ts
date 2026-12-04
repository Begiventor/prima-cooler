import { describe, expect, it } from "vitest";
import { createPhoneUrl, createWhatsAppUrl } from "@/lib/contact-links";
import { siteConfig } from "@/lib/config";

describe("createPhoneUrl", () => {
  it("uses the configured international phone number", () => {
    expect(createPhoneUrl()).toBe(`tel:${siteConfig.contact.phone}`);
    expect(siteConfig.contact.phone).toBe("+6285118435169");
  });
});

describe("createWhatsAppUrl", () => {
  it("uses the configured WhatsApp number and encodes the message", () => {
    const message = "Halo Prima Cooler, service freezer chest & showcase.";

    expect(createWhatsAppUrl(message)).toBe(
      `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`,
    );
  });
});
