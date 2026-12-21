<script lang="ts">
  interface Props {
    scanlines: boolean;
    onToggleFx: () => void;
  }

  let { scanlines, onToggleFx }: Props = $props();

  const NAV_LINKS = [
    { href: "#profile", code: "01", label: "Profile" },
    { href: "#loadout", code: "02", label: "Loadout" },
    { href: "#missions", code: "03", label: "Missions" },
    { href: "#projects", code: "04", label: "Projects" },
    { href: "#shell", code: "05", label: "Shell" },
    { href: "#comms", code: "06", label: "Comms" }
  ];
</script>

<header class="hud-nav">
  <div class="hud-nav-inner">
    <a href="#profile" class="hud-brand">
      <span class="hud-pulse" aria-hidden="true"></span>
      <span class="hud-brand-text">NIGHTRUNNER</span>
      <span class="hud-brand-tag">// SVELTE 5</span>
    </a>

    <nav class="hud-links" aria-label="Section navigation">
      {#each NAV_LINKS as item (item.href)}
        <a href={item.href} class="hud-link">
          <span class="hud-link-code">{item.code}</span>
          <span>{item.label}</span>
        </a>
      {/each}
    </nav>

    <button
      type="button"
      class="fx-btn"
      class:is-on={scanlines}
      aria-pressed={scanlines}
      onclick={onToggleFx}
    >
      CRT FX: {scanlines ? "ON" : "OFF"}
    </button>
  </div>
</header>

<style>
  .hud-nav {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(7, 8, 15, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(5, 217, 232, 0.28);
  }

  .hud-nav-inner {
    max-width: 1240px;
    margin: 0 auto;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  .hud-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    text-decoration: none;
    white-space: nowrap;
  }

  .hud-pulse {
    width: 9px;
    height: 9px;
    background: var(--cyber-yellow);
    box-shadow: 0 0 12px var(--cyber-yellow);
  }

  .hud-brand-text {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--text-primary);
  }

  .hud-brand-tag {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--cyber-cyan);
    font-weight: 700;
  }

  .hud-links {
    display: flex;
    align-items: center;
    gap: 4px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .hud-links::-webkit-scrollbar {
    display: none;
  }

  .hud-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 11px;
    border-radius: 6px;
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-body);
    white-space: nowrap;
    transition: background-color 140ms ease, color 140ms ease;
  }

  .hud-link:hover {
    background: rgba(5, 217, 232, 0.12);
    color: var(--cyber-cyan);
  }

  .hud-link-code {
    color: var(--cyber-yellow);
    font-size: 0.7rem;
  }

  .fx-btn {
    border: 1px solid var(--border-subtle);
    background: rgba(14, 18, 34, 0.85);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 7px 12px;
    cursor: pointer;
    white-space: nowrap;
    transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
  }

  .fx-btn.is-on {
    border-color: var(--cyber-cyan);
    color: var(--cyber-cyan);
    background: rgba(5, 217, 232, 0.12);
  }

  .fx-btn:hover {
    border-color: var(--cyber-yellow);
    color: var(--cyber-yellow);
  }

  @media (max-width: 820px) {
    .hud-brand-tag {
      display: none;
    }
  }

  @media (max-width: 640px) {
    .hud-nav-inner {
      padding: 10px 14px;
      flex-wrap: wrap;
      gap: 8px;
    }
    .hud-links {
      order: 3;
      width: 100%;
      padding-top: 6px;
      border-top: 1px solid rgba(148, 163, 184, 0.14);
    }
  }
</style>
