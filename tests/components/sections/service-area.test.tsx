import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ServiceArea } from "@/components/sections/service-area";
import { areas } from "@/modules/home/content";

describe("ServiceArea", () => {
  it("lists all configured service areas and renders the coverage map", () => {
    const { container } = render(<ServiceArea />);

    expect(container.querySelector("#area")).toHaveClass("bg-brand-teal");
    expect(container.querySelector("#area")).toHaveClass("text-on-area");
    const areaList = screen.getByRole("list");
    const listedAreas = within(areaList)
      .getAllByRole("listitem")
      .map((item) => item.textContent?.replace("✓", "").trim());

    expect(listedAreas).toEqual(areas);
    expect(
      screen.getByRole("img", { name: "Peta cakupan layanan Jabodetabek" }),
    ).toBeInTheDocument();
  });

  it("links the availability CTA to WhatsApp", () => {
    render(<ServiceArea />);

    const link = screen.getByRole("link", { name: "Cek Ketersediaan" });
    const url = new URL(link.getAttribute("href") ?? "");

    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("area saya");
  });
});
