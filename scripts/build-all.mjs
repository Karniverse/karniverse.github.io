import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const rawBase = process.env.CHAMELEON_BASE || "/";

function run(cmd, args, extraEnv = {}) {
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, CHAMELEON_BASE: rawBase, ...extraEnv }
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

console.log(`[build-all] Building shared packages (CHAMELEON_BASE="${rawBase}")...`);
run("pnpm", ["--filter", "@chameleon/content", "build"]);
run("pnpm", ["--filter", "@chameleon/switcher", "build"]);

const APPS = ["sveltekit", "nextjs", "react", "vue", "astro", "solid", "angular", "lit"];
for (const app of APPS) {
  const pkgPath = join(ROOT, "apps", app, "package.json");
  if (!existsSync(pkgPath)) {
    console.log(`[build-all] Skipping apps/${app} (not scaffolded yet)`);
    continue;
  }
  console.log(`[build-all] Building @chameleon/${app}...`);
  run("pnpm", ["--filter", `@chameleon/${app}`, "build"]);
}

const allExist = APPS.every((app) => existsSync(join(ROOT, "apps", app, "package.json")));
run("node", ["scripts/assemble-dist.mjs", ...(allExist ? [] : ["--partial"])]);
