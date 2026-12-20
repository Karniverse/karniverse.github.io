<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import type { SkillsSection } from "@chameleon/content";
import SkillIcon from "./SkillIcon.vue";

const props = defineProps<{
  skillsSection: SkillsSection;
}>();

const ANGLE_CYCLE = [-6, 4, -3, 7, 0];
const COLOR_ACCENTS = ["#FFE600", "#FF2A85", "#2E5BFF", "#8EFF9A", "#FFFDF5"];

const badgeSteps = reactive<Record<string, number>>({});
const selectedSkill = ref<string>(props.skillsSection.softwareSkills[0]?.skillName ?? "");

const skillNotes: Record<string, string> = {
  typescript: "Type-safe full-stack apps, API proxies & multi-framework shared schemas.",
  svelte: "Production SvelteKit PWAs (AiKart, SGTG, Watchlist) on Cloudflare Pages & Linux.",
  reactjs: "Component UIs including the Kartix Tauri video converter & orbital dashboards.",
  nodejs: "Server adapters, local build pipelines, API relays & automation tooling.",
  rust: "Tauri desktop video converter (Kartix), Win32 taskbar monitor (RustBar) & static musl CLIs.",
  python: "InsightFace + Ollama photo sorting pipelines, FFmpeg scripts & SBC telemetry.",
  linux: "Orange Pi Zero 2W homelab, systemd services, Samba storage & Cloudflare Tunnels.",
  arduino: "Custom WiFi Macro Keypad (WiFiDuck-inspired), ESP32-S3 HID & sensor circuits.",
  html: "Semantic markup foundations for web tools & zine layouts.",
  css: "Bold grid systems, Neo-Brutalist cards & responsive styling.",
  javascript: "Interactive browser experiments, DOM tooling & client logic.",
  npm: "Package orchestration, workspace tooling & dependency management."
};

function getAngle(skillName: string, index: number): number {
  const step = badgeSteps[skillName];
  if (step === undefined) {
    return ANGLE_CYCLE[index % ANGLE_CYCLE.length];
  }
  return ANGLE_CYCLE[step % ANGLE_CYCLE.length];
}

function getBg(index: number): string {
  return COLOR_ACCENTS[index % COLOR_ACCENTS.length];
}

function isDarkBg(index: number): boolean {
  return getBg(index) === "#2E5BFF";
}

function rotateSticker(skillName: string, index: number) {
  const current = badgeSteps[skillName] ?? index;
  badgeSteps[skillName] = current + 1;
  selectedSkill.value = skillName;
}

function shuffleAll() {
  props.skillsSection.softwareSkills.forEach((skill, idx) => {
    const current = badgeSteps[skill.skillName] ?? idx;
    badgeSteps[skill.skillName] = current + 1 + (idx % 2);
  });
}

function resetAngles() {
  props.skillsSection.softwareSkills.forEach((skill) => {
    badgeSteps[skill.skillName] = 4; // 0deg
  });
}

const activeInspectorText = computed(() => {
  const key = selectedSkill.value.toLowerCase();
  return skillNotes[key] ?? "Hands-on prototyping, hardware testing & rapid iteration.";
});
</script>

