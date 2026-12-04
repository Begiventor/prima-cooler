import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Services } from "@/components/sections/services";
import { siteConfig } from "@/lib/config";
import { services } from "@/modules/home/content";

describe("Services", () => {
  it("renders one card and image for each service", () => {
    render(<Services />);

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(services.length);

    for (const service of services) {
      expect(
        screen.getByRole("heading", { name: service.title, level: 3 }),
      ).toBeInTheDocument();
    }

    expect(screen.getAllByRole("img")).toHaveLength(services.length);
  });

  it("opens Pesan Service Chiller dialog from homepage chiller card", async () => {
    render(<Services />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Service Chiller, konsultasi melalui WhatsApp",
      }),
    );

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: "Pesan Service Chiller" }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Pilih jenis chiller" }),
    );

    fireEvent.click(
      within(dialog).getByRole("button", { name: /Under Counter Chiller/ }),
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Pilih keluhan" }),
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Suhu Tidak Dingin" }),
    );

    const whatsappLink = within(dialog).getByRole("link", {
      name: "Lanjut ke WhatsApp",
    });
    expect(whatsappLink).toHaveAttribute("aria-disabled", "false");
    const href = whatsappLink.getAttribute("href");
    expect(href).not.toBeNull();
    if (!href) {
      throw new Error("WhatsApp link must be generated from the selected data.");
    }

    expect(new URL(href).searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Under Counter Chiller. Keluhan: Suhu Tidak Dingin.",
    );
  });

  it("shows freezer-specific types and includes the selected type in WhatsApp and Gmail", async () => {
    render(<Services />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Service Freezer, konsultasi melalui WhatsApp",
      }),
    );

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: "Pesan Service Freezer" }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Pilih jenis freezer" }),
    );
    expect(
      within(dialog).getByText("Pilih satu jenis freezer yang ingin diservis."),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("heading", {
        name: "Freezer Anda yang mana?",
      }),
    ).toBeInTheDocument();

    const typeGroup = within(dialog).getByRole("group", {
      name: "Pilihan jenis freezer",
    });
    expect(
      within(typeGroup)
        .getAllByRole("button")
        .map((button) => button.textContent),
    ).toEqual([
      "Freezer Chest",
      "Freezer Upright",
      "Freezer Showcase",
      "Freezer Box Mini",
      "Kembali",
    ]);
    expect(within(typeGroup).getAllByRole("img")).toHaveLength(4);
    expect(
      within(typeGroup)
        .getAllByRole("img")
        .map((image) => image.getAttribute("alt")),
    ).toEqual([
      "Freezer chest putih dengan tutup terbuka",
      "Freezer upright berdiri dengan beberapa rak",
      "Freezer showcase pintu kaca dengan pencahayaan untuk display produk",
      "Freezer box mini berwarna putih berukuran ringkas",
    ]);

    fireEvent.click(
      within(dialog).getByRole("button", { name: /Freezer Showcase/ }),
    );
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
      throw new Error("WhatsApp link must be generated from the selected data.");
    }

    expect(new URL(href).searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Freezer Showcase. Keluhan: Tidak dingin.",
    );

    const gmailLink = within(dialog).getByRole("link", {
      name: "Lanjut ke Gmail",
    });
    const gmailUrl = gmailLink.getAttribute("href");
    expect(gmailUrl).not.toBeNull();
    if (!gmailUrl) {
      throw new Error("Gmail link must be generated from the selected data.");
    }

    const gmail = new URL(gmailUrl);
    expect(gmail.searchParams.get("to")).toBe(siteConfig.contact.email);
    expect(gmail.searchParams.get("su")).toBe("Service Freezer: Freezer Showcase");
    expect(gmail.searchParams.get("body")).toBe(
      "Halo Prima Cooler, saya ingin service Freezer Showcase. Keluhan: Tidak dingin.",
    );
  });

  it("uses the selected refrigerator type and complaint in the WhatsApp order", async () => {
    render(<Services />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Service Kulkas, konsultasi melalui WhatsApp",
      }),
    );

    const dialog = await screen.findByRole("dialog");
    const initialWhatsAppLink = within(dialog).getByRole("link", {
      name: "Lanjut ke WhatsApp",
    });
    expect(initialWhatsAppLink).toHaveAttribute("aria-disabled", "true");
    expect(initialWhatsAppLink).toHaveAttribute("href", "#");

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Pilih jenis kulkas" }),
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: /Kulkas 2 Pintu/ }),
    );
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
        "WhatsApp link must be generated from the selected data.",
      );
    }

    expect(new URL(href).searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Kulkas 2 Pintu. Keluhan: Tidak dingin.",
    );
  });
});
