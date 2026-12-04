import { render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SnowfallEffect } from "@/components/ui/snowfall-effect";

describe("SnowfallEffect", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("loads the snowfall sprite on mount when motion is allowed", async () => {
    const matchMedia = vi.fn(
      (): MediaQueryList =>
        ({
          matches: false,
          media: "(prefers-reduced-motion: reduce)",
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(() => true),
        }) as MediaQueryList,
    );
    const snowfallSprite = document.createElement("img");
    const imageConstructor = vi
      .spyOn(window, "Image")
      .mockImplementation(function ImageMock() {
        return snowfallSprite;
      });

    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    vi.stubGlobal("matchMedia", matchMedia);

    const { container } = render(<SnowfallEffect />);

    await waitFor(() => {
      expect(container.querySelector("canvas")).toBeInTheDocument();
      expect(imageConstructor).toHaveBeenCalled();
    });

    expect(snowfallSprite.src).toContain("snowflake-particle");
  });

  it("does not schedule animation when reduced motion is preferred", async () => {
    const requestAnimationFrame = vi.fn(() => 1);
    const matchMedia = vi.fn(
      (): MediaQueryList =>
        ({
          matches: true,
          media: "(prefers-reduced-motion: reduce)",
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(() => true),
        }) as MediaQueryList,
    );
    vi.stubGlobal("matchMedia", matchMedia);
    vi.stubGlobal("requestAnimationFrame", requestAnimationFrame);

    const { container } = render(<SnowfallEffect />);

    await waitFor(() => {
      expect(container.querySelector("canvas")).toBeInTheDocument();
    });

    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(requestAnimationFrame).not.toHaveBeenCalled();
  });
});