<template>
  <section
    v-if="skillsSection.display"
    id="skills"
    class="zine-section"
    aria-labelledby="skills-title"
  >
    <div class="zine-container">
      <div class="section-header">
        <div>
          <span class="section-kicker section-kicker--magenta">STICKER BOARD // CAPABILITIES</span>
          <h2 id="skills-title" class="section-title">{{ skillsSection.title }}</h2>
          <p class="section-subtitle">{{ skillsSection.subTitle }}</p>
        </div>

        <div class="sticker-controls">
          <button type="button" class="brutal-btn brutal-btn--white btn-compact" @click="shuffleAll">
            ↻ SHUFFLE STICKERS
          </button>
          <button type="button" class="brutal-btn btn-compact" @click="resetAngles">
            ⊞ STRAIGHTEN
          </button>
        </div>
      </div>

      <!-- Rotatable Pop-Art Skill Badges -->
      <div class="sticker-board brutal-box">
        <div class="sticker-board__hint">
          CLICK OR PRESS ANY STICKER TO ROTATE &amp; INSPECT LAB NOTES
        </div>

        <div class="sticker-grid" role="list" aria-label="Interactive skill stickers">
          <button
            v-for="(skill, idx) in skillsSection.softwareSkills"
            :key="skill.skillName"
            type="button"
            role="listitem"
            class="skill-sticker"
            :class="{
              'is-selected': selectedSkill === skill.skillName,
              'is-dark-bg': isDarkBg(idx)
            }"
            :style="{
              transform: `rotate(${getAngle(skill.skillName, idx)}deg)`,
              backgroundColor: getBg(idx)
            }"
            :aria-pressed="selectedSkill === skill.skillName"
            @click="rotateSticker(skill.skillName, idx)"
          >
            <SkillIcon :skill-name="skill.skillName" />
            <span class="skill-sticker__name">{{ skill.skillName }}</span>
            <span class="skill-sticker__deg">{{ getAngle(skill.skillName, idx) }}°</span>
          </button>
        </div>

        <div class="inspector-strip" aria-live="polite">
          <span class="inspector-strip__badge">SELECTED // {{ selectedSkill.toUpperCase() }}</span>
          <span class="inspector-strip__copy">{{ activeInspectorText }}</span>
        </div>
      </div>

      <!-- 3 Capability Bullets -->
      <div class="capabilities-grid" role="list" aria-label="Core engineering highlights">
        <article
          v-for="(bullet, bIdx) in skillsSection.skills"
          :key="bIdx"
          role="listitem"
          class="capability-card brutal-box"
        >
          <div
            class="capability-card__num"
            :class="`capability-card__num--${bIdx % 3}`"
          >
            0{{ bIdx + 1 }}
          </div>
          <p class="capability-card__text">{{ bullet }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sticker-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-compact {
  padding: 9px 14px;
  font-size: 0.78rem;
}

.sticker-board {
  padding: 24px;
  background: var(--bg-cream);
  margin-bottom: 24px;
}

.sticker-board__hint {
  display: inline-block;
  margin-bottom: 18px;
  padding: 4px 10px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.sticker-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: flex-start;
  padding: 8px 4px 18px;
}

.skill-sticker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: var(--border-solid);
  box-shadow: 5px 5px 0 var(--ink-black);
  color: var(--ink-black);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.98rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.14s ease;
}

.skill-sticker.is-dark-bg {
  color: var(--surface-white);
}

.skill-sticker:hover {
  box-shadow: 8px 8px 0 var(--ink-black);
  z-index: 2;
}

.skill-sticker.is-selected {
  outline: 4px dashed var(--ink-black);
  outline-offset: 4px;
  box-shadow: 8px 8px 0 var(--hot-magenta);
}

.skill-sticker__deg {
  padding: 2px 6px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
}

.inspector-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--surface-white);
  border: 3px solid var(--ink-black);
  box-shadow: 4px 4px 0 var(--ink-black);
}

.inspector-strip__badge {
  padding: 4px 10px;
  background: var(--cobalt-blue);
  color: var(--surface-white);
  border: 2.5px solid var(--ink-black);
  font-size: 0.78rem;
  font-weight: 700;
}

.inspector-strip__copy {
  font-size: 0.92rem;
  font-weight: 700;
}

.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.capability-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: var(--surface-white);
}

.capability-card__num {
  align-self: flex-start;
  padding: 4px 10px;
  border: 3px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--ink-black);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
}

.capability-card__num--0 {
  background: var(--electric-yellow);
  color: var(--ink-black);
}

.capability-card__num--1 {
  background: var(--hot-magenta);
  color: var(--ink-black);
}

.capability-card__num--2 {
  background: var(--cobalt-blue);
  color: var(--surface-white);
}

.capability-card__text {
  margin: 0;
  font-size: 0.94rem;
  font-weight: 700;
  line-height: 1.55;
}

@media (max-width: 900px) {
  .capabilities-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .sticker-board {
    padding: 16px;
  }

  .skill-sticker {
    padding: 10px 12px;
    font-size: 0.88rem;
  }
}
</style>
