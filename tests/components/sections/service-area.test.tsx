import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AreaLayanan } from "@/components/sections/area-layanan";
import { serviceAreas } from "@/modules/area-layanan/data";

describe("AreaLayanan", () => {
  it("lists all configured service areas and renders the coverage map", () => {
    const { container } = render(<AreaLayanan />);

    expect(container.querySelector("#area")).toHaveClass("bg-area-surface");
    expect(container.querySelector("#area")).toHaveClass("text-white");
    const areaList = screen.getByRole("list");
    const listedAreas = within(areaList)
      .getAllByRole("listitem")
      .map((item) => item.textContent?.replace("✓", "").trim());

    expect(listedAreas).toEqual(serviceAreas);
    expect(
      screen.getByRole("img", {
        name: "Peta jangkauan layanan Prima Cooler di wilayah Jabodetabek",
      }),
    ).toBeInTheDocument();
  });

  it("links the availability CTA to WhatsApp", () => {
    render(<AreaLayanan />);

    const link = screen.getByRole("link", { name: "Cek Ketersediaan" });
    const url = new URL(link.getAttribute("href") ?? "");

    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("ketersediaan teknisi");
    expect(link).toHaveClass("!text-brand-navy");
    expect(link).not.toHaveClass("hover:-translate-y-0.5");
  });
});
