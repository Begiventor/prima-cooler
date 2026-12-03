import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";

describe("WhatsappIcon", () => {
  it("renders a decorative scalable SVG icon", () => {
    const { container } = render(<WhatsappIcon className="size-5" />);
    const icon = container.querySelector("svg");

    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveAttribute("viewBox", "0 0 24 24");
    expect(icon).toHaveClass("size-5");
  });
});
