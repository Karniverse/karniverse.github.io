import { defineConfig } from "vite";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

export default defineConfig({
  base: `${cleanBase}/lit/`,
  define: {
    "import.meta.env.VITE_CHAMELEON_BASE": JSON.stringify(rawBase)
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
