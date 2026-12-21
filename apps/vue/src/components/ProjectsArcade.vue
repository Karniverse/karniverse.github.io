<script setup lang="ts">
import { resolveSharedAsset, type BigProjectsSection } from "@chameleon/content";

defineProps<{
  bigProjects: BigProjectsSection;
}>();

const buildBase = import.meta.env.VITE_CHAMELEON_BASE || "/";
const ribbonColors = ["#FFE600", "#FF2A85", "#2E5BFF", "#8EFF9A"];

function logoSrc(filename: string): string {
  return resolveSharedAsset(filename, buildBase);
}

function isDarkRibbon(idx: number): boolean {
  return ribbonColors[idx % ribbonColors.length] === "#2E5BFF";
}
</script>

<template>
  <section
    v-if="bigProjects.display && bigProjects.projects.length > 0"
    id="projects"
    class="zine-section"
    aria-labelledby="projects-title"
  >
    <div class="zine-container">
      <div class="section-header">
        <div>
          <span class="section-kicker section-kicker--yellow">ARCADE CARTRIDGES // REPOSITORIES</span>
          <h2 id="projects-title" class="section-title">{{ bigProjects.title.toUpperCase() }}</h2>
          <p class="section-subtitle">{{ bigProjects.subtitle }}</p>
        </div>
      </div>

      <div class="projects-grid">
        <article
          v-for="(proj, idx) in bigProjects.projects"
          :key="proj.projectName"
          class="project-cart brutal-box"
        >
          <div
            class="project-cart__ribbon"
            :class="{ 'is-dark': isDarkRibbon(idx) }"
            :style="{ backgroundColor: ribbonColors[idx % ribbonColors.length] }"
          >
            <span class="project-cart__serial">PRJ-0{{ idx + 1 }}</span>
            <span class="project-cart__badge">SHIPPED</span>
          </div>

          <div class="project-cart__body">
            <div class="project-cart__head">
              <div class="project-cart__thumb">
                <img
                  :src="logoSrc(proj.image)"
                  :alt="`${proj.projectName} emblem`"
                  loading="lazy"
                />
              </div>
              <h3 class="project-cart__name">{{ proj.projectName }}</h3>
            </div>

            <p class="project-cart__desc">{{ proj.projectDesc }}</p>

            <div
              v-if="proj.footerLink && proj.footerLink.length > 0"
              class="project-cart__actions"
            >
              <a
                v-for="link in proj.footerLink"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="brutal-btn btn-compact"
              >
                {{ link.name }} ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

.project-cart {
  display: flex;
  flex-direction: column;
  background: var(--surface-white);
  overflow: hidden;
}

.project-cart__ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 14px;
  border-bottom: var(--border-solid);
  color: var(--ink-black);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.78rem;
}

.project-cart__ribbon.is-dark {
  color: var(--surface-white);
}

.project-cart__badge {
  padding: 2px 7px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  font-size: 0.68rem;
}

.project-cart__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 16px;
  flex: 1;
}

.project-cart__head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.project-cart__thumb {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border: 2.5px solid var(--ink-black);
  background: var(--bg-cream);
  padding: 4px;
  box-shadow: 3px 3px 0 var(--ink-black);
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-cart__thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.project-cart__name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.18rem;
  line-height: 1.15;
}

.project-cart__desc {
  margin: 0;
  font-size: 0.89rem;
  line-height: 1.55;
  flex: 1;
}

.project-cart__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 10px;
  border-top: 2px dashed rgba(0, 0, 0, 0.2);
}

.btn-compact {
  padding: 7px 12px;
  font-size: 0.74rem;
}

@media (max-width: 980px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
