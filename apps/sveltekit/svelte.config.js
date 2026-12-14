import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({
      pages: "build",
      assets: "build",
      fallback: undefined,
      precompress: false,
      strict: true
    }),
    paths: {
      base: `${cleanBase}/sveltekit`
    },
    prerender: {
      handleHttpError: ({ path, message }) => {
        if (path.startsWith(`${cleanBase}/shared/assets/`)) {
          return;
        }
        throw new Error(message);
      }
    }
  }
};

export default config;
