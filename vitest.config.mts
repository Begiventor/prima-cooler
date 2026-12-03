import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const rootDirectory = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: "vitest-next-static-image-data",
      enforce: "pre",
      load(id) {
        if (!/\.(?:png|jpe?g|gif|webp|avif|svg)(?:\?.*)?$/i.test(id)) {
          return;
        }

        const assetPath = id.replace(/\?.*$/, "");
        return `export default { src: ${JSON.stringify(assetPath)} };`;
      },
    },
  ],
  resolve: {
    alias: {
      "@": resolve(rootDirectory, "src"),
    },
  },
  test: {
    clearMocks: true,
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    setupFiles: ["./tests/setup.ts"],
  },
});
