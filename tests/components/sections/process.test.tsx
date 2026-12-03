import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Process } from "@/components/sections/process";
import { processSteps } from "@/modules/home/content";

describe("Process", () => {
  it("renders the workflow in the configured order", () => {
    render(<Process />);

    const steps = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map((item) => item.textContent?.trim());

    expect(steps).toEqual(
      processSteps.map((step, index) => `${index + 1}${step}`),
    );
  });
});
