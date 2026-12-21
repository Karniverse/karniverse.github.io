import { Component, For, Show } from "solid-js";
import { portfolioData, resolveSharedAsset } from "@chameleon/content";
import { TelemetryHeader } from "./components/TelemetryHeader";
import { HeroModule } from "./components/HeroModule";
import { PatchbayModule } from "./components/PatchbayModule";
import { TimelineModule } from "./components/TimelineModule";
import { CommsModule } from "./components/CommsModule";
import { activeFreqHz, signalPulses } from "./state/signalBus";

const buildBase = import.meta.env.VITE_CHAMELEON_BASE || "/";

export const App: Component = () => {
  const { bigProjects, achievementSection, blogSection, talkSection, greeting } = portfolioData;

  return (
    <>
      <a href="#main-rack" class="skip-link">
        SKIP TO SIGNAL RACK
      </a>

      <TelemetryHeader />

      <main id="main-rack" class="rack-shell">
        <div class="rack-rail" aria-hidden="true" />

        <div class="rack-stack">
          <HeroModule />
          <PatchbayModule />
          <TimelineModule />

          {/* Optional flag-gated modules if enabled in shared portfolioData */}
          <Show when={bigProjects.display && bigProjects.projects.length > 0}>
            <section class="rack-module" aria-label={bigProjects.title}>
              <div class="rack-unit-bar">
                <div class="rack-unit-id">
                  <span class="screw" aria-hidden="true" />
                  <span>AUX 01 // {bigProjects.title.toUpperCase()}</span>
                </div>
                <div class="rack-unit-status">
                  <span class="patch-summary patch-summary--active">
                    {bigProjects.projects.length} MODULES ONLINE
                  </span>
                </div>
              </div>
              <div class="module-intro">
                <div>
                  <h2 class="module-title">{bigProjects.title}</h2>
                  <p class="module-subtitle">{bigProjects.subtitle}</p>
                </div>
              </div>
              <div class="channels-grid">
                <For each={bigProjects.projects}>
                  {(proj, idx) => (
                    <article class="channel-card">
                      <div class="channel-card-head">
                        <div class="channel-logo-sm">
                          <img
                            src={resolveSharedAsset(proj.image, buildBase)}
                            alt={`${proj.projectName} emblem`}
                            loading="lazy"
                          />
                        </div>
                        <div class="channel-head-meta">
                          <div class="channel-head-top">
                            <span class="channel-badge">PRJ-0{idx() + 1}</span>
                            <span class="channel-date">SHIPPED</span>
                          </div>
                          <h3 class="channel-title">{proj.projectName}</h3>
                        </div>
                      </div>
                      <p class="channel-desc">{proj.projectDesc}</p>
                      <Show when={proj.footerLink && proj.footerLink.length > 0}>
                        <div class="channel-card-foot" style="display:flex;flex-wrap:wrap;gap:8px;">
                          <For each={proj.footerLink}>
                            {(link) => (
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="patch-channel-btn"
                                style="text-decoration:none;display:inline-flex;align-items:center;gap:4px;"
                              >
                                {link.name} ↗
                              </a>
                            )}
                          </For>
                        </div>
                      </Show>
                    </article>
                  )}
                </For>
              </div>
            </section>
          </Show>

          <Show when={achievementSection.display && achievementSection.achievementsCards.length > 0}>
            <section class="rack-module" aria-label={achievementSection.title}>
              <div class="rack-unit-bar">
                <div class="rack-unit-id">
                  <span class="screw" aria-hidden="true" />
                  <span>AUX 02 // {achievementSection.title.toUpperCase()}</span>
                </div>
              </div>
              <div class="channels-grid">
                <For each={achievementSection.achievementsCards}>
                  {(card) => (
                    <article class="channel-card">
                      <h3 class="channel-title">{card.title}</h3>
                      <p class="channel-desc">{card.subtitle}</p>
                    </article>
                  )}
                </For>
              </div>
            </section>
          </Show>

          <Show when={blogSection.display && blogSection.blogs.length > 0}>
            <section class="rack-module" aria-label={blogSection.title}>
              <div class="rack-unit-bar">
                <div class="rack-unit-id">
                  <span class="screw" aria-hidden="true" />
                  <span>AUX 03 // {blogSection.title.toUpperCase()}</span>
                </div>
              </div>
              <div class="channels-grid">
                <For each={blogSection.blogs}>
                  {(post) => (
                    <article class="channel-card">
                      <h3 class="channel-title">{post.title}</h3>
                      <p class="channel-desc">{post.description}</p>
                    </article>
                  )}
                </For>
              </div>
            </section>
          </Show>

          <Show when={talkSection.display && talkSection.talks.length > 0}>
            <section class="rack-module" aria-label={talkSection.title}>
              <div class="rack-unit-bar">
                <div class="rack-unit-id">
                  <span class="screw" aria-hidden="true" />
                  <span>AUX 04 // {talkSection.title.toUpperCase()}</span>
                </div>
              </div>
              <div class="channels-grid">
                <For each={talkSection.talks}>
                  {(talk) => (
                    <article class="channel-card">
                      <h3 class="channel-title">{talk.title}</h3>
                      <p class="channel-desc">{talk.subtitle}</p>
                    </article>
                  )}
                </For>
              </div>
            </section>
          </Show>

          <CommsModule />
        </div>

        <div class="rack-rail" aria-hidden="true" />
      </main>

      <footer class="rack-footer">
        <span>
          SIGNAL RACK // {greeting.username.toUpperCase()} — BUILT WITH SOLIDJS FINE-GRAINED SIGNALS
        </span>
        <span>
          ACTIVE CARRIER:{" "}
          <strong class="footer-highlight">{activeFreqHz().toFixed(1)} Hz</strong> · PULSES:{" "}
          <strong class="footer-highlight">{signalPulses()}</strong>
        </span>
      </footer>
    </>
  );
};

export default App;
