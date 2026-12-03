import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ServiceOrderDialog } from "@/components/shared/service-order-dialog/dialog";
import type { ServiceOrderOption } from "@/components/shared/service-order-dialog/types";
import { FreezerPage } from "@/components/sections/freezer-page";
import {
  bookingComplaints,
  refrigeratorTypes,
} from "@/modules/refrigerator/data";
import { freezerServices } from "@/modules/freezer/data";

const types: ServiceOrderOption[] = refrigeratorTypes.map(
  ({ slug, title, image, imageAlt }) => ({
    value: slug,
    label: title,
    image,
    imageAlt,
  }),
);
const complaints: ServiceOrderOption[] = bookingComplaints.map(
  ({ slug, title }) => ({
    value: slug,
    label: title,
  }),
);
const freezerTypes: ServiceOrderOption[] = freezerServices.map(
  ({ slug, title }) => ({
    value: slug,
    label: title,
  }),
);
const freezerOrderComplaints: ServiceOrderOption[] = bookingComplaints.map(
  ({ slug, title }) => ({
    value: slug,
    label: title,
  }),
);

function renderDialog(initialType?: string) {
  const onClose = vi.fn();

  render(
    <ServiceOrderDialog
      complaints={complaints}
      initialType={initialType}
      onClose={onClose}
      serviceName="Kulkas"
      types={types}
    />,
  );

  return onClose;
}

