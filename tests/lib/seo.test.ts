import { describe, expect, it } from "vitest";
import { createPageMetadata } from "@/lib/seo";

describe("createPageMetadata", () => {
  it("builds standard, Open Graph, and Twitter metadata", () => {
    const metadata = createPageMetadata({
      title: "Jasa Service Kulkas | Prima Cooler",
      description: "Service kulkas dan freezer di Jabodetabek.",
      keywords: ["service kulkas", "service freezer"],
      ogImage: "/images/og.png",
    });

    expect(metadata).toMatchObject({
      title: "Jasa Service Kulkas | Prima Cooler",
      description: "Service kulkas dan freezer di Jabodetabek.",
      keywords: ["service kulkas", "service freezer"],
      openGraph: {
        title: "Jasa Service Kulkas | Prima Cooler",
        description: "Service kulkas dan freezer di Jabodetabek.",
        type: "website",
        locale: "id_ID",
        images: ["/images/og.png"],
      },
      twitter: {
        card: "summary_large_image",
        title: "Jasa Service Kulkas | Prima Cooler",
        description: "Service kulkas dan freezer di Jabodetabek.",
        images: ["/images/og.png"],
      },
    });
  });

  it("omits a canonical URL until a production domain is configured", () => {
    const metadata = createPageMetadata({
      title: "Home",
      description: "Homepage",
      canonicalPath: "/",
    });

    expect(metadata.alternates).toBeUndefined();
    expect(metadata.openGraph).not.toHaveProperty("url");
  });
});
