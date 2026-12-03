import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import type { ComponentProps } from "react";
import type { StaticImageData } from "next/image";
import { afterEach, vi } from "vitest";

type MockImageProps = ComponentProps<"img"> & {
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  src: string | StaticImageData;
};

vi.mock("next/image", async () => {
  const { createElement } = await import("react");

  function MockNextImage({ src, ...props }: MockImageProps) {
    const imageProps = { ...props };
    Reflect.deleteProperty(imageProps, "fill");
    Reflect.deleteProperty(imageProps, "priority");
    Reflect.deleteProperty(imageProps, "quality");

    return createElement("img", {
      ...imageProps,
      src: typeof src === "string" ? src : src.src,
    });
  }

  return { default: MockNextImage };
});

Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
  configurable: true,
  value(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  },
});

Object.defineProperty(HTMLDialogElement.prototype, "close", {
  configurable: true,
  value(this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close", { bubbles: true }));
  },
});

afterEach(() => {
  cleanup();
  document.documentElement.classList.remove("dark");
  document.documentElement.removeAttribute("data-theme");
  window.localStorage.clear();
});
