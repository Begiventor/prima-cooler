import { describe, expect, it } from "vitest";
import { getGmailUrl, getWhatsappUrl } from "@/lib/links";

describe("contact links", () => {
  it("encodes WhatsApp messages and uses the configured business number", () => {
    const message = "Halo Prima Cooler, saya butuh service kulkas & freezer.";
    const url = new URL(getWhatsappUrl(message));

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/6285718435169");
    expect(url.searchParams.get("text")).toBe(message);
  });

  it("opens a Gmail compose window with the configured recipient and subject", () => {
    const subject = "Konsultasi Service & Perbaikan";
    const url = new URL(getGmailUrl(subject));

    expect(url.origin).toBe("https://mail.google.com");
    expect(url.pathname).toBe("/mail/");
    expect(url.searchParams.get("view")).toBe("cm");
    expect(url.searchParams.get("to")).toBe("primacoolt@gmail.com");
    expect(url.searchParams.get("su")).toBe(subject);
  });
});
