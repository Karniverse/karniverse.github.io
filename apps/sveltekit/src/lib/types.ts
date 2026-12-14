export type WindowId =
  | "identity"
  | "skills"
  | "career"
  | "education"
  | "links"
  | "terminal";

export interface WindowConfig {
  id: WindowId;
  fileName: string;
  shortLabel: string;
  pid: string;
  accent: "amber" | "cyan";
  x: number;
  y: number;
  w: number;
  h: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
}

export interface TerminalEntry {
  id: number;
  kind: "cmd" | "out" | "accent" | "err" | "sys";
  text: string;
}
