import { useState } from "react";
import type { ProficiencyBar, TechStackSection } from "@chameleon/content";
import { GlassCard } from "./GlassCard";

interface TelemetryEqualizerTileProps {
  techStack: TechStackSection;
}

function getSignalBand(value: number): string {
  if (value >= 90) return "PEAK // PRIMARY";
  if (value >= 75) return "HIGH // NOMINAL";
  return "ACTIVE // CALIBRATED";
}

export function TelemetryEqualizerTile({ techStack }: TelemetryEqualizerTileProps) {
  const [focusedBar, setFocusedBar] = useState<ProficiencyBar | null>(null);

  return (
    <GlassCard id="telemetry" className="span-telemetry" ariaLabelledBy="telemetry-heading">
      <div className="tile-kicker">
        <span className="tile-kicker-bar" aria-hidden="true" />
        <span>NODE 04 // TELEMETRY EQUALIZER</span>
      </div>
      <h2 id="telemetry-heading" className="tile-title">
        Proficiency Harmonics
      </h2>

      <div className="eq-hud-banner" aria-live="polite">
        <span>{focusedBar ? getSignalBand(focusedBar.numericValue) : "HOVER OR FOCUS BAR"}</span>
        <span className="eq-hud-readout">
          {focusedBar ? `${focusedBar.progressPercentage} LOCKED` : "6 CHANNELS ACTIVE"}
        </span>
      </div>

      <div className="eq-list" role="list" aria-label="Technical proficiency equalizer">
        {techStack.experience.map((item, idx) => {
          const isActive = focusedBar?.Stack === item.Stack;
          return (
            <button
              key={item.Stack}
              type="button"
              role="listitem"
              className={`eq-row ${isActive ? "is-active" : ""}`.trim()}
              onMouseEnter={() => setFocusedBar(item)}
              onMouseLeave={() => setFocusedBar(null)}
              onFocus={() => setFocusedBar(item)}
              onBlur={() => setFocusedBar(null)}
              onClick={() => setFocusedBar((prev) => (prev?.Stack === item.Stack ? null : item))}
              aria-label={`${item.Stack}: ${item.progressPercentage}`}
            >
              <div className="eq-row-head">
                <span className="eq-label">{item.Stack}</span>
                <span className="eq-value">{item.progressPercentage}</span>
              </div>
              <div
                className="eq-track"
                role="progressbar"
                aria-valuenow={item.numericValue}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={item.Stack}
              >
                <div
                  className="eq-fill"
                  style={{
                    width: `${item.numericValue}%`,
                    animationDelay: `${idx * 0.28}s`
                  }}
                />
                <div className="eq-segments-overlay" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}
