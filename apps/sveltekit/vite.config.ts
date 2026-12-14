import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

const rawBase = process.env.CHAMELEON_BASE || "/";

export default defineConfig({
  plugins: [sveltekit()],
  define: {
    "import.meta.env.VITE_CHAMELEON_BASE": JSON.stringify(rawBase)
  }
});
