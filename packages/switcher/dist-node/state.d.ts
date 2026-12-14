import type { FrameworkId } from "@chameleon/content";
export type RefreshMode = "rotate" | "random" | "pinned";
export interface ChameleonState {
    mode: RefreshMode;
    lastAutoMode: "rotate" | "random";
    current: FrameworkId | null;
    history: FrameworkId[];
}
export declare const STATE_STORAGE_KEY = "chameleon:state";
export declare const JUST_SWITCHED_KEY = "chameleon:just_switched";
export declare const FW_ORDER: FrameworkId[];
export declare function readState(): ChameleonState;
export declare function writeState(state: ChameleonState): void;
export declare function pickNextFramework(mode: RefreshMode, excludeId: FrameworkId | null, history?: FrameworkId[]): FrameworkId;
