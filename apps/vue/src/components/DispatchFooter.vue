<script setup lang="ts">
import { ref } from "vue";
import type { ContactInfo, SocialLinkItem } from "@chameleon/content";

const props = defineProps<{
  contactInfo: ContactInfo;
  socialList: SocialLinkItem[];
  showSocials: boolean;
  username: string;
}>();

const copied = ref(false);

const tileAccents = ["#FFE600", "#FF2A85", "#2E5BFF", "#8EFF9A", "#FFFDF5"];

function getTileColor(idx: number): string {
  return tileAccents[idx % tileAccents.length];
}

function isBlueTile(idx: number): boolean {
  return getTileColor(idx) === "#2E5BFF";
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.contactInfo.email_address);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <footer id="contact" class="dispatch-footer" aria-labelledby="contact-title">
    <div class="zine-container">
      <div class="dispatch-panel brutal-box">
        <div class="dispatch-head">
          <div>
            <span class="section-kicker section-kicker--yellow">SIGNAL DISPATCH // OPEN CHANNEL</span>
            <h2 id="contact-title" class="section-title dispatch-title">
              {{ contactInfo.title }}
            </h2>
            <p class="dispatch-subtitle">{{ contactInfo.subtitle }}</p>
          </div>

          <div class="dispatch-actions">
            <a :href="`mailto:${contactInfo.email_address}`" class="brutal-btn">
              ✉ {{ contactInfo.email_address }}
            </a>
            <button
              type="button"
              class="brutal-btn brutal-btn--magenta"
              @click="copyEmail"
            >
              {{ copied ? "✓ COPIED TO CLIPBOARD!" : "⎘ COPY EMAIL" }}
            </button>
          </div>
        </div>

        <div
          v-if="showSocials && socialList.length"
          class="social-board"
          aria-label="Social and community channels"
        >
          <a
            v-for="(item, idx) in socialList"
            :key="item.id"
            :href="item.url"
            :target="item.url.startsWith('mailto:') ? undefined : '_blank'"
            :rel="item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
            class="social-sticker"
            :class="{ 'is-blue': isBlueTile(idx) }"
            :style="{ '--hover-bg': getTileColor(idx) }"
          >
            <span class="social-sticker__top">
              <span class="social-sticker__label">{{ item.label }}</span>
              <span class="social-sticker__arrow" aria-hidden="true">↗</span>
            </span>
            <span v-if="item.handle" class="social-sticker__handle">{{ item.handle }}</span>
          </a>
        </div>

        <div class="colophon">
          <span>ZINE LAB // {{ username.toUpperCase() }}</span>
          <span>VUE 3.5 + VITE // NEO-BRUTALIST HARDWARE ARCADE</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.dispatch-footer {
  padding: 24px 0 12px;
}

.dispatch-panel {
  padding: 28px;
  background: var(--ink-black);
  color: var(--bg-cream);
  box-shadow: 10px 10px 0 var(--hot-magenta);
}

.dispatch-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 24px;
  border-bottom: 3px dashed rgba(255, 253, 245, 0.35);
}

.dispatch-title {
  color: var(--electric-yellow);
}

.dispatch-subtitle {
  margin: 10px 0 0;
  max-width: 60ch;
  color: var(--bg-cream);
  font-size: 0.95rem;
}

.dispatch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.social-board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding: 24px 0;
}

.social-sticker {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  background: var(--surface-white);
  color: var(--ink-black);
  border: 3px solid var(--bg-cream);
  box-shadow: 4px 4px 0 var(--cobalt-blue);
  text-decoration: none;
  transition: transform 0.12s ease, background-color 0.12s ease, box-shadow 0.12s ease;
}

.social-sticker:hover {
  background: var(--hover-bg);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--electric-yellow);
}

.social-sticker.is-blue:hover {
  color: var(--surface-white);
}

.social-sticker__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.social-sticker__label {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
  text-transform: uppercase;
}

.social-sticker__arrow {
  font-weight: 700;
  font-size: 1rem;
}

.social-sticker__handle {
  font-size: 0.78rem;
  font-weight: 700;
  word-break: break-word;
}

.colophon {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 3px solid rgba(255, 253, 245, 0.25);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--electric-yellow);
  letter-spacing: 0.04em;
}

@media (max-width: 860px) {
  .social-board {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .dispatch-panel {
    padding: 20px 16px;
  }

  .social-board {
    grid-template-columns: 1fr;
  }
}
</style>
