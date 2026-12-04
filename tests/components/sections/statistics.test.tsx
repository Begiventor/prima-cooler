import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Statistics } from "@/components/sections/statistics";

describe("Statistics", () => {
  it("renders the configured figures and derives operating hours from config", () => {
    render(<Statistics />);

    expect(screen.getByText("1.500+")).toBeInTheDocument();
    expect(screen.getByText("2.500+")).toBeInTheDocument();
    expect(screen.getByText("Setiap Hari 24 Jam")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText("jam operasional")).toBeInTheDocument();
  });
});
