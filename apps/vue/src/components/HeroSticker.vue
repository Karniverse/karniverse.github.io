<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import type { GreetingData } from "@chameleon/content";

const props = defineProps<{
  greeting: GreetingData;
  isHireable: boolean;
}>();

const STORAGE_KEY = "chameleon_vue_zap_count";
const zaps = ref<number>(42);
const burstWord = ref<string>("READY!");
const isPressed = ref<boolean>(false);
const sfxEnabled = ref<boolean>(false);

const burstPalette = ["ZAP!", "POW!", "1UP!", "OVERCLOCK!", "SUPER!", "CRITICAL HIT!", "ZINE +1"];

onMounted(() => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = Number.parseInt(saved, 10);
      if (Number.isFinite(parsed) && parsed >= 0) {
        zaps.value = parsed;
      }
    }
  } catch {
    // Ignore storage errors in private browsing
  }
});

const paddedScore = computed(() => String(zaps.value).padStart(4, "0"));

function playChirp() {
  if (!sfxEnabled.value || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1040, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
    osc.onended = () => {
      void ctx.close();
    };
  } catch {
    // Ignore audio context restrictions
  }
}

function triggerZap() {
  zaps.value += 1;
  burstWord.value = burstPalette[zaps.value % burstPalette.length];
  isPressed.value = true;
  playChirp();
  window.setTimeout(() => {
    isPressed.value = false;
  }, 160);
  try {
    window.localStorage.setItem(STORAGE_KEY, String(zaps.value));
  } catch {
    // Ignore storage errors
  }
}
</script>

<template>
  <section
    v-if="greeting.displayGreeting"
    id="hero"
    class="zine-section hero-section"
    aria-labelledby="hero-title"
  >
    <div class="zine-container">
      <div class="hero-grid">
        <!-- Left Main Zine Hero Card -->
        <article class="hero-card brutal-box">
          <div class="hero-badges">
            <span class="sticker-pill sticker-pill--magenta">ISSUE #04 // ZINE LAB</span>
            <span class="sticker-pill sticker-pill--blue">@{{ greeting.username }}</span>
            <span
              class="sticker-pill"
              :class="isHireable ? 'sticker-pill--yellow' : 'sticker-pill--white'"
            >
              {{ isHireable ? "OPEN FOR MISSIONS" : "PLAYTESTING & BUILDING" }}
            </span>
          </div>

          <h1 id="hero-title" class="hero-title">
            {{ greeting.title }}
          </h1>

          <p class="hero-subtitle">
            {{ greeting.subTitle }}
          </p>

          <div class="hero-actions">
            <a href="#stack" class="brutal-btn">
              ⚡ INSPECT TECH ARCADE
            </a>
            <a href="#contact" class="brutal-btn brutal-btn--blue">
              ☎ OPEN DISPATCH
            </a>
            <a
              v-if="greeting.resumeLink"
              :href="greeting.resumeLink"
              target="_blank"
              rel="noopener noreferrer"
              class="brutal-btn brutal-btn--white"
            >
              📄 RESUME
            </a>
          </div>
        </article>

        <!-- Right Interactive Arcade Zap Counter Sticker -->
        <aside class="arcade-box brutal-box" aria-label="Interactive arcade counter">
          <div class="arcade-box__top">
            <span class="arcade-box__label">ARCADE COUNTER</span>
            <button
              type="button"
              class="sfx-toggle"
              :aria-pressed="sfxEnabled"
              @click="sfxEnabled = !sfxEnabled"
            >
              {{ sfxEnabled ? "SFX: ON" : "SFX: OFF" }}
            </button>
          </div>

          <div class="arcade-screen" aria-live="polite">
            <div class="arcade-screen__row">
              <span class="arcade-screen__tag">HIGH ZAP</span>
              <span class="arcade-screen__burst" :class="{ 'is-popping': isPressed }">
                {{ burstWord }}
              </span>
            </div>
            <div class="arcade-screen__digits">{{ paddedScore }}</div>
          </div>

          <button
            type="button"
            class="zap-button"
            :class="{ 'is-pressed': isPressed }"
            @click="triggerZap"
          >
            <span class="zap-button__bolt" aria-hidden="true">⚡</span>
            <span>SMASH TO ZAP / LIKE</span>
          </button>

          <div class="arcade-telemetry">
            <div class="telemetry-chip">
              <span class="telemetry-chip__k">IOT</span>
              <span class="telemetry-chip__v">93%</span>
            </div>
            <div class="telemetry-chip">
              <span class="telemetry-chip__k">PC OPS</span>
              <span class="telemetry-chip__v">95%</span>
            </div>
            <div class="telemetry-chip">
              <span class="telemetry-chip__k">LOC</span>
              <span class="telemetry-chip__v">IN</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 24px;
  align-items: stretch;
}

