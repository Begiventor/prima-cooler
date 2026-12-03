import { describe, expect, it } from "vitest";
import { createWhatsAppUrl } from "@/lib/contact-links";
import { siteConfig } from "@/lib/config";

describe("createWhatsAppUrl", () => {
  it("uses the configured WhatsApp number and encodes the message", () => {
    const message = "Halo Prima Cooler, service freezer chest & showcase.";

    expect(createWhatsAppUrl(message)).toBe(
      `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`,
    );
  });
});
