import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

export default defineConfig({
  plugins: [vue()],
  base: `${cleanBase}/vue/`,
  define: {
    "import.meta.env.VITE_CHAMELEON_BASE": JSON.stringify(rawBase)
  }
});
