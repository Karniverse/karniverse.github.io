import { defineConfig } from "astro/config";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

export default defineConfig({
  output: "static",
  base: `${cleanBase}/astro`,
  trailingSlash: "always",
  vite: {
    define: {
      "import.meta.env.PUBLIC_CHAMELEON_BASE": JSON.stringify(rawBase)
    }
  }
});
