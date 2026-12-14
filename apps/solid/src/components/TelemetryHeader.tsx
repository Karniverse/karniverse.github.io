import { Component } from "solid-js";
import {
  activeFreqHz,
  autoModulate,
  emitSignalPulse,
  lastSource,
  prefersReducedMotion,
  signalPulses,
  toggleAutoModulate
} from "../state/signalBus";

export const TelemetryHeader: Component = () => {
  const jumpTo = (id: string, label: string) => {
    emitSignalPulse(`NAV ${label}`);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <header class="telemetry-header" aria-label="Live Signal Pulse Telemetry Header">
      <div class="telemetry-inner">
        <div class="telemetry-brand">
          <span class="chrome-badge" aria-hidden="true">
            <span class="led-dot" classList={{ "led-dot--pulse": autoModulate() }} />
          </span>
          <div class="telemetry-title-group">
            <span class="telemetry-title">SIGNAL RACK</span>
            <span class="telemetry-sub">SOLID 1.9 // FINE-GRAINED SYNTH</span>
          </div>
        </div>

        <nav class="telemetry-nav" aria-label="Rack module navigation">
          <button type="button" class="nav-pill" onClick={() => jumpTo("u01-hero", "U-01")}>
            U-01
          </button>
          <button type="button" class="nav-pill" onClick={() => jumpTo("u02-patchbay", "U-02")}>
            U-02
          </button>
          <button type="button" class="nav-pill" onClick={() => jumpTo("u03-timeline", "U-03")}>
            U-03
          </button>
          <button type="button" class="nav-pill" onClick={() => jumpTo("u04-comms", "U-04")}>
            U-04
          </button>
        </nav>

        <div class="telemetry-meters" role="status" aria-live="polite">
          <div class="meter-cell">
            <span class="meter-label">SIGNALS</span>
            <span class="meter-value meter-value--lime">{String(signalPulses()).padStart(4, "0")}</span>
          </div>
          <div class="meter-cell">
            <span class="meter-label">FREQ</span>
            <span class="meter-value meter-value--violet">{activeFreqHz().toFixed(1)} Hz</span>
          </div>
          <div class="meter-cell meter-cell--wide">
            <span class="meter-label">SOURCE</span>
            <span class="meter-value">{lastSource()}</span>
          </div>
          <button
            type="button"
            class="lfo-toggle"
            classList={{ "lfo-toggle--active": autoModulate() }}
            disabled={prefersReducedMotion()}
            aria-pressed={autoModulate()}
            onClick={toggleAutoModulate}
            title={
              prefersReducedMotion()
                ? "Disabled due to prefers-reduced-motion"
                : "Toggle live oscilloscope LFO modulation"
            }
          >
            <span class="lfo-dot" aria-hidden="true" />
            <span>{prefersReducedMotion() ? "REDUCED" : autoModulate() ? "LFO ON" : "LFO OFF"}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
