import { Component, Show, createEffect, createMemo, createSignal, onCleanup } from "solid-js";
import { portfolioData } from "@chameleon/content";
import {
  WaveMode,
  activeFreqHz,
  activeMilestone,
  autoModulate,
  emitSignalPulse,
  oscWaveMode,
  prefersReducedMotion,
  selectWaveMode
} from "../state/signalBus";

const WAVE_MODES: WaveMode[] = ["SINE", "SAW", "PULSE"];

export const HeroModule: Component = () => {
  const { greeting, isHireable } = portfolioData;
  const [phase, setPhase] = createSignal(0);
  const [gain, setGain] = createSignal(78);

  createEffect(() => {
    if (!autoModulate() || prefersReducedMotion()) {
      return;
    }
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = 1.6 + (activeFreqHz() % 400) / 200;
      setPhase((p) => (p + dt * speed) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    onCleanup(() => cancelAnimationFrame(rafId));
  });

  const wavePath = createMemo(() => {
    const width = 360;
    const height = 128;
    const mid = height / 2;
    const amp = (gain() / 100) * 44;
    const cycles = 2.2 + (activeFreqHz() % 500) / 180;
    const mode = oscWaveMode();
    const p = phase();
    const points: string[] = [];
    const steps = 90;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = (t * width).toFixed(1);
      const angle = t * Math.PI * 2 * cycles + p;
      let sample = 0;
      if (mode === "SINE") {
        sample = Math.sin(angle);
      } else if (mode === "SAW") {
        const norm = ((angle / (Math.PI * 2)) % 1 + 1) % 1;
        sample = norm * 2 - 1;
      } else {
        sample = Math.sin(angle) >= 0 ? 0.92 : -0.92;
      }
      const y = (mid - sample * amp).toFixed(1);
      points.push(`${i === 0 ? "M" : "L"}${x},${y}`);
    }
    return points.join(" ");
  });

  const scrollToSection = (id: string, label: string) => {
    emitSignalPulse(label);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  return (
    <Show when={greeting.displayGreeting}>
      <section id="u01-hero" class="rack-module" aria-labelledby="hero-heading">
        <div class="rack-unit-bar">
          <div class="rack-unit-id">
            <span class="screw" aria-hidden="true" />
            <span>UNIT 01 // MASTER OSCILLATOR &amp; OPERATOR PROFILE</span>
          </div>
          <div class="rack-unit-status">
            <span class="status-pill" classList={{ "status-pill--hire": isHireable }}>
              <span class="status-led" aria-hidden="true" />
              {isHireable ? "AVAILABILITY: OPEN TO ROLES" : "MODE: FREELANCE & R&D ACTIVE"}
            </span>
          </div>
        </div>

        <div class="hero-grid">
          <div class="hero-copy">
            <div class="callsign-row">
              <span class="chrome-tag">CALLSIGN: {greeting.username.toUpperCase()}</span>
              <span class="chrome-tag chrome-tag--violet">EPOCH: {activeMilestone().yearLabel}</span>
            </div>

            <h1 id="hero-heading" class="hero-title">
              {greeting.title}
            </h1>

            <p class="hero-subtitle">{greeting.subTitle}</p>

            <div class="hero-actions">
              <button
                type="button"
                class="btn-chrome-lime"
                onClick={() => scrollToSection("u02-patchbay", "JUMP PATCHBAY")}
              >
                OPEN PATCHBAY MATRIX
              </button>
              <button
                type="button"
                class="btn-chrome-ghost"
                onClick={() => scrollToSection("u03-timeline", "JUMP TIMELINE")}
              >
                SCRUB TIMELINE
              </button>
              <Show when={greeting.resumeLink}>
                <a
                  class="btn-chrome-ghost"
                  href={greeting.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => emitSignalPulse("RESUME LINK")}
                >
                  DOWNLOAD SPEC SHEET
                </a>
              </Show>
            </div>
          </div>

          <div class="osc-chassis" aria-label="Interactive Master Signal Oscillator">
            <div class="osc-header">
              <span class="osc-label">OSC-A // CARRIER MONITOR</span>
              <span class="osc-readout">
                {activeFreqHz().toFixed(1)} Hz · {oscWaveMode()}
              </span>
            </div>

            <div class="osc-screen">
              <svg viewBox="0 0 360 128" class="osc-svg" role="img" aria-label={`Oscilloscope showing ${oscWaveMode()} waveform at ${activeFreqHz().toFixed(1)} Hz`}>
                <defs>
                  <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#A855F7" />
                    <stop offset="50%" stop-color="#B8FF2C" />
                    <stop offset="100%" stop-color="#A855F7" />
                  </linearGradient>
                </defs>
                {/* Reticle grid */}
                <g class="osc-grid" stroke="rgba(148, 163, 184, 0.18)" stroke-width="1">
                  <line x1="0" y1="32" x2="360" y2="32" stroke-dasharray="3 4" />
                  <line x1="0" y1="64" x2="360" y2="64" />
                  <line x1="0" y1="96" x2="360" y2="96" stroke-dasharray="3 4" />
                  <line x1="90" y1="0" x2="90" y2="128" stroke-dasharray="3 4" />
                  <line x1="180" y1="0" x2="180" y2="128" />
                  <line x1="270" y1="0" x2="270" y2="128" stroke-dasharray="3 4" />
                </g>
                <path
                  d={wavePath()}
                  fill="none"
                  stroke="url(#heroWaveGrad)"
                  stroke-width="2.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <div class="osc-controls">
              <div class="wave-selector" role="group" aria-label="Oscillator waveform">
                {WAVE_MODES.map((mode) => (
                  <button
                    type="button"
                    class="wave-btn"
                    classList={{ "wave-btn--active": oscWaveMode() === mode }}
                    aria-pressed={oscWaveMode() === mode}
                    onClick={() => selectWaveMode(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <label class="gain-control">
                <span class="gain-label">AMP {gain()}%</span>
                <input
                  type="range"
                  min="25"
                  max="100"
                  value={gain()}
                  aria-label="Oscillator amplitude gain"
                  onInput={(e) => {
                    setGain(Number(e.currentTarget.value));
                    emitSignalPulse("OSC GAIN");
                  }}
                />
              </label>

              <button
                type="button"
                class="ping-btn"
                onClick={() => {
                  setPhase((p) => (p + 1.1) % (Math.PI * 2));
                  emitSignalPulse("MANUAL PING");
                }}
              >
                PING
              </button>
            </div>
          </div>
        </div>
      </section>
    </Show>
  );
};
