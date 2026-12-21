import { LitElement, html } from "lit";
import { state } from "lit/decorators.js";
import { normalizeBase, portfolioData, resolveSharedAsset } from "@chameleon/content";

type SpreadId = "clearing" | "workshop" | "trail" | "projects" | "owlpost";

const SPREADS: Array<{ id: SpreadId; label: string }> = [
  { id: "clearing", label: "I. Profile" },
  { id: "workshop", label: "II. Workshop" },
  { id: "trail", label: "III. Trail Map" },
  { id: "projects", label: "IV. Builds" },
  { id: "owlpost", label: "V. Owl Post" }
];

export class MoriSanctuary extends LitElement {
  @state() private activeSpread: SpreadId = "clearing";
  @state() private overviewAll = false;
  @state() private lush = true;
  @state() private flockTrigger = 0;
  @state() private selectedSkill: string | null = null;
  @state() private filterCat: "all" | "hardware" | "craft" = "all";
  @state() private activeWaypointIdx = 0;
  @state() private showAllWaypoints = false;
  @state() private copiedEmail = false;

  private readonly buildBase = normalizeBase(
    import.meta.env.VITE_CHAMELEON_BASE || "/"
  );

  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
  }

  private onKey = (e: KeyboardEvent) => {
    if (this.overviewAll) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") this.stepSpread(1);
    else if (e.key === "ArrowLeft") this.stepSpread(-1);
  };

  private stepSpread(delta: number) {
    const idx = SPREADS.findIndex((s) => s.id === this.activeSpread);
    const next = SPREADS[(idx + delta + SPREADS.length) % SPREADS.length];
    this.activeSpread = next.id;
  }

  private get filteredBars() {
    return portfolioData.techStack.experience.filter((item) => {
      if (this.filterCat === "all") return true;
      const lower = item.Stack.toLowerCase();
      const isHw =
        lower.includes("iot") ||
        lower.includes("hardware") ||
        lower.includes("pc") ||
        lower.includes("machine");
      return this.filterCat === "hardware" ? isHw : !isHw;
    });
  }

  private get trailMilestones() {
    const work = portfolioData.workExperiences.display
      ? portfolioData.workExperiences.experience.map((w) => ({
          kind: "work" as const,
          title: w.role,
          org: w.company,
          date: w.date,
          logo: w.companylogo,
          desc: w.desc,
          bullets: w.descBullets
        }))
      : [];
    const edu = portfolioData.educationInfo.display
      ? portfolioData.educationInfo.schools.map((s) => ({
          kind: "edu" as const,
          title: s.subHeader,
          org: s.schoolName,
          date: s.duration,
          logo: s.logo,
          desc: s.desc,
          bullets: s.descBullets
        }))
      : [];
    return [...work, ...edu];
  }

  private async copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioData.contactInfo.email_address);
      this.copiedEmail = true;
      setTimeout(() => {
        this.copiedEmail = false;
      }, 1800);
    } catch {
      // ignore
    }
  }

  private renderClearingSpread() {
    const d = portfolioData;
    return html`
      <section class="popup-spread" aria-label="Chapter I: Woodland Profile">
        <div class="spread-clearing">
          <!-- Discord-Inspired Animated Woodland Profile Card -->
          <div class="discord-profile-card">
            <div class="dc-banner">
              <svg class="dc-banner-svg" viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
                <path fill="#1E5F43" opacity="0.55" d="M0,120 Q140,65 290,115 T600,90 L600,180 L0,180 Z" />
                <path fill="#113828" d="M0,145 Q200,110 420,142 T600,128 L600,180 L0,180 Z" />
                <polygon points="60,165 88,80 116,165" fill="#0B2218" />
                <polygon points="480,165 512,72 544,165" fill="#0B2218" />
                <path d="M180,48 Q186,40 192,48 Q198,40 204,48" stroke="#0B2218" stroke-width="2.5" fill="none" />
                <path d="M220,34 Q225,27 230,34 Q235,27 240,34" stroke="#0B2218" stroke-width="2" fill="none" />
              </svg>
              <span class="dc-banner-badge">🌿 WOODLAND NITRO THEME</span>
            </div>

            <div class="dc-avatar-row">
              <div class="dc-avatar-wrap">
                <svg class="dc-avatar-ring" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="#34D399" stroke-width="2" stroke-dasharray="8 6" />
                  <circle cx="60" cy="6" r="5" fill="#F9A8D4" />
                  <circle cx="114" cy="60" r="5" fill="#FDE047" />
                  <circle cx="60" cy="114" r="5" fill="#5EEAD4" />
                  <circle cx="6" cy="60" r="5" fill="#F9A8D4" />
                </svg>
                <div class="dc-avatar-core">K</div>
                <span class="dc-status-dot" title="Online"></span>
              </div>

              <div class="dc-badges-pill" title="Profile Badges">
                <span>🌱</span><span>⚡</span><span>🎮</span><span>🔧</span>
              </div>
            </div>

            <div class="dc-body">
              <div>
                <h2 class="dc-name">${d.greeting.username}</h2>
                <div class="dc-handle">@karniverse • ${d.isHireable ? "Open for Quests" : "Independent Builder"}</div>
              </div>

              <div class="dc-thought-bubble">💬 "${d.greeting.title}"</div>

              <div class="dc-bio-box">${d.greeting.subTitle}</div>

              <div class="dc-roles">
                <span class="dc-role-tag"><span class="dc-role-dot" style="background:#34D399"></span>IoT &amp; Arduino</span>
                <span class="dc-role-tag"><span class="dc-role-dot" style="background:#FBBF24"></span>B.E. Mechanical (8.2)</span>
                <span class="dc-role-tag"><span class="dc-role-dot" style="background:#F472B6"></span>AAA Playtester</span>
                <span class="dc-role-tag"><span class="dc-role-dot" style="background:#60A5FA"></span>PC Architect</span>
              </div>
            </div>
          </div>

          <!-- Pop-Up Storybook Intro Stage -->
          <div class="clearing-stage">
            <div>
              <span class="storybook-kicker">CHAPTER I // ANIME FOREST POP-UP DIORAMA</span>
              <h1 class="storybook-title">Mori Sanctuary</h1>
            </div>

            <p style="margin:0;color:var(--ink-moss);font-weight:600;">
              Step into a living woodland folio. Move your cursor to tilt the forest canopy, click anywhere in the sky to scatter cherry blossoms, or flip pages below.
            </p>

            <div class="popout-plaque">
              <div class="popout-stats">
                <div class="pop-stat">
                  <strong>0${d.workExperiences.experience.length}</strong>
                  <span>Trail Chapters</span>
                </div>
                <div class="pop-stat">
                  <strong>0${d.techStack.experience.length}</strong>
                  <span>Craft Vines</span>
                </div>
                <div class="pop-stat">
                  <strong>0${d.skillsSection.softwareSkills.length}</strong>
                  <span>Seed Medallions</span>
                </div>
                <div class="pop-stat">
                  <strong style="color:#B45309;">8.2</strong>
                  <span>Anna Univ CGPA</span>
                </div>
              </div>
            </div>

            <div class="storybook-btns">
              <button type="button" class="sb-btn sb-btn-primary" @click=${() => (this.activeSpread = "workshop")}>
                Turn to Workshop →
              </button>
              <button type="button" class="sb-btn" @click=${() => (this.flockTrigger += 1)}>
                🕊 Call Bird Flock
              </button>
              <button type="button" class="sb-btn" @click=${() => (this.activeSpread = "owlpost")}>
                ✉ Owl Post
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderWorkshopSpread() {
    const d = portfolioData;
    return html`
      <section class="popup-spread" aria-label="Chapter II: Spirit Workshop">
        <div class="spread-head">
          <div>
            <span class="storybook-kicker">CHAPTER II // WOODLAND SHRINE &amp; CRAFT</span>
            <h2 class="storybook-title" style="font-size:clamp(1.6rem,3vw,2.2rem);">${d.skillsSection.title} &amp; Vitality</h2>
          </div>
          <span style="font-size:0.84rem;font-weight:700;color:var(--ink-muted);">${d.skillsSection.subTitle}</span>
        </div>

        <div class="workshop-grid">
          <div>
            <div class="ema-plaques">
              ${d.skillsSection.skills.map((s) => html`<div class="ema-plaque">${s}</div>`)}
            </div>

            <div class="totem-wheel">
              ${d.skillsSection.softwareSkills.map(
                (skill) => html`
                  <button
                    type="button"
                    class="seed-medallion ${this.selectedSkill === skill.skillName ? "is-lit" : ""}"
                    @click=${() => (this.selectedSkill = this.selectedSkill === skill.skillName ? null : skill.skillName)}
                  >
                    <span aria-hidden="true">🌸</span>
                    <span>${skill.skillName}</span>
                  </button>
                `
              )}
            </div>
            <p style="margin:12px 0 0;font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-moss);" aria-live="polite">
              ${this.selectedSkill
                ? `Spirit Seed Lit: ${this.selectedSkill} — Active tool in Karmukil's woodland kit.`
                : "Tap any seed medallion above to awaken its badge."}
            </p>
          </div>

          <div class="popout-plaque">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;">
              <strong style="font-family:var(--font-serif);font-size:1.15rem;">Growing Vine Resonance</strong>
              <div style="display:flex;gap:6px;">
                ${(["all", "hardware", "craft"] as const).map(
                  (cat) => html`
                    <button
                      type="button"
                      class="bar-pill ${this.filterCat === cat ? "is-active" : ""}"
                      style="color:${this.filterCat === cat ? "#13281D" : "#13281D"};border-color:#2B4C38;"
                      @click=${() => (this.filterCat = cat)}
                    >
                      ${cat === "all" ? "All" : cat === "hardware" ? "Hardware" : "Code & Media"}
                    </button>
                  `
                )}
              </div>
            </div>

            <div class="vine-meters">
              ${this.filteredBars.map(
                (bar) => html`
                  <div>
                    <div class="vine-row-meta">
                      <span>${bar.Stack}</span>
                      <span style="color:#164E36;font-family:var(--font-mono);">${bar.progressPercentage}</span>
                    </div>
                    <div
                      class="vine-bar-bg"
                      role="progressbar"
                      aria-label=${bar.Stack}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${bar.numericValue}
                    >
                      <div class="vine-bar-fill" style=${`width:${bar.numericValue}%`}></div>
                    </div>
                  </div>
                `
              )}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderTrailSpread() {
    const items = this.trailMilestones;
    const shown = this.showAllWaypoints ? items : [items[this.activeWaypointIdx]].filter(Boolean);

    return html`
      <section class="popup-spread" aria-label="Chapter III: Expedition Trail Map">
        <div class="spread-head">
          <div>
            <span class="storybook-kicker">CHAPTER III // EXPEDITION TRAIL MAP</span>
            <h2 class="storybook-title" style="font-size:clamp(1.6rem,3vw,2.2rem);">Journey &amp; Academic Roots</h2>
          </div>
          <button
            type="button"
            class="sb-btn"
            style="min-height:36px;padding:6px 14px;font-size:0.8rem;"
            @click=${() => (this.showAllWaypoints = !this.showAllWaypoints)}
          >
            ${this.showAllWaypoints ? "Focus Selected Stop" : `Show All ${items.length} Stops`}
          </button>
        </div>

        <div class="trail-layout">
          <div class="waypoint-list" role="tablist" aria-label="Trail stops">
            ${items.map(
              (item, idx) => html`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${!this.showAllWaypoints && this.activeWaypointIdx === idx}
                  class="waypoint-btn ${!this.showAllWaypoints && this.activeWaypointIdx === idx ? "is-active" : ""}"
                  @click=${() => {
                    this.showAllWaypoints = false;
                    this.activeWaypointIdx = idx;
                  }}
                >
                  <span class="wp-num">0${idx + 1}</span>
                  <span>
                    <strong style="display:block;font-size:0.9rem;">${item.title}</strong>
                    <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.82;">${item.date}</span>
                  </span>
                </button>
              `
            )}
          </div>

          <div class="expedition-cards">
            ${shown.map(
              (item) => html`
                <article class="exp-popup-card">
                  <div class="exp-top">
                    <div class="crest-box">
                      <img
                        src=${resolveSharedAsset(item.logo, this.buildBase)}
                        alt=${`${item.org} logo`}
                        width="46"
                        height="46"
                      />
                    </div>
                    <div>
                      <span style="font-family:var(--font-mono);font-size:0.74rem;color:#2D6A4F;">
                        ${item.kind === "edu" ? `ACADEMIC ORIGIN • ${item.date}` : item.date}
                      </span>
                      <h3 style="margin:2px 0 0;font-family:var(--font-serif);font-size:1.25rem;">${item.title}</h3>
                      <p style="margin:2px 0 0;font-weight:700;color:#B45309;font-size:0.9rem;">${item.org}</p>
                    </div>
                  </div>
                  <p style="margin:0;color:var(--ink-moss);">${item.desc}</p>
                  <ul style="margin:0;padding-left:20px;color:var(--ink-forest);font-size:0.92rem;">
                    ${item.bullets.map((b) => html`<li>${b}</li>`)}
                  </ul>
                </article>
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  private renderProjectsSpread() {
    const bp = portfolioData.bigProjects;
    if (!bp.display || bp.projects.length === 0) return html``;
    return html`
      <section class="popup-spread" aria-label="Chapter IV: Crafted Woodland Builds">
        <div class="spread-head">
          <div>
            <span class="storybook-kicker">CHAPTER IV // CRAFTED ARTIFACTS &amp; REPOSITORIES</span>
            <h2 class="storybook-title" style="font-size:clamp(1.6rem,3vw,2.2rem);">${bp.title}</h2>
          </div>
          <span style="font-size:0.84rem;font-weight:700;color:var(--ink-muted);">${bp.subtitle}</span>
        </div>

        <div class="projects-popup-grid">
          ${bp.projects.map(
            (proj, idx) => html`
              <article class="exp-popup-card">
                <div class="exp-top">
                  <div class="crest-box">
                    <img
                      src=${resolveSharedAsset(proj.image, this.buildBase)}
                      alt=${`${proj.projectName} emblem`}
                      width="46"
                      height="46"
                    />
                  </div>
                  <div>
                    <span style="font-family:var(--font-mono);font-size:0.74rem;color:#2D6A4F;">
                      ARTIFACT • 0${idx + 1}
                    </span>
                    <h3 style="margin:2px 0 0;font-family:var(--font-serif);font-size:1.2rem;">${proj.projectName}</h3>
                  </div>
                </div>
                <p style="margin:0;color:var(--ink-moss);flex:1 1 auto;">${proj.projectDesc}</p>
                ${proj.footerLink && proj.footerLink.length > 0
                  ? html`
                      <div class="storybook-btns" style="padding-top:8px;border-top:1px solid rgba(43,76,56,0.18);">
                        ${proj.footerLink.map(
                          (link) => html`
                            <a
                              href=${link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              class="sb-btn"
                              style="min-height:34px;padding:6px 12px;font-size:0.78rem;"
                            >
                              ${link.name} ↗
                            </a>
                          `
                        )}
                      </div>
                    `
                  : ""}
              </article>
            `
          )}
        </div>
      </section>
    `;
  }

  private renderOwlPostSpread() {
    const d = portfolioData;
    return html`
      <section class="popup-spread" aria-label="Chapter V: Owl Post & Paper Lanterns">
        <div class="spread-head">
          <div>
            <span class="storybook-kicker">CHAPTER V // FOREST POST &amp; PAPER LANTERNS</span>
            <h2 class="storybook-title" style="font-size:clamp(1.6rem,3vw,2.2rem);">${d.contactInfo.title}</h2>
          </div>
          <span style="font-size:0.86rem;font-weight:700;color:var(--ink-muted);">${d.contactInfo.subtitle}</span>
        </div>

        <div class="owlpost-grid">
          <div class="owl-envelope">
            <span class="wax-seal">🦉 SEALED OWL POST</span>
            <a
              href=${`mailto:${d.contactInfo.email_address}`}
              style="font-family:var(--font-serif);font-size:clamp(1.15rem,2vw,1.55rem);font-weight:800;color:#164E36;word-break:break-all;text-decoration:none;"
            >
              ${d.contactInfo.email_address}
            </a>
            <div class="storybook-btns">
              <a href=${`mailto:${d.contactInfo.email_address}`} class="sb-btn sb-btn-primary">Send Letter</a>
              <button type="button" class="sb-btn" @click=${this.copyEmail}>
                ${this.copiedEmail ? "Copied Address ✓" : "Copy Email"}
              </button>
            </div>
          </div>

          <div class="lantern-grove">
            <strong style="font-family:var(--font-serif);font-size:1.1rem;color:#FEF3C7;">
              Glowing Woodland Lanterns (${d.socialList.length})
            </strong>
            <div class="lanterns-hang">
              ${d.socialList.map(
                (item) => html`
                  <a
                    href=${item.url}
                    target=${item.url.startsWith("mailto:") ? "" : "_blank"}
                    rel=${item.url.startsWith("mailto:") ? "" : "noopener noreferrer"}
                    class="paper-lantern"
                  >
                    <span class="lantern-lbl">${item.label}</span>
                    ${item.handle ? html`<span class="lantern-sub">${item.handle}</span>` : ""}
                  </a>
                `
              )}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  render() {
    return html`
      <forest-scenery></forest-scenery>
      <mori-wildlife .lush=${this.lush} .flockTrigger=${this.flockTrigger}></mori-wildlife>

      <a href="#book-main" class="skip-link">Skip to Pop-Up Book</a>

      <header class="book-bar">
        <div class="book-bar-inner">
          <div class="bar-brand">
            <span aria-hidden="true">🌿</span>
            <span>MORI SANCTUARY</span>
            <span class="bar-fw">// LIT 3 DIORAMA</span>
          </div>

          <div class="bar-controls">
            <button type="button" class="bar-pill" @click=${() => (this.flockTrigger += 1)}>
              🕊 Call Birds
            </button>
            <button
              type="button"
              class="bar-pill ${this.lush ? "is-active" : ""}"
              @click=${() => (this.lush = !this.lush)}
            >
              🌸 ${this.lush ? "Lush Meadow" : "Calm Grove"}
            </button>
            <button
              type="button"
              class="bar-pill ${this.overviewAll ? "is-active" : ""}"
              @click=${() => (this.overviewAll = !this.overviewAll)}
            >
              ${this.overviewAll ? "📖 Pop-Up Book Mode" : "📜 View All Spreads"}
            </button>
          </div>
        </div>
      </header>

      <main id="book-main" class="storybook-stage">
        ${!this.overviewAll
          ? html`
              <nav class="bookmark-strip" aria-label="Storybook chapters">
                <div class="bookmark-tabs" role="tablist">
                  ${SPREADS.map(
                    (s) => html`
                      <button
                        type="button"
                        role="tab"
                        aria-selected=${this.activeSpread === s.id}
                        class="bm-tab ${this.activeSpread === s.id ? "is-open" : ""}"
                        @click=${() => (this.activeSpread = s.id)}
                      >
                        ${s.label}
                      </button>
                    `
                  )}
                </div>
                <div class="page-arrows">
                  <button type="button" class="arrow-btn" @click=${() => this.stepSpread(-1)}>← Prev</button>
                  <button type="button" class="arrow-btn" @click=${() => this.stepSpread(1)}>Next →</button>
                </div>
              </nav>
            `
          : ""}

        ${this.overviewAll || this.activeSpread === "clearing" ? this.renderClearingSpread() : ""}
        ${this.overviewAll || this.activeSpread === "workshop" ? this.renderWorkshopSpread() : ""}
        ${this.overviewAll || this.activeSpread === "trail" ? this.renderTrailSpread() : ""}
        ${this.overviewAll || this.activeSpread === "projects" ? this.renderProjectsSpread() : ""}
        ${this.overviewAll || this.activeSpread === "owlpost" ? this.renderOwlPostSpread() : ""}
      </main>
    `;
  }
}

customElements.define("mori-sanctuary", MoriSanctuary);
