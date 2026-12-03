import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RefrigeratorPage } from "@/components/sections/refrigerator-page";

describe("RefrigeratorPage service actions", () => {
  it("links from the hero action to the refrigerator types section", () => {
    render(<RefrigeratorPage />);

    expect(
      screen.getByRole("link", { name: "Lihat layanan service kulkas" }),
    ).toHaveAttribute("href", "#jenis-kulkas");
    expect(
      screen.getByRole("heading", {
        name: "Jenis Kulkas yang Kami Layani",
      }),
    ).toBeInTheDocument();
  });

  it.each([
    "Kulkas 1 Pintu",
    "Kulkas 2 Pintu",
    "Side by Side",
    "Kulkas Inverter",
  ])(
    "preselects %s from its card and creates a matching WhatsApp message",
    async (typeTitle) => {
      render(<RefrigeratorPage />);

      fireEvent.click(
        screen.getByRole("button", {
          name: `Lihat layanan ${typeTitle}`,
        }),
      );

      const dialog = await screen.findByRole("dialog");
      expect(
        within(dialog).getByRole("button", { name: typeTitle }),
      ).toBeInTheDocument();
      fireEvent.click(
        within(dialog).getByRole("button", { name: "Pilih keluhan" }),
      );
      fireEvent.click(
        within(dialog).getByRole("button", { name: "Tidak dingin" }),
      );

      const whatsappLink = within(dialog).getByRole("link", {
        name: "Lanjut ke WhatsApp",
      });
      expect(whatsappLink).toHaveAttribute("aria-disabled", "false");
      const href = whatsappLink.getAttribute("href");
      expect(href).not.toBeNull();
      if (!href) {
        throw new Error(
          "WhatsApp link must be generated from the selected type and complaint.",
        );
      }

      expect(new URL(href).searchParams.get("text")).toBe(
        `Halo Prima Cooler, saya ingin service ${typeTitle}. Keluhan: Tidak dingin.`,
      );
    },
  );
});
