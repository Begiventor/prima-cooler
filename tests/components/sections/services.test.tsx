import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Services } from "@/components/sections/services";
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

  it("links each service card to a prefilled WhatsApp consultation", () => {
    render(<Services />);

    for (const service of services) {
      const link = screen.getByRole("link", {
        name: `${service.title}, konsultasi melalui WhatsApp`,
      });
      const url = new URL(link.getAttribute("href") ?? "");

      expect(url.hostname).toBe("wa.me");
      expect(url.searchParams.get("text")).toBe(service.message);
    }
  });
});
