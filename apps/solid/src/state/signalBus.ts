import { createMemo, createSignal } from "solid-js";

export type WaveMode = "SINE" | "SAW" | "PULSE";

export interface PatchRoute {
  techIndices: number[];
  capabilityIndices: number[];
  busFreqOffset: number;
  voltage: string;
}

/**
 * Maps each softwareSkills index (0..7) to connected techStack.experience indices
 * and skillsSection.skills capability indices.
 */
export const PATCH_ROUTES: Record<number, PatchRoute> = {
  0: { techIndices: [0], capabilityIndices: [0], busFreqOffset: 165, voltage: "+4.6V" },          // TypeScript
  1: { techIndices: [0, 3], capabilityIndices: [0, 2], busFreqOffset: 240, voltage: "+4.9V" },    // Svelte
  2: { techIndices: [0, 1], capabilityIndices: [0, 1], busFreqOffset: 310, voltage: "+4.2V" },    // reactjs
  3: { techIndices: [0, 3], capabilityIndices: [0, 2], busFreqOffset: 340, voltage: "+4.8V" },    // nodejs
  4: { techIndices: [1, 3, 5], capabilityIndices: [1], busFreqOffset: 275, voltage: "+5.0V" },    // Rust
  5: { techIndices: [2, 3, 5], capabilityIndices: [1, 2], busFreqOffset: 195, voltage: "+4.5V" }, // python
  6: { techIndices: [3, 4], capabilityIndices: [0, 2], busFreqOffset: 110, voltage: "+4.7V" },    // Linux
  7: { techIndices: [4, 5], capabilityIndices: [2], busFreqOffset: 220, voltage: "+5.0V" }        // Arduino
};

export interface TimelineMilestone {
  tick: number;
  yearLabel: string;
  shortLabel: string;
  kind: "education" | "work";
  sourceIndex: number;
  channelId: string;
  freqBase: number;
  phaseNote: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    tick: 0,
    yearLabel: "2009",
    shortLabel: "2009",
    kind: "education",
    sourceIndex: 0,
    channelId: "CH-01A // MATRICULATION",
    freqBase: 209,
    phaseNote: "Mechanical Engineering Foundation"
  },
  {
    tick: 1,
    yearLabel: "2013",
    shortLabel: "2013",
    kind: "education",
    sourceIndex: 0,
    channelId: "CH-01B // GRADUATION",
    freqBase: 413,
    phaseNote: "First Class Distinction • CGPA 8.2"
  },
  {
    tick: 2,
    yearLabel: "2019",
    shortLabel: "2019",
    kind: "work",
    sourceIndex: 3,
    channelId: "CH-02 // OPERATIONS",
    freqBase: 619,
    phaseNote: "Offshore Team Manager & Operations Admin"
  },
  {
    tick: 3,
    yearLabel: "2024",
    shortLabel: "2024",
    kind: "work",
    sourceIndex: 2,
    channelId: "CH-03 // GENERATIVE AI",
    freqBase: 824,
    phaseNote: "Freelance AI Media & Prompt Specialist"
  },
  {
    tick: 4,
    yearLabel: "2025",
    shortLabel: "2025",
    kind: "work",
    sourceIndex: 1,
    channelId: "CH-04 // QA SIGNAL",
    freqBase: 940,
    phaseNote: "Freelance Video Game Playtester"
  },
  {
    tick: 5,
    yearLabel: "PRESENT",
    shortLabel: "NOW",
    kind: "work",
    sourceIndex: 0,
    channelId: "CH-05 // FULL-STACK",
    freqBase: 1080,
    phaseNote: "Independent Full-Stack & Systems Developer"
  }
];

const initialReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const [signalPulses, setSignalPulses] = createSignal(1);
const [lastSource, setLastSource] = createSignal("RACK INIT");
const [activeSkillIndex, setActiveSkillIndex] = createSignal<number | null>(1);
const [activeTimelineTick, setActiveTimelineTick] = createSignal(5);
const [oscWaveMode, setOscWaveMode] = createSignal<WaveMode>("SINE");
const [focusedTechIndex, setFocusedTechIndex] = createSignal<number | null>(null);
const [prefersReducedMotion, setPrefersReducedMotion] = createSignal(initialReducedMotion);
const [autoModulate, setAutoModulate] = createSignal(!initialReducedMotion);

if (typeof window !== "undefined") {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = (e: MediaQueryListEvent) => {
    setPrefersReducedMotion(e.matches);
    if (e.matches) {
      setAutoModulate(false);
    }
  };
  mq.addEventListener("change", onChange);
}

export function emitSignalPulse(source: string): void {
  setSignalPulses((count) => count + 1);
  setLastSource(source);
}

export function selectSkillJack(index: number | null): void {
  setActiveSkillIndex((prev) => (prev === index ? null : index));
  emitSignalPulse(index === null ? "PATCH CLEAR" : "PATCHBAY");
}

export function clearSkillJack(): void {
  setActiveSkillIndex(null);
  emitSignalPulse("PATCH CLEAR");
}

export function selectTimelineTick(tick: number): void {
  const clamped = Math.max(0, Math.min(TIMELINE_MILESTONES.length - 1, tick));
  setActiveTimelineTick(clamped);
  emitSignalPulse(`TIMELINE ${TIMELINE_MILESTONES[clamped].yearLabel}`);
}

export function selectWaveMode(mode: WaveMode): void {
  setOscWaveMode(mode);
  emitSignalPulse(`OSC ${mode}`);
}

export function selectFocusedTech(index: number | null): void {
  setFocusedTechIndex((prev) => (prev === index ? null : index));
  emitSignalPulse("FADER BUS");
}

export function toggleAutoModulate(): void {
  if (prefersReducedMotion()) return;
  setAutoModulate((prev) => !prev);
  emitSignalPulse("LFO MOD");
}

export const activePatchRoute = createMemo<PatchRoute | null>(() => {
  const idx = activeSkillIndex();
  if (idx === null) return null;
  return PATCH_ROUTES[idx] ?? null;
});

export const activeMilestone = createMemo<TimelineMilestone>(() => {
  return TIMELINE_MILESTONES[activeTimelineTick()] ?? TIMELINE_MILESTONES[5];
});

export const activeFreqHz = createMemo<number>(() => {
  const base = activeMilestone().freqBase;
  const routeOffset = activePatchRoute()?.busFreqOffset ?? 0;
  const modeOffset = oscWaveMode() === "SINE" ? 0 : oscWaveMode() === "SAW" ? 64 : 128;
  const faderOffset = focusedTechIndex() !== null ? (focusedTechIndex()! + 1) * 18 : 0;
  return base + routeOffset + modeOffset + faderOffset;
});

export {
  signalPulses,
  lastSource,
  activeSkillIndex,
  activeTimelineTick,
  oscWaveMode,
  focusedTechIndex,
  prefersReducedMotion,
  autoModulate
};
