"use client";

import dynamic from "next/dynamic";

export const SnowfallEffect = dynamic(
  () =>
    import("@/components/ui/snowfall-canvas").then(
      (module) => module.SnowfallCanvas,
    ),
  { ssr: false },
);