.hero-card {
  position: relative;
  padding: 28px;
  background: var(--surface-white);
  box-shadow: var(--shadow-hard-lg);
}

.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.sticker-pill {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border: 3px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--ink-black);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
}

.sticker-pill--magenta {
  background: var(--hot-magenta);
  color: var(--ink-black);
  transform: rotate(-1.5deg);
}

.sticker-pill--blue {
  background: var(--cobalt-blue);
  color: var(--surface-white);
}

.sticker-pill--yellow {
  background: var(--electric-yellow);
  color: var(--ink-black);
}

.sticker-pill--white {
  background: var(--bg-cream);
  color: var(--ink-black);
}

.hero-title {
  margin: 0 0 16px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.4rem, 5.6vw, 4.1rem);
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  text-shadow: 4px 4px 0 var(--electric-yellow);
}

.hero-subtitle {
  margin: 0 0 24px;
  padding: 16px;
  background: var(--bg-cream);
  border: 3px solid var(--ink-black);
  font-size: 0.96rem;
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Arcade Box */
.arcade-box {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 22px;
  background: var(--electric-yellow);
  box-shadow: var(--shadow-hard-lg);
}

.arcade-box__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.arcade-box__label {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.95rem;
  letter-spacing: 0.04em;
}

.sfx-toggle {
  padding: 4px 10px;
  background: var(--surface-white);
  color: var(--ink-black);
  border: 2.5px solid var(--ink-black);
  box-shadow: 2px 2px 0 var(--ink-black);
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
}

.sfx-toggle[aria-pressed="true"] {
  background: var(--mint-flash);
}

.arcade-screen {
  background: var(--ink-black);
  color: var(--electric-yellow);
  border: var(--border-solid);
  padding: 16px;
  box-shadow: inset 0 0 0 2px #262626;
}

.arcade-screen__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.arcade-screen__tag {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--surface-white);
}

.arcade-screen__burst {
  display: inline-block;
  padding: 2px 8px;
  background: var(--hot-magenta);
  color: var(--ink-black);
  font-size: 0.75rem;
  font-weight: 700;
  transform: rotate(-3deg);
  transition: transform 0.14s ease;
}

.arcade-screen__burst.is-popping {
  transform: rotate(4deg) scale(1.12);
}

.arcade-screen__digits {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.3rem, 4vw, 3.1rem);
  line-height: 1;
  letter-spacing: 0.08em;
}

.zap-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 16px 18px;
  background: var(--hot-magenta);
  color: var(--ink-black);
  border: var(--border-solid);
  box-shadow: 6px 6px 0 var(--ink-black);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.05rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.12s ease;
}

.zap-button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 var(--ink-black);
}

.zap-button.is-pressed,
.zap-button:active {
  transform: translate(4px, 4px);
  box-shadow: 2px 2px 0 var(--ink-black);
  background: var(--mint-flash);
}

.zap-button__bolt {
  font-size: 1.25rem;
}

.arcade-telemetry {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.telemetry-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 6px;
  background: var(--surface-white);
  border: 3px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--ink-black);
}

.telemetry-chip__k {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.telemetry-chip__v {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero-card,
  .arcade-box {
    padding: 18px;
  }
}
</style>
