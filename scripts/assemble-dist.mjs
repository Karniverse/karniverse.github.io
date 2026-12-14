import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { buildHeadGuardScript } from "../packages/switcher/dist-node/head-guard.js";
import { normalizeBase } from "../packages/content/dist/index.js";
import { injectChameleonIntoFrameworkDir } from "./inject-chameleon.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const rawBase = process.env.CHAMELEON_BASE || "/";
const base = normalizeBase(rawBase);
const allowPartial = process.argv.includes("--partial");

const APP_OUTPUTS = [
  { id: "sveltekit", dir: join(ROOT, "apps/sveltekit/build") },
  { id: "nextjs", dir: join(ROOT, "apps/nextjs/out") },
  { id: "react", dir: join(ROOT, "apps/react/dist") },
  { id: "vue", dir: join(ROOT, "apps/vue/dist") },
  { id: "astro", dir: join(ROOT, "apps/astro/dist") },
  { id: "solid", dir: join(ROOT, "apps/solid/dist") },
  { id: "angular", dir: join(ROOT, "apps/angular/dist") },
  { id: "lit", dir: join(ROOT, "apps/lit/dist") }
];

rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, "shared/assets"), { recursive: true });

// 1. .nojekyll for GitHub Pages (_next, _app)
writeFileSync(join(DIST, ".nojekyll"), "", "utf8");

// 2. Root dispatcher index.html & 404.html
const routerIndexTpl = readFileSync(join(ROOT, "packages/router/index.html"), "utf8");
const rootGuard = buildHeadGuardScript(null, base);
const routerIndex = routerIndexTpl
  .replace("{{HEAD_GUARD}}", rootGuard)
  .replaceAll("{{BASE}}", base);
writeFileSync(join(DIST, "index.html"), routerIndex, "utf8");

const router404Tpl = readFileSync(join(ROOT, "packages/router/404.html"), "utf8");
writeFileSync(
  join(DIST, "404.html"),
  router404Tpl.replaceAll("{{BASE_JSON}}", JSON.stringify(base)),
  "utf8"
);

// 3. Shared switcher bundle & shared portfolio assets
cpSync(join(ROOT, "packages/switcher/dist/switcher.js"), join(DIST, "shared/switcher.js"));
cpSync(join(ROOT, "packages/content/assets"), join(DIST, "shared/assets"), { recursive: true });

// 4. Merge each framework static output and inject guard + switcher
let assembledCount = 0;
for (const app of APP_OUTPUTS) {
  if (!existsSync(app.dir)) {
    if (allowPartial) {
      console.log(`[assemble] Skipping ${app.id} (not built yet)`);
      continue;
    }
    throw new Error(`Missing build output for "${app.id}" at ${app.dir}`);
  }
  const dest = join(DIST, app.id);
  cpSync(app.dir, dest, { recursive: true });
  const htmlCount = injectChameleonIntoFrameworkDir(dest, app.id, base);
  assembledCount++;
  console.log(`[assemble] Mounted /${app.id}/ (${htmlCount} HTML file${htmlCount === 1 ? "" : "s"} injected)`);
}

console.log(`[assemble] Done! Base="${base}", Frameworks=${assembledCount}/8 -> ${DIST}`);
