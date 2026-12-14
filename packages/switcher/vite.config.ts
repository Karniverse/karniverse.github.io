import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/switcher-el.ts"),
      name: "ChameleonSwitcher",
      formats: ["es"],
      fileName: () => "switcher.js"
    },
    outDir: "dist",
    emptyOutDir: true,
    minify: "esbuild"
  }
});
