import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Advantages } from "@/components/sections/advantages";
import { advantages } from "@/modules/home/content";

describe("Advantages", () => {
  it("renders the section heading and all five advantage cards", () => {
    render(<Advantages />);

    expect(
      screen.getByRole("heading", { name: "Keunggulan Prima Cooler" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(advantages.length);

    for (const advantage of advantages) {
      expect(
        screen.getByRole("heading", { name: advantage.title, level: 3 }),
      ).toBeInTheDocument();
    }
  });
});
