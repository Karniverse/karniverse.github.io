import { FRAMEWORKS, normalizeBase, type FrameworkId } from "@chameleon/content";
import {
  FW_ORDER,
  JUST_SWITCHED_KEY,
  pickNextFramework,
  readState,
  writeState,
  type RefreshMode
} from "./state.js";

class ChameleonSwitcher extends HTMLElement {
  private shadow: ShadowRoot;
  private isOpen = false;
  private isMinimized = false;
  private copied = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  private get currentFw(): FrameworkId {
    const attr = this.getAttribute("data-fw");
    const winFw = (window as unknown as { __CHAMELEON__?: { fw?: string } }).__CHAMELEON__?.fw;
    const candidate = attr || winFw || "sveltekit";
    return FW_ORDER.includes(candidate as FrameworkId)
      ? (candidate as FrameworkId)
      : "sveltekit";
  }

  private get basePath(): string {
    const attr = this.getAttribute("data-base");
    const winBase = (window as unknown as { __CHAMELEON__?: { base?: string } }).__CHAMELEON__?.base;
    return normalizeBase(attr || winBase || "/");
  }

  connectedCallback(): void {
    try {
      this.isMinimized = localStorage.getItem("chameleon:minimized") === "1";
    } catch {
      this.isMinimized = false;
    }
    this.render();
    window.addEventListener("keydown", this.handleKeydown);
  }

  disconnectedCallback(): void {
    window.removeEventListener("keydown", this.handleKeydown);
  }

