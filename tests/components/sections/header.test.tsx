import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/sections/header";
import { siteConfig } from "@/lib/config";

describe("Header", () => {
  it("renders the primary navigation and configured WhatsApp contact", () => {
    render(<Header />);

    const navigation = screen.getByRole("navigation", {
      name: "Navigasi utama",
    });

    for (const label of [
      "Beranda",
      "Kulkas",
      "Freezer",
      "Chiller",
      "Kontak Kami",
    ]) {
      expect(
        within(navigation).getByRole("link", { name: label }),
      ).toBeVisible();
    }

    const whatsappLink = screen.getByRole("link", {
      name: "Chat Prima Cooler melalui WhatsApp",
    });
    expect(whatsappLink).toHaveTextContent(siteConfig.contact.whatsappDisplay);
    expect(whatsappLink).toHaveAttribute(
      "href",
      expect.stringContaining(`wa.me/${siteConfig.contact.whatsapp}`),
    );
    expect(whatsappLink.querySelector("svg")).not.toBeNull();
  });

  it("navigates the homepage Freezer item directly to /freezer", () => {
    render(<Header />);

    const navigation = screen.getByRole("navigation", {
      name: "Navigasi utama",
    });
    expect(
      within(navigation).getByRole("link", { name: "Freezer" }),
    ).toHaveAttribute("href", "/freezer");
  });

  it("provides light and dark brand logo variants", () => {
    const { container } = render(<Header />);

    expect(container.querySelector("img.logo-light")).toHaveAccessibleName(
      "Prima Cooler",
    );
    expect(container.querySelector("img.logo-dark")).toBeInTheDocument();
  });
});
