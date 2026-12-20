import { Component, For, Show, createMemo, createSignal } from "solid-js";
import { portfolioData, resolveSharedAsset } from "@chameleon/content";
import {
  TIMELINE_MILESTONES,
  activeMilestone,
  activeTimelineTick,
  emitSignalPulse,
  selectTimelineTick
} from "../state/signalBus";

const buildBase = import.meta.env.VITE_CHAMELEON_BASE || "/";

interface ChannelPayload {
  kind: "education" | "work";
  badge: string;
  title: string;
  organization: string;
  date: string;
  logoUrl: string;
  logoAlt: string;
  desc: string;
  bullets: string[];
  phaseNote: string;
  targetTick: number;
}

export const TimelineModule: Component = () => {
  const { educationInfo, workExperiences } = portfolioData;
  const [showAll, setShowAll] = createSignal(true);

  const isVisible = () => educationInfo.display || workExperiences.display;

  const activeChannel = createMemo<ChannelPayload | null>(() => {
    const milestone = activeMilestone();
    if (milestone.kind === "education" && educationInfo.display) {
      const school = educationInfo.schools[milestone.sourceIndex];
      if (!school) return null;
      return {
        kind: "education",
        badge: milestone.channelId,
        title: school.subHeader,
        organization: school.schoolName,
        date: school.duration,
        logoUrl: resolveSharedAsset(school.logo, buildBase),
        logoAlt: `${school.schoolName} logo`,
        desc: school.desc,
        bullets: school.descBullets,
        phaseNote: milestone.phaseNote,
        targetTick: milestone.tick
      };
    }
    if (milestone.kind === "work" && workExperiences.display) {
      const job = workExperiences.experience[milestone.sourceIndex];
      if (!job) return null;
      return {
        kind: "work",
        badge: milestone.channelId,
        title: job.role,
        organization: job.company === "confidential" ? "Confidential AAA Studio" : job.company,
        date: job.date,
        logoUrl: resolveSharedAsset(job.companylogo, buildBase),
        logoAlt: `${job.company} logo`,
        desc: job.desc,
        bullets: job.descBullets,
        phaseNote: milestone.phaseNote,
        targetTick: milestone.tick
      };
    }
    return null;
  });

  // Unique oscilloscope trace per timeline milestone
  const chronoWavePath = createMemo(() => {
    const tick = activeTimelineTick();
    const width = 320;
    const mid = 36;
    const pts: string[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = (t * width).toFixed(1);
      const harmonic1 = Math.sin(t * Math.PI * (2 + tick * 1.5));
      const harmonic2 = 0.45 * Math.cos(t * Math.PI * (5 + tick * 2.3));
      const env = Math.sin(t * Math.PI);
      const y = (mid - (harmonic1 + harmonic2) * 18 * (0.4 + 0.6 * env)).toFixed(1);
      pts.push(`${i === 0 ? "M" : "L"}${x},${y}`);
    }
    return pts.join(" ");
  });

  const allChannels = createMemo<ChannelPayload[]>(() => {
    const list: ChannelPayload[] = [];
    if (workExperiences.display) {
      workExperiences.experience.forEach((job, idx) => {
        const tickMap = idx === 0 ? 5 : idx === 1 ? 4 : idx === 2 ? 3 : 2;
        list.push({
          kind: "work",
          badge: `WORK-0${idx + 1}`,
          title: job.role,
          organization: job.company === "confidential" ? "Confidential AAA Studio" : job.company,
          date: job.date,
          logoUrl: resolveSharedAsset(job.companylogo, buildBase),
          logoAlt: `${job.company} logo`,
          desc: job.desc,
          bullets: job.descBullets,
          phaseNote: job.date,
          targetTick: tickMap
        });
      });
    }
    if (educationInfo.display) {
      educationInfo.schools.forEach((school, idx) => {
        list.push({
          kind: "education",
          badge: `EDU-0${idx + 1}`,
          title: school.subHeader,
          organization: school.schoolName,
          date: school.duration,
          logoUrl: resolveSharedAsset(school.logo, buildBase),
          logoAlt: `${school.schoolName} logo`,
          desc: school.desc,
          bullets: school.descBullets,
          phaseNote: school.duration,
          targetTick: 1
        });
      });
    }
    return list;
  });

  return (
    <Show when={isVisible()}>
      <section id="u03-timeline" class="rack-module" aria-labelledby="timeline-heading">
        <div class="rack-unit-bar">
          <div class="rack-unit-id">
            <span class="screw" aria-hidden="true" />
            <span>UNIT 03 // CHRONO-OSCILLOSCOPE &amp; CAREER TIMELINE</span>
          </div>
          <div class="rack-unit-status">
            <span class="patch-summary patch-summary--active">
              {activeMilestone().channelId}
            </span>
          </div>
        </div>

        <div class="module-intro">
          <div>
            <h2 id="timeline-heading" class="module-title">
              Career &amp; Education Signal Scrubber
            </h2>
            <p class="module-subtitle">
              DRAG THE FREQUENCY SCRUBBER OR SELECT ANY EPOCH TO PATCH THE OSCILLOSCOPE READOUT
            </p>
          </div>
          <button
            type="button"
            class="btn-chrome-ghost btn-compact"
            aria-expanded={showAll()}
            onClick={() => {
              setShowAll((v) => !v);
              emitSignalPulse("ALL CHANNELS TOGGLE");
            }}
          >
            {showAll() ? "COLLAPSE ALL CHANNELS" : `SHOW ALL CHANNELS (${allChannels().length})`}
          </button>
        </div>

        {/* Interactive Scrubber */}
        <div class="scrubber-deck">
          <div class="scrubber-track-wrap">
            <label for="career-scrubber" class="sr-only">
              Career timeline scrubber from 2009 to Present
            </label>
            <input
              id="career-scrubber"
              type="range"
              min="0"
              max={TIMELINE_MILESTONES.length - 1}
              step="1"
              value={activeTimelineTick()}
              class="chrome-range"
              onInput={(e) => selectTimelineTick(Number(e.currentTarget.value))}
            />
            <div
              class="scrubber-fill"
              style={{
                width: `${(activeTimelineTick() / (TIMELINE_MILESTONES.length - 1)) * 100}%`
              }}
              aria-hidden="true"
            />
          </div>

          <div class="milestone-ticks" role="group" aria-label="Career timeline milestones">
            <For each={TIMELINE_MILESTONES}>
              {(ms) => {
                const isActive = () => activeTimelineTick() === ms.tick;
                return (
                  <button
                    type="button"
                    class="milestone-btn"
                    classList={{ "milestone-btn--active": isActive() }}
                    aria-pressed={isActive()}
                    onClick={() => selectTimelineTick(ms.tick)}
                  >
                    <span class="milestone-year">{ms.yearLabel}</span>
                    <span class="milestone-kind">{ms.kind === "education" ? "EDU" : "EXP"}</span>
                  </button>
                );
              }}
            </For>
          </div>
        </div>

        {/* Patched Oscilloscope Readout */}
        <Show when={activeChannel()}>
          {(ch) => (
            <article class="chrono-readout" aria-live="polite">
              <div class="chrono-top">
                <div class="chrono-org-row">
                  <div class="chrono-logo-frame">
                    <img
                      src={ch().logoUrl}
                      alt={ch().logoAlt}
                      class="chrono-logo"
                      loading="lazy"
                    />
                  </div>
                  <div class="chrono-titles">
                    <div class="chrono-meta-badges">
                      <span class="chrome-tag">{ch().badge}</span>
                      <span class="chrome-tag chrome-tag--violet">{ch().date}</span>
                    </div>
                    <h3 class="chrono-role">{ch().title}</h3>
                    <p class="chrono-company">{ch().organization}</p>
                  </div>
                </div>

                <div class="chrono-scope" aria-hidden="true">
                  <div class="chrono-scope-label">
                    <span>HARMONIC TRACE</span>
                    <span>{activeMilestone().freqBase} Hz</span>
                  </div>
                  <svg viewBox="0 0 320 72" class="chrono-scope-svg">
                    <line x1="0" y1="36" x2="320" y2="36" stroke="rgba(148,163,184,0.2)" stroke-width="1" />
                    <path
                      d={chronoWavePath()}
                      fill="none"
                      stroke="#B8FF2C"
                      stroke-width="2.2"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div class="chrono-body">
                <p class="chrono-phase-note">PHASE: {ch().phaseNote}</p>
                <p class="chrono-desc">{ch().desc}</p>
                <Show when={ch().bullets.length > 0}>
                  <ul class="chrono-bullets">
                    <For each={ch().bullets}>
                      {(bullet) => <li>{bullet}</li>}
                    </For>
                  </ul>
                </Show>
              </div>
            </article>
          )}
        </Show>

        {/* Show All Channels Overview */}
        <Show when={showAll()}>
          <div class="all-channels-wrap">
            <div class="subpanel-header">
              <span>ALL CHANNELS OVERVIEW // COMPLETE ARCHIVE</span>
              <span class="subpanel-hint">CLICK ANY CHANNEL TO LOAD IN OSCILLOSCOPE</span>
            </div>

            <div class="channels-grid">
              <For each={allChannels()}>
                {(item) => {
                  const isPatched = () =>
                    activeChannel()?.title === item.title &&
                    activeChannel()?.date === item.date;
                  return (
                    <article
                      class="channel-card"
                      classList={{ "channel-card--patched": isPatched() }}
                    >
                      <div class="channel-card-head">
                        <div class="channel-logo-sm">
                          <img src={item.logoUrl} alt={item.logoAlt} loading="lazy" />
                        </div>
                        <div class="channel-head-meta">
                          <div class="channel-head-top">
                            <span class="channel-badge">{item.badge}</span>
                            <span class="channel-date">{item.date}</span>
                          </div>
                          <h4 class="channel-title">{item.title}</h4>
                          <p class="channel-org">{item.organization}</p>
                        </div>
                      </div>

                      <p class="channel-desc">{item.desc}</p>

                      <Show when={item.bullets.length > 0}>
                        <ul class="channel-bullets">
                          <For each={item.bullets}>
                            {(b) => <li>{b}</li>}
                          </For>
                        </ul>
                      </Show>

                      <div class="channel-card-foot">
                        <button
                          type="button"
                          class="patch-channel-btn"
                          onClick={() => {
                            selectTimelineTick(item.targetTick);
                          }}
                        >
                          {isPatched() ? "● PATCHED IN SCOPE" : "PATCH TO OSCILLOSCOPE"}
                        </button>
                      </div>
                    </article>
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