  private handleKeydown = (e: KeyboardEvent): void => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      this.isOpen = !this.isOpen;
      this.render();
    } else if (e.key === "Escape" && this.isOpen) {
      e.preventDefault();
      this.isOpen = false;
      this.render();
    }
  };

  private navigateTo(target: FrameworkId): void {
    const state = readState();
    if (this.currentFw && !state.history.includes(this.currentFw)) {
      state.history = [...state.history, this.currentFw].slice(-4);
    }
    state.current = target;
    writeState(state);
    try {
      sessionStorage.setItem(JUST_SWITCHED_KEY, target);
    } catch {
      // ignore
    }

    const curtain = this.shadow.querySelector(".morph-curtain") as HTMLElement | null;
    if (curtain) {
      const targetMeta = FRAMEWORKS.find((f) => f.id === target);
      if (targetMeta) {
        curtain.style.setProperty("--morph-accent", targetMeta.accent);
        const label = curtain.querySelector(".morph-label");
        if (label) label.textContent = `MORPHING → ${targetMeta.name.toUpperCase()} // ${targetMeta.codename}`;
      }
      curtain.classList.add("active");
      setTimeout(() => {
        window.location.assign(`${this.basePath}${target}/`);
      }, 210);
    } else {
      window.location.assign(`${this.basePath}${target}/`);
    }
  }

  private mutateNow(): void {
    const state = readState();
    const modeForPick = state.mode === "pinned" ? state.lastAutoMode : state.mode;
    const next = pickNextFramework(modeForPick, this.currentFw, state.history);
    this.navigateTo(next);
  }

  private setMode(mode: RefreshMode): void {
    const state = readState();
    state.mode = mode;
    if (mode === "rotate" || mode === "random") {
      state.lastAutoMode = mode;
    }
    state.current = this.currentFw;
    writeState(state);
    this.render();
  }

  private togglePin(): void {
    const state = readState();
    if (state.mode === "pinned") {
      this.setMode(state.lastAutoMode || "rotate");
    } else {
      this.setMode("pinned");
    }
  }

  private toggleMinimize(): void {
    this.isMinimized = !this.isMinimized;
    try {
      localStorage.setItem("chameleon:minimized", this.isMinimized ? "1" : "0");
    } catch {
      // ignore
    }
    this.render();
  }

  private async copyDirectUrl(): Promise<void> {
    const url = `${window.location.origin}${this.basePath}${this.currentFw}/`;
    try {
      await navigator.clipboard.writeText(url);
      this.copied = true;
      this.render();
      setTimeout(() => {
        this.copied = false;
        this.render();
      }, 1600);
    } catch {
      // ignore
    }
  }

  private render(): void {
    const fw = this.currentFw;
    const meta = FRAMEWORKS.find((f) => f.id === fw) ?? FRAMEWORKS[0];
    const state = readState();
    const isPinned = state.mode === "pinned";

    this.shadow.innerHTML = `
      <style>
        :host {
          all: initial;
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          position: fixed;
          z-index: 2147483647;
          --accent: ${meta.accent};
        }
        *, *::before, *::after {
          box-sizing: border-box;
        }
        .dock {
          position: fixed;
          right: 16px;
          bottom: 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px;
          border-radius: 999px;
          background: rgba(12, 14, 20, 0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255,255,255,0.05) inset;
          color: #f8fafc;
          max-width: calc(100vw - 32px);
        }
        .btn {
          appearance: none;
          border: 0;
          background: transparent;
          color: inherit;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font: inherit;
          font-size: 12px;
          font-weight: 600;
          border-radius: 999px;
          padding: 7px 11px;
          transition: background 140ms ease, transform 120ms ease, color 140ms ease;
          white-space: nowrap;
        }
        .btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
        .btn:active {
          transform: scale(0.96);
        }
        .btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
        .identity {
          padding: 6px 12px 6px 10px;
          background: rgba(255, 255, 255, 0.06);
        }
        .dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 10px var(--accent);
          flex-shrink: 0;
        }
        .fw-name {
          font-weight: 700;
          letter-spacing: 0.01em;
        }
        .fw-code {
          color: rgba(248, 250, 252, 0.65);
          font-size: 11px;
          font-weight: 500;
        }
        .icon-btn {
          padding: 7px 9px;
          min-width: 32px;
          min-height: 32px;
        }
        .pin-active {
          background: rgba(255, 255, 255, 0.16);
          color: var(--accent);
        }
        .kbd {
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(248, 250, 252, 0.8);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }
        .mini-orb {
          position: fixed;
          right: 16px;
          bottom: 16px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(12, 14, 20, 0.9);
          backdrop-filter: blur(12px);
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
        }
        .mini-orb:hover {
          transform: scale(1.06);
        }
        .mini-orb:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        /* Portal Modal */
        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(5, 7, 12, 0.72);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          animation: fadeIn 140ms ease-out;
        }
        .modal {
          width: min(760px, 100%);
          max-height: calc(100vh - 32px);
          overflow-y: auto;
          background: #0d1017;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 20px;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
          color: #f8fafc;
          padding: 20px;
        }
        .modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
        }
        .modal-title {
          margin: 0;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .modal-sub {
          margin: 4px 0 0;
          font-size: 12.5px;
          color: rgba(248, 250, 252, 0.68);
        }
        .close-btn {
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.05);
          color: #f8fafc;
          border-radius: 10px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        .close-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
        .mode-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 16px;
        }
        .mode-label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(248, 250, 252, 0.85);
        }
        .seg {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }
        .seg-btn {
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: transparent;
          color: rgba(248, 250, 252, 0.72);
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        .seg-btn.active {
          background: var(--accent);
          color: #090b10;
          border-color: var(--accent);
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 10px;
        }
        .card {
          text-align: left;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          padding: 14px;
          color: #f8fafc;
          cursor: pointer;
          transition: transform 140ms ease, border-color 140ms ease, background 140ms ease;
          display: flex;
          flex-direction: column;
          gap: 6px;
          position: relative;
        }
        .card:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.07);
          border-color: var(--card-accent);
        }
        .card.current {
          border-color: var(--card-accent);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 0 1px var(--card-accent) inset;
        }
        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .card-fw {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
        }
        .card-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--card-accent);
          box-shadow: 0 0 10px var(--card-accent);
        }
        .badge {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 2px 7px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
          color: rgba(248, 250, 252, 0.85);
        }
        .card.current .badge {
          background: var(--card-accent);
          color: #090b10;
        }
        .card-codename {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--card-accent);
        }
        .card-desc {
          font-size: 12px;
          line-height: 1.45;
          color: rgba(248, 250, 252, 0.72);
        }
        .modal-foot {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-size: 11.5px;
          color: rgba(248, 250, 252, 0.6);
        }
        .copy-btn {
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.06);
          color: #f8fafc;
          border-radius: 8px;
          padding: 5px 10px;
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .copy-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
        .morph-curtain {
          position: fixed;
          inset: 0;
          background: #07090e;
          opacity: 0;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 180ms ease;
          z-index: 2147483647;
        }
        .morph-curtain.active {
          opacity: 1;
          pointer-events: all;
        }
        .morph-label {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--morph-accent, #ffffff);
          padding: 12px 20px;
          border: 1px solid var(--morph-accent, #ffffff);
          border-radius: 8px;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 560px) {
          .fw-code, .kbd { display: none; }
          .dock { right: 10px; bottom: 10px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .morph-curtain, .backdrop, .card, .btn {
            transition: none !important;
            animation: none !important;
          }
        }
      </style>

      ${
        this.isMinimized
          ? `<button class="mini-orb" part="orb" aria-label="Expand Chameleon framework switcher" title="${meta.name} (${meta.codename}) — Click to expand">
               <span class="dot"></span>
             </button>`
          : `<div class="dock" role="region" aria-label="Chameleon framework switcher">
               <button class="btn identity" id="open-portal" aria-expanded="${this.isOpen}" title="Open 6-Framework Portal (Ctrl+K)">
                 <span class="dot"></span>
                 <span class="fw-name">${meta.name}</span>
                 <span class="fw-code">• ${meta.codename}</span>
                 <span class="kbd">⌘K</span>
               </button>
               <button class="btn icon-btn" id="mutate-btn" title="Switch to next framework now" aria-label="Switch to next framework now">↻</button>
               <button class="btn icon-btn ${isPinned ? "pin-active" : ""}" id="pin-btn" title="${
                 isPinned
                   ? "Pinned: Page refresh stays on this framework (click to auto-rotate on refresh)"
                   : "Auto-switch on F5/Refresh active (click to pin this framework)"
               }" aria-label="${isPinned ? "Unpin framework" : "Pin framework"}" aria-pressed="${isPinned}">
                 ${isPinned ? "🔒" : "🔓"}
               </button>
               <button class="btn icon-btn" id="min-btn" title="Minimize switcher" aria-label="Minimize switcher">−</button>
             </div>`
      }

      ${
        this.isOpen
          ? `<div class="backdrop" id="backdrop" role="dialog" aria-modal="true" aria-label="Framework Switcher Portal">
               <div class="modal">
                 <div class="modal-head">
                   <div>
                     <h2 class="modal-title">Chameleon // Multi-Framework Engine</h2>
                     <p class="modal-sub">Eight independent static builds, eight radical design universes, one shared portfolio.</p>
                   </div>
                   <button class="close-btn" id="close-portal" aria-label="Close portal">ESC</button>
                 </div>

                 <div class="mode-bar">
                   <span class="mode-label">On Browser Refresh (F5):</span>
                   <div class="seg" role="group" aria-label="Refresh behavior">
                     <button class="seg-btn ${state.mode === "rotate" ? "active" : ""}" data-mode="rotate">Auto-Rotate</button>
                     <button class="seg-btn ${state.mode === "random" ? "active" : ""}" data-mode="random">Chaos Random</button>
                     <button class="seg-btn ${state.mode === "pinned" ? "active" : ""}" data-mode="pinned">Pin Current</button>
                   </div>
                 </div>

                 <div class="grid">
                   ${FRAMEWORKS.map((item) => {
                     const active = item.id === fw;
                     return `
                       <button class="card ${active ? "current" : ""}" data-jump="${item.id}" style="--card-accent:${item.accent}">
                         <div class="card-top">
                           <span class="card-fw"><span class="card-dot"></span>${item.name}</span>
                           <span class="badge">${active ? "ACTIVE" : item.badgeText.split("•")[0].trim()}</span>
                         </div>
                         <span class="card-codename">${item.codename}</span>
                         <span class="card-desc">${item.tagline}</span>
                       </button>
                     `;
                   }).join("")}
                 </div>

                 <div class="modal-foot">
                   <span>Hit <strong>F5</strong> anytime to morph • <strong>Ctrl/Cmd + K</strong> to open portal</span>
                   <button class="copy-btn" id="copy-link">${this.copied ? "Copied!" : `Copy /${fw}/ link`}</button>
                 </div>
               </div>
             </div>`
          : ""
      }

      <div class="morph-curtain" aria-hidden="true">
        <div class="morph-label">MORPHING...</div>
      </div>
    `;

    this.shadow.querySelector(".mini-orb")?.addEventListener("click", () => this.toggleMinimize());
    this.shadow.getElementById("min-btn")?.addEventListener("click", () => this.toggleMinimize());
    this.shadow.getElementById("mutate-btn")?.addEventListener("click", () => this.mutateNow());
    this.shadow.getElementById("pin-btn")?.addEventListener("click", () => this.togglePin());
    this.shadow.getElementById("open-portal")?.addEventListener("click", () => {
      this.isOpen = true;
      this.render();
    });
    this.shadow.getElementById("close-portal")?.addEventListener("click", () => {
      this.isOpen = false;
      this.render();
    });
    this.shadow.getElementById("backdrop")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) {
        this.isOpen = false;
        this.render();
      }
    });
    this.shadow.getElementById("copy-link")?.addEventListener("click", () => {
      void this.copyDirectUrl();
    });
    this.shadow.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach((el) => {
      el.addEventListener("click", () => {
        const mode = el.dataset.mode as RefreshMode;
        if (mode) this.setMode(mode);
      });
    });
    this.shadow.querySelectorAll<HTMLButtonElement>("[data-jump]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = el.dataset.jump as FrameworkId;
        if (target === fw) {
          this.isOpen = false;
          this.render();
        } else if (target) {
          this.navigateTo(target);
        }
      });
    });
  }
}

if (!customElements.get("chameleon-switcher")) {
  customElements.define("chameleon-switcher", ChameleonSwitcher);
}
