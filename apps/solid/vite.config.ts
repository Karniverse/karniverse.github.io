import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

export default defineConfig({
  plugins: [solid()],
  base: `${cleanBase}/solid/`,
  define: {
    "import.meta.env.VITE_CHAMELEON_BASE": JSON.stringify(rawBase)
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
