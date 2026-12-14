import { spawnSync } from "node:child_process";

const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");
const baseHref = `${cleanBase}/angular/`;

console.log(`[angular-build] Building static output with baseHref="${baseHref}"`);

const res = spawnSync(
  "pnpm",
  ["exec", "ng", "build", "--configuration=production", `--base-href=${baseHref}`],
  {
    stdio: "inherit",
    shell: process.platform === "win32"
  }
);

process.exit(res.status ?? 1);
