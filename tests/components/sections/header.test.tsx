import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it("opens an accessible mobile drawer with a clear active-page state", async () => {
    const user = userEvent.setup();
    render(<Header activePage="freezer" />);

    const menuButton = screen.getByRole("button", {
      name: "Buka menu navigasi",
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveAttribute("aria-haspopup", "dialog");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const dialog = screen.getByRole("dialog", { name: "Menu" });
    const navigation = within(dialog).getByRole("navigation", {
      name: "Navigasi seluler",
    });
    const freezerLink = within(navigation).getByRole("link", {
      name: "Freezer",
    });

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(freezerLink).toHaveAttribute("aria-current", "page");
    expect(freezerLink).toHaveClass("min-h-11", "w-full", "bg-surface-strong");
    expect(within(navigation).getAllByRole("link")).toHaveLength(5);
    expect(document.body).toHaveStyle({ overflow: "hidden" });
  });

  it("closes with Escape, backdrop, and navigation links and restores focus", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const menuButton = screen.getByRole("button", {
      name: "Buka menu navigasi",
    });

    await user.click(menuButton);
    expect(
      screen.getByRole("button", { name: "Tutup menu navigasi" }),
    ).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
    expect(document.body).not.toHaveStyle({ overflow: "hidden" });

    await user.click(menuButton);
    await user.click(
      screen.getByRole("button", { name: "Tutup menu dengan latar belakang" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(menuButton);
    const kulkasLink = within(
      screen.getByRole("navigation", { name: "Navigasi seluler" }),
    ).getByRole("link", { name: "Kulkas" });
    kulkasLink.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    await user.click(kulkasLink);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
