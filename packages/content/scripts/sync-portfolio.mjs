import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const PKG_ROOT = resolve(import.meta.dirname, "..");
const REPO_ROOT = resolve(PKG_ROOT, "../..");
const JSON_PATH = resolve(REPO_ROOT, "portfolio.json");
const OUT_TS_PATH = resolve(PKG_ROOT, "src/generated-portfolio.ts");

const raw = JSON.parse(readFileSync(JSON_PATH, "utf8"));

function extractHandle(id, val) {
  if (!val) return undefined;
  if (id === "gmail") return val;
  if (id === "discord") return "Community Invite";
  if (id === "facebook") return "Profile";
  try {
    const u = new URL(val);
    const seg = u.pathname.replace(/^\/+|\/+$/g, "").split("/").pop();
    if (!seg) return undefined;
    if (id === "github" || id === "twitter" || id === "instagram") {
      return seg.startsWith("@") ? seg : `@${seg}`;
    }
    return seg;
  } catch {
    return undefined;
  }
}

const SOCIAL_META = [
  ["github", "GitHub"],
  ["linkedin", "LinkedIn"],
  ["gmail", "Email"],
  ["youtube", "YouTube"],
  ["twitter", "X / Twitter"],
  ["instagram", "Instagram"],
  ["twitch", "Twitch"],
  ["discord", "Discord"],
  ["facebook", "Facebook"],
  ["gitlab", "GitLab"],
  ["medium", "Medium"],
  ["stackoverflow", "Stack Overflow"]
];

const links = raw.socialMediaLinks || {};
const socialList = [];
for (const [id, label] of SOCIAL_META) {
  const val = links[id];
  if (!val || typeof val !== "string" || !val.trim()) continue;
  const url = id === "gmail" && !val.startsWith("mailto:") ? `mailto:${val}` : val;
  socialList.push({
    id,
    label,
    url,
    handle: extractHandle(id, val)
  });
}

const experienceBars = (raw.techStack?.experience || []).map((item) => {
  const pctStr = String(item.progressPercentage ?? "0%");
  const parsed = Number.parseInt(pctStr.replace(/[^0-9]/g, ""), 10);
  const numericValue = Number.isFinite(parsed) ? Math.min(100, Math.max(0, parsed)) : 0;
  return {
    Stack: String(item.Stack ?? ""),
    progressPercentage: pctStr.includes("%") ? pctStr : `${numericValue}%`,
    numericValue
  };
});

const normalized = {
  ...raw,
  socialList,
  techStack: {
    ...(raw.techStack || { viewSkillBars: true, displayCodersrank: false }),
    experience: experienceBars
  }
};

const tsContent = `// AUTO-GENERATED from ../../portfolio.json by scripts/sync-portfolio.mjs. Do not edit directly.
import type { PortfolioData } from "./schema.js";

export const portfolioData: PortfolioData = ${JSON.stringify(normalized, null, 2)};
`;

writeFileSync(OUT_TS_PATH, tsContent, "utf8");
console.log(`[sync-portfolio] Synced ${JSON_PATH} -> src/generated-portfolio.ts`);
