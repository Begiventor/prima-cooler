import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactPage } from "@/components/sections/contact-page";
import { siteConfig } from "@/lib/config";

describe("ContactPage", () => {
  it("places the configured phone option between WhatsApp and email", () => {
    render(<ContactPage />);

    const phoneLink = screen.getByRole("link", {
      name: "Telepon Prima Cooler",
    });
    const phoneCard = phoneLink.closest("article");
    const whatsappCard = phoneCard?.previousElementSibling;
    const emailCard = phoneCard?.nextElementSibling;

    expect(phoneLink).toHaveAttribute(
      "href",
      `tel:${siteConfig.contact.phone}`,
    );
    expect(phoneCard).toHaveTextContent(siteConfig.contact.phoneDisplay);
    expect(phoneCard).toHaveTextContent("Telepon sekarang");
    expect(phoneCard?.querySelector("svg")).not.toBeNull();
    expect(whatsappCard).toHaveTextContent("WhatsApp");
    expect(emailCard).toHaveTextContent("Email");
    expect(
      screen.getByRole("link", {
        name: "Kirim email konsultasi ke Prima Cooler melalui Gmail",
      }),
    ).toBeInTheDocument();
  });
});
