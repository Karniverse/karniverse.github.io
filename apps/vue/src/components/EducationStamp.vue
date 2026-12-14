<script setup lang="ts">
import { resolveSharedAsset, type EducationInfo } from "@chameleon/content";

defineProps<{
  educationInfo: EducationInfo;
}>();

const buildBase = import.meta.env.VITE_CHAMELEON_BASE || "/";

function logoUrl(filename: string): string {
  return resolveSharedAsset(filename, buildBase);
}
</script>

<template>
  <section
    v-if="educationInfo.display"
    id="education"
    class="zine-section"
    aria-labelledby="education-title"
  >
    <div class="zine-container">
      <div class="section-header">
        <div>
          <span class="section-kicker section-kicker--magenta">ACADEMIC ARCHIVE // CERTIFIED</span>
          <h2 id="education-title" class="section-title">EDUCATION STAMP</h2>
        </div>
      </div>

      <div class="edu-list">
        <article
          v-for="school in educationInfo.schools"
          :key="school.schoolName"
          class="edu-stamp brutal-box"
        >
          <div class="edu-stamp__seal" aria-hidden="true">VERIFIED // 2013</div>

          <div class="edu-stamp__grid">
            <div class="edu-logo-box">
              <img
                :src="logoUrl(school.logo)"
                :alt="`${school.schoolName} crest`"
                class="edu-logo"
                loading="lazy"
              />
              <span class="edu-duration">{{ school.duration }}</span>
            </div>

            <div class="edu-details">
              <h3 class="edu-school">{{ school.schoolName }}</h3>
              <p class="edu-degree">{{ school.subHeader }}</p>
              <p class="edu-desc">{{ school.desc }}</p>

              <ul class="edu-bullets">
                <li v-for="(bullet, idx) in school.descBullets" :key="idx">
                  {{ bullet }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.edu-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.edu-stamp {
  position: relative;
  padding: 26px;
  background: var(--surface-white);
  box-shadow: var(--shadow-hard-lg);
}

.edu-stamp__seal {
  position: absolute;
  top: -14px;
  right: 20px;
  padding: 6px 14px;
  background: var(--electric-yellow);
  color: var(--ink-black);
  border: var(--border-solid);
  box-shadow: 4px 4px 0 var(--ink-black);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  transform: rotate(2.5deg);
}

.edu-stamp__grid {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 24px;
  align-items: center;
}

.edu-logo-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 18px;
  background: var(--bg-cream);
  border: var(--border-solid);
  box-shadow: 4px 4px 0 var(--ink-black);
}

.edu-logo {
  width: 112px;
  height: 112px;
  object-fit: contain;
}

.edu-duration {
  padding: 4px 10px;
  background: var(--cobalt-blue);
  color: var(--surface-white);
  border: 2.5px solid var(--ink-black);
  font-size: 0.8rem;
  font-weight: 700;
}

.edu-school {
  margin: 0 0 6px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.35rem, 2.8vw, 1.85rem);
  line-height: 1.15;
}

.edu-degree {
  display: inline-block;
  margin: 0 0 12px;
  padding: 4px 10px;
  background: var(--hot-magenta);
  color: var(--ink-black);
  border: 2.5px solid var(--ink-black);
  font-weight: 700;
  font-size: 0.92rem;
}

.edu-desc {
  margin: 0 0 14px;
  font-size: 0.95rem;
  font-weight: 700;
}

.edu-bullets {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.92rem;
}

.edu-bullets li::marker {
  content: "★ ";
  color: var(--ink-black);
}

@media (max-width: 720px) {
  .edu-stamp {
    padding: 24px 18px 20px;
  }

  .edu-stamp__grid {
    grid-template-columns: 1fr;
  }

  .edu-logo-box {
    flex-direction: row;
    justify-content: space-between;
  }

  .edu-logo {
    width: 74px;
    height: 74px;
  }
}
</style>