describe("ServiceOrderDialog", () => {
  it("opens the freezer order popup from a service card with its type selected", async () => {
    const user = userEvent.setup();
    render(<FreezerPage />);

    await user.click(
      screen.getByRole("link", { name: "Lihat layanan Freezer Chest" }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: "Pesan Service Freezer",
    });
    expect(
      within(dialog).getByRole("button", { name: "Freezer Chest" }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: "Lanjut ke WhatsApp" }),
    ).toHaveAttribute("aria-disabled", "true");
  });

  it("keeps the WhatsApp action disabled until both choices are selected", async () => {
    const user = userEvent.setup();
    const onClose = renderDialog();
    const dialog = await screen.findByRole("dialog");
    const whatsappLink = within(dialog).getByRole("link", {
      name: "Lanjut ke WhatsApp",
    });

    expect(whatsappLink).toHaveAttribute("aria-disabled", "true");
    expect(whatsappLink).toHaveAttribute("href", "#");

    await user.click(whatsappLink);

    expect(onClose).not.toHaveBeenCalled();
    expect(dialog).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "Pilih jenis kulkas" }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: /Kulkas 1 Pintu/ }),
    );

    expect(whatsappLink).toHaveAttribute("aria-disabled", "true");
    await user.click(whatsappLink);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("shows all refrigerator options and returns to the summary after selecting one", async () => {
    const user = userEvent.setup();
    renderDialog();
    const dialog = await screen.findByRole("dialog");

    await user.click(
      within(dialog).getByRole("button", { name: "Pilih jenis kulkas" }),
    );

    const typeGroup = within(dialog).getByRole("group", {
      name: "Pilihan jenis kulkas",
    });
    expect(
      within(typeGroup).getAllByRole("button", { name: /Kulkas|Side by Side/ }),
    ).toHaveLength(4);
    expect(
      within(typeGroup).getByRole("button", { name: "Kembali" }),
    ).toBeInTheDocument();

    await user.click(
      within(typeGroup).getByRole("button", { name: /Kulkas 2 Pintu/ }),
    );

    expect(
      within(dialog).getByRole("button", { name: "Kulkas 2 Pintu" }),
    ).toBeInTheDocument();
  });

  it("builds the WhatsApp URL from the chosen type and complaint", async () => {
    const user = userEvent.setup();
    renderDialog();
    const dialog = await screen.findByRole("dialog");

    await user.click(
      within(dialog).getByRole("button", { name: "Pilih jenis kulkas" }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: /Kulkas 2 Pintu/ }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Pilih keluhan" }),
    );

    const complaintGroup = within(dialog).getByRole("group", {
      name: "Pilihan keluhan",
    });
    expect(within(complaintGroup).getAllByRole("button")).toHaveLength(7);
    await user.click(
      within(complaintGroup).getByRole("button", { name: "Tidak dingin" }),
    );

    const whatsappLink = within(dialog).getByRole("link", {
      name: "Lanjut ke WhatsApp",
    });
    const href = whatsappLink.getAttribute("href");
    expect(href).not.toBeNull();
    if (!href) {
      throw new Error(
        "WhatsApp link must have an href after both choices are selected.",
      );
    }

    const url = new URL(href);
    expect(url.origin).toBe("https://wa.me");
    expect(url.searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Kulkas 2 Pintu. Keluhan: Tidak dingin.",
    );
    expect(whatsappLink).toHaveAttribute("aria-disabled", "false");
    expect(whatsappLink).toHaveAttribute("target", "_blank");
    expect(whatsappLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("uses the freezer catalog through the three-screen WhatsApp order flow", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <ServiceOrderDialog
        complaints={freezerOrderComplaints}
        onClose={onClose}
        serviceName="Freezer"
        types={freezerTypes}
      />,
    );

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: "Pesan Service Freezer" }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Pilih jenis freezer" }),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "Pilih jenis freezer" }),
    );
    expect(
      within(dialog).getByRole("heading", {
        name: "Freezer Anda yang mana?",
      }),
    ).toBeInTheDocument();

    const typeGroup = within(dialog).getByRole("group", {
      name: "Pilihan jenis freezer",
    });
    expect(
      within(typeGroup).getAllByRole("button", {
        name: /Freezer Chest|Freezer Upright|Freezer Showcase|Freezer Box Mini/,
      }),
    ).toHaveLength(4);
    await user.click(
      within(typeGroup).getByRole("button", { name: "Freezer Chest" }),
    );
    expect(
      within(dialog).getByRole("button", { name: "Freezer Chest" }),
    ).toBeInTheDocument();
    await user.click(
      within(dialog).getByRole("button", { name: "Pilih keluhan" }),
    );
    expect(
      within(dialog).getByRole("heading", { name: "Apa kendalanya?" }),
    ).toBeInTheDocument();

    const complaintGroup = within(dialog).getByRole("group", {
      name: "Pilihan keluhan",
    });
    expect(
      within(complaintGroup).getAllByRole("button", {
        name: /Tidak dingin|Bunyi berisik|Air menetes|Es menumpuk|Mati total|Keluhan lainnya/,
      }),
    ).toHaveLength(6);
    await user.click(
      within(complaintGroup).getByRole("button", {
        name: "Tidak dingin",
      }),
    );

    const whatsappLink = within(dialog).getByRole("link", {
      name: "Lanjut ke WhatsApp",
    });
    const href = whatsappLink.getAttribute("href");
    expect(href).not.toBeNull();
    if (!href) {
      throw new Error("WhatsApp link must be available after both choices.");
    }

    expect(new URL(href).searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Freezer Chest. Keluhan: Tidak dingin.",
    );
    await user.click(whatsappLink);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("keeps the generic complaint valid in the WhatsApp message", async () => {
    const user = userEvent.setup();
    render(
      <ServiceOrderDialog
        complaints={freezerOrderComplaints}
        onClose={vi.fn()}
        serviceName="Freezer"
        types={freezerTypes}
      />,
    );

    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "Pilih jenis freezer" }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Freezer Box Mini" }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Pilih keluhan" }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Keluhan lainnya" }),
    );

    const href = within(dialog)
      .getByRole("link", { name: "Lanjut ke WhatsApp" })
      .getAttribute("href");
    expect(href).not.toBeNull();
    if (!href) {
      throw new Error("WhatsApp link must be available after both choices.");
    }

    expect(new URL(href).searchParams.get("text")).toBe(
      "Halo Prima Cooler, saya ingin service Freezer Box Mini. Keluhan: Keluhan lainnya.",
    );
  });

  it("uses a preselected refrigerator type in the summary", async () => {
    const user = userEvent.setup();
    renderDialog("dua-pintu");
    const dialog = await screen.findByRole("dialog");

    expect(
      within(dialog).getByRole("button", { name: "Kulkas 2 Pintu" }),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "Nanti saja" }),
    );

    expect(dialog).not.toHaveAttribute("open");
  });

  it("closes when the close button, Escape, or overlay is activated", async () => {
    const user = userEvent.setup();
    const closeByButton = renderDialog();
    const buttonDialog = await screen.findByRole("dialog");
    await user.click(
      within(buttonDialog).getByRole("button", {
        name: "Tutup popup pemesanan",
      }),
    );
    expect(closeByButton).toHaveBeenCalledOnce();
    expect(buttonDialog).not.toHaveAttribute("open");

    const closeByEscape = renderDialog();
    const escapeDialog = await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    expect(closeByEscape).toHaveBeenCalledOnce();
    expect(escapeDialog).not.toHaveAttribute("open");

    const closeByOverlay = renderDialog();
    const overlayDialog = await screen.findByRole("dialog");
    overlayDialog.click();
    expect(closeByOverlay).toHaveBeenCalledOnce();
    expect(overlayDialog).not.toHaveAttribute("open");
  });
});
