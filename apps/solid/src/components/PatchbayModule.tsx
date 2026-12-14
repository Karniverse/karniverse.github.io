import { Component, For, Show, createMemo } from "solid-js";
import { portfolioData } from "@chameleon/content";
import {
  PATCH_ROUTES,
  activePatchRoute,
  activeSkillIndex,
  clearSkillJack,
  focusedTechIndex,
  selectFocusedTech,
  selectSkillJack
} from "../state/signalBus";
import { SkillIcon } from "./Icons";

export const PatchbayModule: Component = () => {
  const { skillsSection, techStack } = portfolioData;

  const activeSkill = createMemo(() => {
    const idx = activeSkillIndex();
    if (idx === null) return null;
    return skillsSection.softwareSkills[idx] ?? null;
  });

  const isTechRouted = (techIdx: number) => {
    const route = activePatchRoute();
    return route ? route.techIndices.includes(techIdx) : false;
  };

  const isCapRouted = (capIdx: number) => {
    const route = activePatchRoute();
    return route ? route.capabilityIndices.includes(capIdx) : false;
  };

  // Compute deterministic Y coordinates in the 96x400 routing bridge viewBox
  const cablePaths = createMemo(() => {
    const skillIdx = activeSkillIndex();
    if (skillIdx === null) return [];
    const route = PATCH_ROUTES[skillIdx];
    if (!route) return [];

    const skillRow = Math.floor(skillIdx / 2); // 0..3
    const startY = 46 + skillRow * 92;

    return route.techIndices.map((techIdx, order) => {
      const endY = 34 + techIdx * 66;
      const c1x = 42 + order * 6;
      const c2x = 58 - order * 6;
      return {
        techIdx,
        d: `M 0 ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, 96 ${endY}`,
        startY,
        endY,
        isPrimary: order === 0
      };
    });
  });

  const isVisible = () => skillsSection.display || techStack.viewSkillBars;

  return (
    <Show when={isVisible()}>
      <section id="u02-patchbay" class="rack-module" aria-labelledby="patchbay-heading">
        <div class="rack-unit-bar">
          <div class="rack-unit-id">
            <span class="screw" aria-hidden="true" />
            <span>UNIT 02 // MODULAR PATCHBAY &amp; PROFICIENCY FADERS</span>
          </div>
          <div class="rack-unit-status">
            <Show
              when={activeSkill()}
              fallback={<span class="patch-summary">PATCHBAY: UNPATCHED (SELECT A JACK)</span>}
            >
              {(skill) => (
                <div class="patch-active-bar">
                  <span class="patch-summary patch-summary--active">
                    ROUTED: {skill().skillName.toUpperCase()} ({activePatchRoute()?.voltage})
                  </span>
                  <button type="button" class="clear-patch-btn" onClick={clearSkillJack}>
                    UNPATCH
                  </button>
                </div>
              )}
            </Show>
          </div>
        </div>

        <Show when={skillsSection.display}>
          <div class="module-intro">
            <div>
              <h2 id="patchbay-heading" class="module-title">
                {skillsSection.title}
              </h2>
              <p class="module-subtitle">{skillsSection.subTitle}</p>
            </div>
            <div class="patch-legend" aria-hidden="true">
              <span class="legend-chip legend-chip--lime">● CV ROUTED</span>
              <span class="legend-chip legend-chip--violet">● HARMONIC BUS</span>
            </div>
          </div>
        </Show>

        <div class="patchbay-layout">
          {/* Left Bay: Software Skills Patch Jacks */}
          <Show when={skillsSection.display}>
            <div class="patch-panel">
              <div class="subpanel-header">
                <span>INPUT JACKS // SOFTWARE &amp; HARDWARE STACK</span>
                <span class="subpanel-hint">CLICK JACK TO ROUTE</span>
              </div>

              <div class="jacks-grid" role="group" aria-label="Software skill patchbay jacks">
                <For each={skillsSection.softwareSkills}>
                  {(skill, index) => {
                    const isActive = () => activeSkillIndex() === index();
                    return (
                      <button
                        type="button"
                        class="patch-jack"
                        classList={{ "patch-jack--active": isActive() }}
                        aria-pressed={isActive()}
                        onClick={() => selectSkillJack(index())}
                      >
                        <div class="jack-top">
                          <span class="jack-port" aria-hidden="true">
                            <span class="jack-hole" />
                          </span>
                          <span class="jack-led" aria-hidden="true" />
                        </div>
                        <div class="jack-icon-wrap">
                          <SkillIcon name={skill.skillName} class="jack-svg" />
                        </div>
                        <span class="jack-name">{skill.skillName}</span>
                        <span class="jack-code">
                          IN-0{index() + 1} · {PATCH_ROUTES[index()]?.voltage ?? "+5.0V"}
                        </span>
                      </button>
                    );
                  }}
                </For>
              </div>
            </div>
          </Show>

          {/* Center SVG Routing Bus (Desktop) */}
          <Show when={skillsSection.display && techStack.viewSkillBars}>
            <div class="routing-bridge" aria-hidden="true">
              <svg viewBox="0 0 96 400" preserveAspectRatio="none" class="patch-bus-svg">
                {/* Passive background matrix rails */}
                <g stroke="rgba(148, 163, 184, 0.16)" stroke-width="1" stroke-dasharray="3 4">
                  <line x1="0" y1="46" x2="96" y2="34" />
                  <line x1="0" y1="138" x2="96" y2="100" />
                  <line x1="0" y1="230" x2="96" y2="232" />
                  <line x1="0" y1="322" x2="96" y2="298" />
                </g>

                {/* Active glowing signal cables */}
                <For each={cablePaths()}>
                  {(cable) => (
                    <g>
                      <path
                        d={cable.d}
                        fill="none"
                        stroke={cable.isPrimary ? "#B8FF2C" : "#A855F7"}
                        stroke-width={cable.isPrimary ? "3.2" : "2.4"}
                        stroke-linecap="round"
                        class="active-cable-glow"
                      />
                      <path
                        d={cable.d}
                        fill="none"
                        stroke="#F8FAFC"
                        stroke-width="1"
                        stroke-dasharray="6 8"
                        class="cable-pulse-dash"
                      />
                      <circle
                        cx="4"
                        cy={cable.startY}
                        r="4"
                        fill={cable.isPrimary ? "#B8FF2C" : "#A855F7"}
                      />
                      <circle
                        cx="92"
                        cy={cable.endY}
                        r="4"
                        fill={cable.isPrimary ? "#B8FF2C" : "#A855F7"}
                      />
                    </g>
                  )}
                </For>
              </svg>
            </div>
          </Show>

          {/* Right Bay: TechStack Proficiency Faders */}
          <Show when={techStack.viewSkillBars}>
            <div class="faders-panel">
              <div class="subpanel-header">
                <span>OUTPUT BUS // PROFICIENCY FADERS</span>
                <span class="subpanel-hint">CLICK CHANNEL TO INSPECT</span>
              </div>

              <div class="faders-list">
                <For each={techStack.experience}>
                  {(bar, index) => {
                    const routed = () => isTechRouted(index());
                    const focused = () => focusedTechIndex() === index();
                    const dimmed = () =>
                      activeSkillIndex() !== null && !routed() && !focused();

                    return (
                      <button
                        type="button"
                        class="fader-row"
                        classList={{
                          "fader-row--routed": routed(),
                          "fader-row--focused": focused(),
                          "fader-row--dimmed": dimmed()
                        }}
                        aria-pressed={focused()}
                        onClick={() => selectFocusedTech(index())}
                      >
                        <div class="fader-meta">
                          <div class="fader-label-group">
                            <span class="fader-ch">F-0{index() + 1}</span>
                            <span class="fader-name">{bar.Stack}</span>
                          </div>
                          <div class="fader-badges">
                            <Show when={routed()}>
                              <span class="routed-pill">ROUTED</span>
                            </Show>
                            <span class="fader-pct">{bar.progressPercentage}</span>
                          </div>
                        </div>

                        <div class="fader-track" aria-hidden="true">
                          <div class="fader-ticks" />
                          <div
                            class="fader-fill"
                            style={{ width: `${bar.numericValue}%` }}
                          />
                          <div
                            class="fader-cap"
                            style={{ left: `calc(${bar.numericValue}% - 10px)` }}
                          />
                        </div>
                      </button>
                    );
                  }}
                </For>
              </div>
            </div>
          </Show>
        </div>

        {/* Capabilities Strip connected to Patchbay */}
        <Show when={skillsSection.display && skillsSection.skills.length > 0}>
          <div class="capabilities-bay">
            <div class="subpanel-header">
              <span>SIGNAL OUTPUT // CORE CAPABILITIES</span>
              <span class="subpanel-hint">
                {activeSkill()
                  ? `HIGHLIGHTED FOR ${activeSkill()!.skillName.toUpperCase()}`
                  : "ALL CHANNELS STANDBY"}
              </span>
            </div>

            <div class="capabilities-grid">
              <For each={skillsSection.skills}>
                {(cap, index) => {
                  const routed = () => isCapRouted(index());
                  return (
                    <div
                      class="cap-card"
                      classList={{
                        "cap-card--routed": routed(),
                        "cap-card--dimmed": activeSkillIndex() !== null && !routed()
                      }}
                    >
                      <div class="cap-signal-header">
                        <span class="cap-node">
                          <svg viewBox="0 0 28 12" class="cap-route-svg" aria-hidden="true">
                            <line
                              x1="0"
                              y1="6"
                              x2="20"
                              y2="6"
                              stroke={routed() ? "#B8FF2C" : "#64748B"}
                              stroke-width="2"
                            />
                            <circle
                              cx="22"
                              cy="6"
                              r="4"
                              fill={routed() ? "#B8FF2C" : "#334155"}
                            />
                          </svg>
                          CAP-0{index() + 1}
                        </span>
                        <Show when={routed()}>
                          <span class="cap-active-badge">SIGNAL LOCK</span>
                        </Show>
                      </div>
                      <p class="cap-text">{cap}</p>
                    </div>
                  );
                }}
              </For>
            </div>
          </div>
        </Show>
      </section>
    </Show>
  );
};
