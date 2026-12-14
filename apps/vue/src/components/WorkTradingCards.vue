<script setup lang="ts">
import { reactive } from "vue";
import { resolveSharedAsset, type WorkExperiencesSection } from "@chameleon/content";

const props = defineProps<{
  workExperiences: WorkExperiencesSection;
}>();

const buildBase = import.meta.env.VITE_CHAMELEON_BASE || "/";
const flippedMap = reactive<Record<number, boolean>>({});

const cardThemes = [
  { frontHeader: "#FFE600", backHeader: "#FF2A85", shadow: "#000000" },
  { frontHeader: "#FF2A85", backHeader: "#2E5BFF", shadow: "#000000" },
  { frontHeader: "#2E5BFF", backHeader: "#FFE600", shadow: "#000000" }
];

function isFlipped(index: number): boolean {
  return Boolean(flippedMap[index]);
}

function toggleCard(index: number) {
  flippedMap[index] = !flippedMap[index];
}

function flipAll(state: boolean) {
  props.workExperiences.experience.forEach((_, idx) => {
    flippedMap[idx] = state;
  });
}

function logoSrc(filename: string): string {
  return resolveSharedAsset(filename, buildBase);
}

function isBlueHeader(bg: string): boolean {
  return bg === "#2E5BFF";
}
</script>

