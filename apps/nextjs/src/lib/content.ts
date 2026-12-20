import {
  normalizeBase,
  portfolioData,
  resolveSharedAsset,
  type ProficiencyBar,
  type SoftwareSkill,
} from "@chameleon/content";

export { normalizeBase, portfolioData, resolveSharedAsset };
export type { ProficiencyBar, SoftwareSkill };

export const BUILD_BASE = process.env.NEXT_PUBLIC_CHAMELEON_BASE || "/";

/**
 * Resolves a shared portfolio asset (e.g. anna.png, AI.png, brightwayr.png, confidential2.jpg)
 * against the configured CHAMELEON_BASE.
 */
export function getSharedAssetSrc(filename: string): string {
  return resolveSharedAsset(filename, BUILD_BASE);
}

export type TelemetryCategory = "ALL" | "HARDWARE" | "SYSTEMS" | "WEB_MEDIA";

export interface EnrichedProficiency extends ProficiencyBar {
  code: string;
  category: Exclude<TelemetryCategory, "ALL">;
  categoryLabel: string;
}

export function classifyProficiency(
  item: ProficiencyBar,
  index: number
): EnrichedProficiency {
  const lower = item.Stack.toLowerCase();
  let category: Exclude<TelemetryCategory, "ALL"> = "SYSTEMS";
  let categoryLabel = "SYSTEMS & OPS";

  if (
    lower.includes("iot") ||
    lower.includes("arduino") ||
    lower.includes("circuit") ||
    lower.includes("machine") ||
    lower.includes("hardware")
  ) {
    category = "HARDWARE";
    categoryLabel = "HARDWARE & MECH";
  } else if (
    lower.includes("full-stack") ||
    lower.includes("svelte") ||
    lower.includes("react") ||
    lower.includes("typescript") ||
    lower.includes("html") ||
    lower.includes("css") ||
    lower.includes("javascript") ||
    lower.includes("photo") ||
    lower.includes("av editing")
  ) {
    category = "WEB_MEDIA";
    categoryLabel = "WEB & APPS";
  }

  return {
    ...item,
    code: `CAL-${String(index + 1).padStart(2, "0")}`,
    category,
    categoryLabel,
  };
}

export interface SkillSpecMeta {
  code: string;
  discipline: string;
  usage: string;
}

const SKILL_SPEC_MAP: Record<string, SkillSpecMeta> = {
  typescript: {
    code: "FE-01",
    discipline: "Type-Safe Full-Stack",
    usage: "End-to-end typed web applications, API proxies, and monorepo tooling.",
  },
  svelte: {
    code: "FE-02",
    discipline: "Full-Stack Web Apps",
    usage: "Production SvelteKit sites & PWAs deployed on Cloudflare Pages and Node.",
  },
  reactjs: {
    code: "UI-03",
    discipline: "Component Architecture",
    usage: "Desktop UIs (Kartix Tauri frontend) and modular web dashboards.",
  },
  nodejs: {
    code: "RT-04",
    discipline: "Backend & Runtime",
    usage: "Server-side adapters, API relays, build pipelines, and automation tools.",
  },
  rust: {
    code: "SY-05",
    discipline: "Native & CLI Systems",
    usage: "Tauri video converters (Kartix), Win32/Direct2D monitors (RustBar), static musl CLIs.",
  },
  python: {
    code: "AI-06",
    discipline: "AI/CV & Automation",
    usage: "InsightFace + Ollama vision sorting pipelines, FFmpeg tooling, and SBC daemons.",
  },
  linux: {
    code: "OP-07",
    discipline: "Servers & Homelab",
    usage: "Orange Pi SBC infra, systemd services, Samba storage, and Cloudflare Tunnels.",
  },
  arduino: {
    code: "HW-08",
    discipline: "Embedded Firmware",
    usage: "Custom WiFi Macro Keypad (WIFIDuck-inspired), ESP32/HID & hardware prototyping.",
  },
  html: {
    code: "FE-09",
    discipline: "Semantic Markup",
    usage: "Accessible document structures and clean static web interfaces.",
  },
  css: {
    code: "FE-10",
    discipline: "Editorial Layout",
    usage: "Responsive grid architecture, typography systems & visual craft.",
  },
  javascript: {
    code: "FE-11",
    discipline: "Interactive Logic",
    usage: "Client-side diagnostics, DOM interactivity, and browser tooling.",
  },
  npm: {
    code: "PK-12",
    discipline: "Package Ecosystem",
    usage: "Dependency orchestration and modular JavaScript workspaces.",
  },
};

export function getSkillSpecMeta(skill: SoftwareSkill, index: number): SkillSpecMeta {
  const key = skill.skillName.toLowerCase().trim();
  return (
    SKILL_SPEC_MAP[key] ?? {
      code: `TK-${String(index + 1).padStart(2, "0")}`,
      discipline: "Technical Stack",
      usage: `${skill.skillName} engineering & project implementation.`,
    }
  );
}

/**
 * Splits the first alphabetic letter from a body paragraph for editorial drop-cap styling.
 */
export function splitDropCap(text: string): { firstChar: string; rest: string } {
  const trimmed = text.trim();
  if (!trimmed) return { firstChar: "", rest: "" };
  return {
    firstChar: trimmed.charAt(0),
    rest: trimmed.slice(1),
  };
}
