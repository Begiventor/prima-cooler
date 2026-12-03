import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Brands } from "@/components/sections/brands";
import { brands } from "@/modules/home/content";

describe("Brands", () => {
  it("renders all configured brand logos with descriptive alternatives", () => {
    render(<Brands />);

    const logos = screen.getAllByRole("img", { name: /^Logo / });

    expect(logos).toHaveLength(brands.length);
    for (const brand of brands) {
      expect(
        screen.getByRole("img", { name: `Logo ${brand}` }),
      ).toBeInTheDocument();
    }
  });
});
