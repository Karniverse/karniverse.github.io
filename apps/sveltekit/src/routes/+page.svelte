<script lang="ts">
  import { normalizeBase, portfolioData, resolveSharedAsset } from "@chameleon/content";
  import CyberNav from "$lib/components/CyberNav.svelte";
  import TerminalDeck from "$lib/components/TerminalDeck.svelte";
  import { getSkillIcon, getSocialIcon } from "$lib/icons";

  declare const __CHAMELEON_BASE__: string;
  const buildBase = normalizeBase(
    typeof __CHAMELEON_BASE__ !== "undefined" ? __CHAMELEON_BASE__ : "/"
  );

  const {
    greeting,
    skillsSection,
    techStack,
    workExperiences,
    educationInfo,
    bigProjects,
    socialMediaLinks,
    socialList,
    contactInfo,
    isHireable
  } = portfolioData;

  let scanlines = $state(false);
  let selectedSkill = $state<string | null>(null);
  let stackFilter = $state<"all" | "hardware" | "software">("all");
  let copiedEmail = $state(false);

  const filteredStack = $derived(
    techStack.experience.filter((item) => {
      if (stackFilter === "all") return true;
      const lower = item.Stack.toLowerCase();
      const isHw =
        lower.includes("iot") ||
        lower.includes("hardware") ||
        lower.includes("pc") ||
        lower.includes("machine");
      return stackFilter === "hardware" ? isHw : !isHw;
    })
  );

  function toggleFx(): boolean {
    scanlines = !scanlines;
    return scanlines;
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email_address);
      copiedEmail = true;
      setTimeout(() => {
        copiedEmail = false;
      }, 1800);
    } catch {
      // ignore clipboard errors
    }
  }
</script>

