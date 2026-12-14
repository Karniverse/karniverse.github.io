import type { FrameworkId } from "@chameleon/content";

export type RefreshMode = "rotate" | "random" | "pinned";

export interface ChameleonState {
  mode: RefreshMode;
  lastAutoMode: "rotate" | "random";
  current: FrameworkId | null;
  history: FrameworkId[];
}

export const STATE_STORAGE_KEY = "chameleon:state";
export const JUST_SWITCHED_KEY = "chameleon:just_switched";
export const FW_ORDER: FrameworkId[] = [
  "sveltekit",
  "nextjs",
  "react",
  "vue",
  "astro",
  "solid",
  "angular",
  "lit"
];

export function readState(): ChameleonState {
  const fallback: ChameleonState = {
    mode: "rotate",
    lastAutoMode: "rotate",
    current: null,
    history: []
  };
  try {
    const raw = localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ChameleonState>;
    return {
      mode:
        parsed.mode === "rotate" || parsed.mode === "random" || parsed.mode === "pinned"
          ? parsed.mode
          : "rotate",
      lastAutoMode: parsed.lastAutoMode === "random" ? "random" : "rotate",
      current:
        parsed.current && FW_ORDER.includes(parsed.current) ? parsed.current : null,
      history: Array.isArray(parsed.history)
        ? parsed.history.filter((id): id is FrameworkId => FW_ORDER.includes(id)).slice(-4)
        : []
    };
  } catch {
    return fallback;
  }
}

export function writeState(state: ChameleonState): void {
  try {
    localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function pickNextFramework(
  mode: RefreshMode,
  excludeId: FrameworkId | null,
  history: FrameworkId[] = []
): FrameworkId {
  if (mode === "random") {
    const tail = history.slice(-2);
    let pool = FW_ORDER.filter((id) => id !== excludeId && !tail.includes(id));
    if (pool.length === 0) {
      pool = FW_ORDER.filter((id) => id !== excludeId);
    }
    return pool[Math.floor(Math.random() * pool.length)] ?? FW_ORDER[0];
  }
  const idx = excludeId ? FW_ORDER.indexOf(excludeId) : -1;
  return FW_ORDER[(idx + 1) % FW_ORDER.length];
}