<template>
  <section
    v-if="workExperiences.display"
    id="work"
    class="zine-section"
    aria-labelledby="work-title"
  >
    <div class="zine-container">
      <div class="section-header">
        <div>
          <span class="section-kicker section-kicker--yellow">COLLECTIBLE DECK // EXPERIENCE</span>
          <h2 id="work-title" class="section-title">FIELD TRADING CARDS</h2>
          <p class="section-subtitle">
            Click or press Enter on any collectible card to flip it and inspect mission logs.
          </p>
        </div>

        <div class="deck-actions">
          <button type="button" class="brutal-btn btn-compact" @click="flipAll(true)">
            ↻ FLIP ALL LOGS
          </button>
          <button
            type="button"
            class="brutal-btn brutal-btn--white btn-compact"
            @click="flipAll(false)"
          >
            ↺ FRONT DECK
          </button>
        </div>
      </div>

      <div class="cards-grid">
        <div
          v-for="(entry, idx) in workExperiences.experience"
          :key="`${entry.company}-${entry.date}`"
          class="card-slot"
        >
          <button
            type="button"
            class="trading-card"
            :class="{ 'is-flipped': isFlipped(idx) }"
            :aria-expanded="isFlipped(idx)"
            :aria-label="`${entry.role} at ${entry.company}, ${entry.date}. ${isFlipped(idx) ? 'Showing mission log, activate to flip to front.' : 'Activate to flip for mission log.'}`"
            @click="toggleCard(idx)"
          >
            <span class="trading-card__inner">
              <!-- FRONT FACE -->
              <span class="card-face card-face--front" :aria-hidden="isFlipped(idx)">
                <span
                  class="card-ribbon"
                  :class="{ 'is-blue': isBlueHeader(cardThemes[idx % cardThemes.length].frontHeader) }"
                  :style="{ backgroundColor: cardThemes[idx % cardThemes.length].frontHeader }"
                >
                  <span class="card-serial">CARD #0{{ idx + 1 }}</span>
                  <span class="card-date">{{ entry.date }}</span>
                </span>

                <span class="card-artframe">
                  <img
                    :src="logoSrc(entry.companylogo)"
                    :alt="`${entry.company} emblem`"
                    class="card-logo"
                    loading="lazy"
                  />
                </span>

                <span class="card-body">
                  <span class="card-company">{{ entry.company }}</span>
                  <span class="card-role">{{ entry.role }}</span>
                  <span class="card-teaser">{{ entry.desc }}</span>
                </span>

                <span class="card-footer-cta">
                  <span>FLIP FOR MISSION LOG</span>
                  <span aria-hidden="true">↻</span>
                </span>
              </span>

              <!-- BACK FACE -->
              <span class="card-face card-face--back" :aria-hidden="!isFlipped(idx)">
                <span
                  class="card-ribbon"
                  :class="{ 'is-blue': isBlueHeader(cardThemes[idx % cardThemes.length].backHeader) }"
                  :style="{ backgroundColor: cardThemes[idx % cardThemes.length].backHeader }"
                >
                  <span class="card-serial">MISSION LOG // #0{{ idx + 1 }}</span>
                  <span class="card-date">{{ entry.date }}</span>
                </span>

                <span class="card-back-content">
                  <span class="card-role">{{ entry.role }}</span>
                  <span class="card-company">{{ entry.company }}</span>
                  <span class="card-desc-full">{{ entry.desc }}</span>

                  <ul class="mission-bullets">
                    <li v-for="(bullet, bIdx) in entry.descBullets" :key="bIdx">
                      {{ bullet }}
                    </li>
                  </ul>
                </span>

                <span class="card-footer-cta card-footer-cta--back">
                  <span>FLIP BACK TO ART</span>
                  <span aria-hidden="true">↺</span>
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.deck-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-compact {
  padding: 9px 14px;
  font-size: 0.78rem;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

.card-slot {
  perspective: 1200px;
  display: flex;
}

.trading-card {
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  display: flex;
}

.trading-card__inner {
  width: 100%;
  display: grid;
  grid-template: 1fr / 1fr;
  transform-style: preserve-3d;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.trading-card.is-flipped .trading-card__inner {
  transform: rotateY(180deg);
}

.card-face {
  grid-area: 1 / 1;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--surface-white);
  border: var(--border-solid);
  box-shadow: var(--shadow-hard);
  border-radius: var(--radius-sharp);
  overflow: hidden;
  transition: box-shadow 0.14s ease;
}

.trading-card:hover .card-face {
  box-shadow: 9px 9px 0 var(--ink-black);
}

.card-face--back {
  transform: rotateY(180deg);
  background: var(--bg-cream);
}

.card-ribbon {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: var(--border-solid);
  color: var(--ink-black);
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
}

.card-ribbon.is-blue {
  color: var(--surface-white);
}

.card-serial {
  font-family: var(--font-display);
  font-weight: 800;
  letter-spacing: 0.04em;
}

.card-date {
  padding: 2px 7px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  font-size: 0.7rem;
}

.card-artframe {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 156px;
  padding: 16px;
  background:
    repeating-linear-gradient(
      -45deg,
      #fffdf5,
      #fffdf5 10px,
      #f2efe2 10px,
      #f2efe2 20px
    );
  border-bottom: var(--border-solid);
}

.card-logo {
  max-height: 112px;
  max-width: 82%;
  object-fit: contain;
  border: 3px solid var(--ink-black);
  background: var(--surface-white);
  padding: 8px;
  box-shadow: 4px 4px 0 var(--ink-black);
}

.card-body,
.card-back-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 16px;
  flex: 1;
}

.card-company {
  display: inline-block;
  align-self: flex-start;
  padding: 2px 8px;
  background: var(--electric-yellow);
  border: 2px solid var(--ink-black);
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
}

.card-role {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.24rem;
  line-height: 1.15;
}

.card-teaser,
.card-desc-full {
  font-size: 0.88rem;
  line-height: 1.55;
}

.mission-bullets {
  margin: 6px 0 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.86rem;
  line-height: 1.5;
}

.mission-bullets li::marker {
  content: "▶ ";
  color: var(--ink-black);
  font-weight: 700;
}

.card-footer-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 16px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  border-top: var(--border-solid);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.card-footer-cta--back {
  background: var(--cobalt-blue);
  color: var(--surface-white);
}

@media (max-width: 980px) {
  .cards-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .trading-card__inner {
    transition: none;
  }

  .trading-card.is-flipped .trading-card__inner {
    transform: none;
  }

  .trading-card .card-face--back {
    transform: none;
    display: none;
  }

  .trading-card.is-flipped .card-face--front {
    display: none;
  }

  .trading-card.is-flipped .card-face--back {
    display: flex;
  }
}
</style>