{#if scanlines}
  <div class="scanline-fx" aria-hidden="true"></div>
{/if}

<a href="#profile" class="skip-link">SKIP TO PROFILE</a>

<CyberNav {scanlines} onToggleFx={toggleFx} />

<main class="cyber-shell">
  <!-- 01. HERO BREACH BANNER -->
  {#if greeting.displayGreeting}
    <section id="profile" class="hero-grid" aria-labelledby="hero-heading">
      <div class="cyber-panel hero-main">
        <div class="hero-eyebrow">
          <span class="yellow-tag">{greeting.username.toUpperCase()} // SYS_ARCHITECT</span>
          <span class="status-tag">
            {isHireable ? "OPEN FOR OPPORTUNITIES" : "ACTIVE BUILDER & PROBLEM SOLVER"}
          </span>
        </div>

        <h1 id="hero-heading" class="hero-title">{greeting.title}</h1>

        <p class="hero-bio">{greeting.subTitle}</p>

        <div class="hero-actions">
          <a href="#shell" class="btn-cyber btn-cyber-primary">LAUNCH TERMINAL ↓</a>
          <a href="#missions" class="btn-cyber">INSPECT MISSIONS</a>
          <button type="button" class="btn-cyber" onclick={copyEmail}>
            {copiedEmail ? "EMAIL COPIED ✓" : "COPY EMAIL"}
          </button>
        </div>
      </div>

      <aside class="cyber-panel cyber-panel-cyan hero-hud" aria-label="System Dossier Telemetry">
        <div class="hud-top">
          <span class="sec-kicker">DOSSIER // TELEMETRY</span>
          <span class="hud-id">ID: KARMUKIL-2026</span>
        </div>

        <div class="kpi-grid">
          <div class="kpi-box">
            <span class="kpi-val">{String(workExperiences.experience.length).padStart(2, "0")}</span>
            <span class="kpi-lbl">Missions Logged</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-val">{String(techStack.experience.length).padStart(2, "0")}</span>
            <span class="kpi-lbl">Core Systems</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-val">{String(skillsSection.softwareSkills.length).padStart(2, "0")}</span>
            <span class="kpi-lbl">Stack Chips</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-val kpi-accent">8.2</span>
            <span class="kpi-lbl">B.E. Mech CGPA</span>
          </div>
        </div>

        {#if socialMediaLinks.display}
          <div class="hero-socials">
            {#each socialList.slice(0, 4) as item (item.id)}
              {@const icon = getSocialIcon(item.id)}
              <a
                href={item.url}
                target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                class="mini-social"
              >
                <svg viewBox={icon.viewBox} class="mini-icon" aria-hidden="true">
                  {#each icon.paths as d}
                    <path
                      {d}
                      fill={icon.strokeOnly ? "none" : "currentColor"}
                      stroke={icon.strokeOnly ? "currentColor" : "none"}
                      stroke-width={icon.strokeOnly ? "2" : undefined}
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  {/each}
                </svg>
                <span>{item.label}</span>
              </a>
            {/each}
          </div>
        {/if}
      </aside>
    </section>
  {/if}

  <!-- 02. CAPABILITIES & HARDWARE TELEMETRY -->
  {#if skillsSection.display || techStack.viewSkillBars}
    <section id="loadout" aria-labelledby="loadout-heading">
      <div class="sec-head">
        <div>
          <span class="sec-kicker">02 // HARDWARE & CODE LOADOUT</span>
          <h2 id="loadout-heading" class="sec-title">{skillsSection.title} & Telemetry</h2>
        </div>
        <p class="sec-sub">{skillsSection.subTitle}</p>
      </div>

      <div class="loadout-grid">
        {#if skillsSection.display}
          <div class="cyber-panel">
            <h3 class="panel-heading">CAPABILITY MODULES</h3>
            <ul class="cap-list">
              {#each skillsSection.skills as line}
                <li class="cap-item">{line}</li>
              {/each}
            </ul>

            <h3 class="panel-heading" style="margin-top: 24px;">CYBERWARE STACK CHIPS</h3>
            <div class="chip-grid">
              {#each skillsSection.softwareSkills as skill (skill.skillName)}
                {@const icon = getSkillIcon(skill.skillName)}
                {@const active = selectedSkill === skill.skillName}
                <button
                  type="button"
                  class="stack-chip"
                  class:is-active={active}
                  onclick={() => {
                    selectedSkill = active ? null : skill.skillName;
                  }}
                >
                  <svg viewBox={icon.viewBox} class="chip-svg" aria-hidden="true">
                    {#each icon.paths as d}
                      <path
                        {d}
                        fill={icon.strokeOnly ? "none" : "currentColor"}
                        stroke={icon.strokeOnly ? "currentColor" : "none"}
                        stroke-width={icon.strokeOnly ? "1.8" : undefined}
                      />
                    {/each}
                  </svg>
                  <span>{skill.skillName}</span>
                </button>
              {/each}
            </div>
            <p class="chip-readout" aria-live="polite">
              {selectedSkill
                ? `ACTIVE MODULE // ${selectedSkill.toUpperCase()} — Verified production & hardware prototyping tool.`
                : "Tip: Click any cyberware chip above to inspect module status."}
            </p>
          </div>
        {/if}

        {#if techStack.viewSkillBars}
          <div class="cyber-panel cyber-panel-cyan">
            <div class="telemetry-top">
              <h3 class="panel-heading" style="margin: 0;">PROFICIENCY BENCHMARKS</h3>
              <div class="filter-pills" role="group" aria-label="Filter proficiency telemetry">
                <button
                  type="button"
                  class="f-pill"
                  class:is-on={stackFilter === "all"}
                  onclick={() => (stackFilter = "all")}
                >
                  ALL
                </button>
                <button
                  type="button"
                  class="f-pill"
                  class:is-on={stackFilter === "hardware"}
                  onclick={() => (stackFilter = "hardware")}
                >
                  HARDWARE
                </button>
                <button
                  type="button"
                  class="f-pill"
                  class:is-on={stackFilter === "software"}
                  onclick={() => (stackFilter = "software")}
                >
                  WEB & MEDIA
                </button>
              </div>
            </div>

            <div class="bars-stack">
              {#each filteredStack as bar (bar.Stack)}
                <div class="bar-row">
                  <div class="bar-meta">
                    <span class="bar-name">{bar.Stack}</span>
                    <span class="bar-pct">{bar.progressPercentage}</span>
                  </div>
                  <div
                    class="bar-track"
                    role="progressbar"
                    aria-label={bar.Stack}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={bar.numericValue}
                  >
                    <div class="bar-fill" style={`width: ${bar.numericValue}%`}></div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </section>
  {/if}

  <!-- 03. MISSION LOGS & EDUCATION -->
  {#if workExperiences.display || educationInfo.display}
    <section id="missions" aria-labelledby="missions-heading">
      <div class="sec-head">
        <div>
          <span class="sec-kicker">03 // FIELD MISSIONS & ORIGIN</span>
          <h2 id="missions-heading" class="sec-title">Experience & Education</h2>
        </div>
        <p class="sec-sub">CHRONOLOGICAL FIELD LOGS & ACADEMIC CREDENTIALS</p>
      </div>

      {#if workExperiences.display}
        <div class="missions-grid">
          {#each workExperiences.experience as exp (exp.role + exp.date)}
            <article class="cyber-panel mission-card">
              <div class="mission-head">
                <div class="logo-plate">
                  <img
                    src={resolveSharedAsset(exp.companylogo, buildBase)}
                    alt={`${exp.company} logo`}
                    width="48"
                    height="48"
                    loading="lazy"
                  />
                </div>
                <div class="mission-meta">
                  <span class="date-badge">{exp.date}</span>
                  <h3 class="mission-role">{exp.role}</h3>
                  <p class="mission-org">{exp.company}</p>
                </div>
              </div>

              <p class="mission-desc">{exp.desc}</p>

              <ul class="mission-bullets">
                {#each exp.descBullets as bullet}
                  <li>{bullet}</li>
                {/each}
              </ul>
            </article>
          {/each}
        </div>
      {/if}

      {#if educationInfo.display}
        <div class="edu-stack">
          {#each educationInfo.schools as school (school.schoolName)}
            <article class="cyber-panel cyber-panel-magenta edu-card">
              <div class="logo-plate edu-logo">
                <img
                  src={resolveSharedAsset(school.logo, buildBase)}
                  alt={`${school.schoolName} crest`}
                  width="54"
                  height="54"
                  loading="lazy"
                />
              </div>
              <div class="edu-body">
                <div class="edu-top">
                  <div>
                    <span class="date-badge date-magenta">ACADEMIC ORIGIN // {school.duration}</span>
                    <h3 class="mission-role">{school.subHeader}</h3>
                    <p class="mission-org">{school.schoolName}</p>
                  </div>
                </div>
                <p class="mission-desc">{school.desc}</p>
                <ul class="mission-bullets">
                  {#each school.descBullets as bullet}
                    <li>{bullet}</li>
                  {/each}
                </ul>
              </div>
            </article>
          {/each}
        </div>
      {/if}
    </section>
  {/if}

  <!-- 04. FEATURED PROJECTS -->
  {#if bigProjects.display && bigProjects.projects.length > 0}
    <section id="projects" aria-labelledby="projects-heading">
      <div class="sec-head">
        <div>
          <span class="sec-kicker">04 // SHIPPED BUILDS &amp; REPOSITORIES</span>
          <h2 id="projects-heading" class="sec-title">{bigProjects.title}</h2>
        </div>
        <p class="sec-sub">{bigProjects.subtitle}</p>
      </div>

      <div class="projects-grid">
        {#each bigProjects.projects as proj, idx (proj.projectName)}
          <article class="cyber-panel project-card">
            <div class="mission-head">
              <div class="logo-plate">
                <img
                  src={resolveSharedAsset(proj.image, buildBase)}
                  alt={`${proj.projectName} emblem`}
                  width="48"
                  height="48"
                  loading="lazy"
                />
              </div>
              <div class="mission-meta">
                <span class="date-badge">BUILD // 0{idx + 1}</span>
                <h3 class="mission-role">{proj.projectName}</h3>
              </div>
            </div>

            <p class="mission-desc project-desc">{proj.projectDesc}</p>

            {#if proj.footerLink && proj.footerLink.length > 0}
              <div class="project-links">
                {#each proj.footerLink as link (link.url)}
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-cyber project-link-btn"
                  >
                    {link.name} ↗
                  </a>
                {/each}
              </div>
            {/if}
          </article>
        {/each}
      </div>
    </section>
  {/if}

  <!-- 05. INTERACTIVE NETRUNNER TERMINAL -->
  <section id="shell" aria-labelledby="shell-heading">
    <div class="sec-head">
      <div>
        <span class="sec-kicker">05 // COMMAND DECK</span>
        <h2 id="shell-heading" class="sec-title">Nightrunner Shell</h2>
      </div>
      <p class="sec-sub">LIVE SVELTE 5 STATEFUL CLI MODULE</p>
    </div>

    <TerminalDeck {scanlines} onToggleFx={toggleFx} />
  </section>

  <!-- 06. ENCRYPTED COMMS & SOCIAL MATRIX -->
  <section id="comms" aria-labelledby="comms-heading">
    <div class="sec-head">
      <div>
        <span class="sec-kicker">06 // DIRECT UPLINK</span>
        <h2 id="comms-heading" class="sec-title">{contactInfo.title}</h2>
      </div>
      <p class="sec-sub">{contactInfo.subtitle}</p>
    </div>

    <div class="comms-grid">
      <div class="cyber-panel contact-box">
        <span class="yellow-tag">PRIMARY DISPATCH CHANNEL</span>
        <a href={`mailto:${contactInfo.email_address}`} class="email-hero">
          {contactInfo.email_address}
        </a>
        <div class="hero-actions">
          <a href={`mailto:${contactInfo.email_address}`} class="btn-cyber btn-cyber-primary">
            SEND TRANSMISSION
          </a>
          <button type="button" class="btn-cyber" onclick={copyEmail}>
            {copiedEmail ? "COPIED TO CLIPBOARD ✓" : "COPY ADDRESS"}
          </button>
        </div>
      </div>

      {#if socialMediaLinks.display}
        <div class="cyber-panel cyber-panel-cyan">
          <h3 class="panel-heading">NETWORK ENDPOINTS ({socialList.length})</h3>
          <div class="social-grid">
            {#each socialList as item (item.id)}
              {@const icon = getSocialIcon(item.id)}
              <a
                href={item.url}
                target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                class="social-tile"
              >
                <span class="social-ico-wrap">
                  <svg viewBox={icon.viewBox} class="mini-icon" aria-hidden="true">
                    {#each icon.paths as d}
                      <path
                        {d}
                        fill={icon.strokeOnly ? "none" : "currentColor"}
                        stroke={icon.strokeOnly ? "currentColor" : "none"}
                        stroke-width={icon.strokeOnly ? "2" : undefined}
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    {/each}
                  </svg>
                </span>
                <span class="social-meta">
                  <span class="social-lbl">{item.label}</span>
                  {#if item.handle}
                    <span class="social-hdl">{item.handle}</span>
                  {/if}
                </span>
              </a>
            {/each}
          </div>
        </div>
      {/if}
    </div>
  </section>
</main>

<style>
  /* Hero Layout */
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(300px, 1fr);
    gap: 22px;
    align-items: stretch;
  }

  .hero-main {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 18px;
  }

  .hero-eyebrow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .yellow-tag {
    display: inline-block;
    padding: 4px 10px;
    background: var(--cyber-yellow);
    color: #07080f;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .status-tag {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--cyber-cyan);
    padding: 4px 10px;
    border: 1px solid var(--border-cyan);
    background: rgba(5, 217, 232, 0.08);
  }

  .hero-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 5.2vw, 4rem);
    font-weight: 700;
    line-height: 1.02;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--text-primary);
    text-shadow: 0 0 28px rgba(5, 217, 232, 0.2);
  }

  .hero-bio {
    margin: 0;
    font-size: 1.06rem;
    line-height: 1.72;
    color: var(--text-body);
    max-width: 64ch;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 4px;
  }

  /* Hero HUD Card */
  .hero-hud {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
  }

  .hud-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .hud-id {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--text-muted);
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .kpi-box {
    background: var(--bg-inset);
    border: 1px solid var(--border-subtle);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .kpi-val {
    font-family: var(--font-display);
    font-size: 1.85rem;
    font-weight: 700;
    line-height: 1;
    color: var(--cyber-cyan);
  }

  .kpi-val.kpi-accent {
    color: var(--cyber-yellow);
  }

  .kpi-lbl {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .hero-socials {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .mini-social {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--border-subtle);
    background: rgba(7, 8, 15, 0.72);
    color: var(--text-body);
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    transition: border-color 140ms ease, color 140ms ease;
  }

  .mini-social:hover {
    border-color: var(--cyber-yellow);
    color: var(--cyber-yellow);
  }

  .mini-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  /* Loadout Grid */
  .loadout-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
    align-items: start;
  }

  .panel-heading {
    margin: 0 0 14px;
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cyber-yellow);
  }

  .cap-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .cap-item {
    padding: 12px 14px;
    background: var(--bg-inset);
    border: 1px solid var(--border-subtle);
    border-left: 3px solid var(--cyber-cyan);
    font-size: 0.95rem;
    color: var(--text-body);
    line-height: 1.55;
  }

  .chip-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 9px;
  }

  .stack-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    background: var(--bg-inset);
    border: 1px solid var(--border-subtle);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
  }

  .stack-chip:hover {
    border-color: var(--cyber-cyan);
    color: var(--cyber-cyan);
  }

  .stack-chip.is-active {
    border-color: var(--cyber-yellow);
    background: rgba(252, 238, 10, 0.14);
    color: var(--cyber-yellow);
  }

  .chip-svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .chip-readout {
    margin: 14px 0 0;
    padding: 10px 12px;
    background: rgba(5, 217, 232, 0.06);
    border: 1px solid rgba(5, 217, 232, 0.22);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--cyber-cyan);
  }

  /* Telemetry Bars */
  .telemetry-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 18px;
  }

  .filter-pills {
    display: inline-flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .f-pill {
    border: 1px solid var(--border-subtle);
    background: var(--bg-inset);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 5px 10px;
    cursor: pointer;
  }

  .f-pill.is-on {
    background: var(--cyber-cyan);
    border-color: var(--cyber-cyan);
    color: #07080f;
  }

  .bars-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .bar-meta {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 7px;
  }

  .bar-name {
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .bar-pct {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--cyber-yellow);
    flex-shrink: 0;
  }

  .bar-track {
    height: 11px;
    background: var(--bg-inset);
    border: 1px solid rgba(148, 163, 184, 0.24);
    overflow: hidden;
    position: relative;
  }

  .bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--cyber-cyan) 0%, var(--cyber-yellow) 100%);
    box-shadow: 0 0 14px rgba(5, 217, 232, 0.4);
  }

  /* Missions & Education */
  .missions-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .mission-card {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .mission-head {
    display: flex;
    align-items: flex-start;
    gap: 14px;
  }

  .logo-plate {
    flex-shrink: 0;
    width: 54px;
    height: 54px;
    background: #f8fafc;
    border: 2px solid var(--cyber-cyan);
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-plate img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  .date-badge {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--cyber-cyan);
    margin-bottom: 4px;
  }

  .date-magenta {
    color: #ff6b9d;
  }

  .mission-role {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.25;
    color: var(--text-primary);
  }

  .mission-org {
    margin: 3px 0 0;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--cyber-yellow);
  }

  .mission-desc {
    margin: 0;
    font-size: 0.94rem;
    line-height: 1.6;
    color: var(--text-body);
  }

  .mission-bullets {
    margin: 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--text-body);
  }

  .edu-stack {
    margin-top: 20px;
  }

  .edu-card {
    display: flex;
    align-items: flex-start;
    gap: 18px;
  }

  .edu-logo {
    width: 64px;
    height: 64px;
    border-color: var(--cyber-magenta);
  }

  .edu-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  /* Featured Projects */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .project-desc {
    flex: 1 1 auto;
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid rgba(148, 163, 184, 0.18);
  }

  .project-link-btn {
    padding: 7px 12px;
    font-size: 0.74rem;
    min-height: 34px;
  }

  /* Comms */
  .comms-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
    gap: 22px;
    align-items: stretch;
  }

  .contact-box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;
  }

  .email-hero {
    font-family: var(--font-display);
    font-size: clamp(1.2rem, 2.2vw, 1.65rem);
    font-weight: 700;
    color: var(--cyber-cyan);
    text-decoration: none;
    word-break: break-all;
  }

  .email-hero:hover {
    text-decoration: underline;
    color: var(--cyber-yellow);
  }

  .social-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
    gap: 10px;
  }

  .social-tile {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 10px 12px;
    background: var(--bg-inset);
    border: 1px solid var(--border-subtle);
    text-decoration: none;
    min-width: 0;
    transition: border-color 140ms ease, transform 140ms ease;
  }

  .social-tile:hover {
    border-color: var(--cyber-cyan);
    transform: translateY(-2px);
  }

  .social-ico-wrap {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(5, 217, 232, 0.1);
    border: 1px solid var(--border-cyan);
    color: var(--cyber-cyan);
  }

  .social-meta {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .social-lbl {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .social-hdl {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Responsive */
  @media (max-width: 1020px) {
    .hero-grid,
    .loadout-grid,
    .comms-grid {
      grid-template-columns: 1fr;
    }
    .missions-grid,
    .projects-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 680px) {
    .missions-grid,
    .projects-grid {
      grid-template-columns: 1fr;
    }
    .edu-card {
      flex-direction: column;
    }
    .hero-socials {
      grid-template-columns: 1fr;
    }
  }
</style>
