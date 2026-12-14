import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

export default defineConfig({
  plugins: [react()],
  base: `${cleanBase}/react/`,
  define: {
    "import.meta.env.VITE_CHAMELEON_BASE": JSON.stringify(rawBase)
  }
});
