<script setup lang="ts">
import { computed, ref } from "vue";
import type { ProficiencyBar, TechStackSection } from "@chameleon/content";

const props = defineProps<{
  techStack: TechStackSection;
}>();

type StackCategory = "ALL" | "HARDWARE & IOT" | "CODE & WEB" | "MEDIA & FIELD";

interface CategorizedBar extends ProficiencyBar {
  category: Exclude<StackCategory, "ALL">;
  accentColor: string;
}

const activeFilter = ref<StackCategory>("ALL");

const categories: StackCategory[] = [
  "ALL",
  "HARDWARE & IOT",
  "CODE & WEB",
  "MEDIA & FIELD"
];

function classifyStack(stackName: string): Exclude<StackCategory, "ALL"> {
  const s = stackName.toLowerCase();
  if (s.includes("html") || s.includes("css") || s.includes("javascript")) {
    return "CODE & WEB";
  }
  if (s.includes("photo") || s.includes("driving") || s.includes("machine")) {
    return "MEDIA & FIELD";
  }
  return "HARDWARE & IOT";
}

function accentForCategory(cat: Exclude<StackCategory, "ALL">): string {
  if (cat === "HARDWARE & IOT") return "#FFE600";
  if (cat === "CODE & WEB") return "#2E5BFF";
  return "#FF2A85";
}

const allItems = computed<CategorizedBar[]>(() =>
  props.techStack.experience.map((item) => {
    const category = classifyStack(item.Stack);
    return {
      ...item,
      category,
      accentColor: accentForCategory(category)
    };
  })
);

const filteredItems = computed<CategorizedBar[]>(() => {
  if (activeFilter.value === "ALL") return allItems.value;
  return allItems.value.filter((item) => item.category === activeFilter.value);
});

function countFor(cat: StackCategory): number {
  if (cat === "ALL") return allItems.value.length;
  return allItems.value.filter((item) => item.category === cat).length;
}
</script>

<template>
  <section
    v-if="techStack.viewSkillBars"
    id="stack"
    class="zine-section"
    aria-labelledby="stack-title"
  >
    <div class="zine-container">
      <div class="section-header">
        <div>
          <span class="section-kicker section-kicker--blue">ARCADE DIAGNOSTICS // PROFICIENCY</span>
          <h2 id="stack-title" class="section-title">TECH STACK &amp; HARDWARE METERS</h2>
          <p class="section-subtitle">
            Flip the category switches below to filter hardware labs, web code, and field craft.
          </p>
        </div>
      </div>

      <!-- Category Filter Switches -->
      <div class="filter-rack" role="group" aria-label="Filter proficiency meters by category">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="filter-switch"
          :class="{ 'is-active': activeFilter === cat }"
          :aria-pressed="activeFilter === cat"
          @click="activeFilter = cat"
        >
          <span class="filter-switch__led" aria-hidden="true" />
          <span>{{ cat }}</span>
          <span class="filter-switch__count">{{ countFor(cat) }}</span>
        </button>
      </div>

      <!-- Animated TransitionGroup Grid -->
      <TransitionGroup name="zine-stack" tag="div" class="stack-grid">
        <article
          v-for="item in filteredItems"
          :key="item.Stack"
          class="stack-card brutal-box"
        >
          <div class="stack-card__top">
            <span
              class="stack-card__cat"
              :class="{ 'is-blue': item.category === 'CODE & WEB' }"
              :style="{ backgroundColor: item.accentColor }"
            >
              {{ item.category }}
            </span>
            <span class="stack-card__pct">{{ item.progressPercentage }}</span>
          </div>

          <h3 class="stack-card__name">{{ item.Stack }}</h3>

          <div
            class="arcade-meter"
            role="progressbar"
            :aria-label="item.Stack"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-valuenow="item.numericValue"
          >
            <div
              class="arcade-meter__fill"
              :style="{
                width: `${Math.min(100, Math.max(0, item.numericValue))}%`,
                backgroundColor: item.accentColor
              }"
            />
            <div class="arcade-meter__ticks" aria-hidden="true">
              <span v-for="tick in 9" :key="tick" />
            </div>
          </div>
        </article>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.filter-rack {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
  padding: 14px;
  background: var(--ink-black);
  border: var(--border-solid);
  box-shadow: var(--shadow-hard);
}

.filter-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  background: var(--surface-white);
  color: var(--ink-black);
  border: 3px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--hot-magenta);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.12s ease, background-color 0.12s ease, box-shadow 0.12s ease;
}

.filter-switch:hover {
  background: var(--bg-cream);
  transform: translate(-1px, -1px);
}

.filter-switch.is-active {
  background: var(--electric-yellow);
  box-shadow: 3px 3px 0 var(--cobalt-blue);
  transform: translate(-2px, -2px);
}

.filter-switch__led {
  width: 10px;
  height: 10px;
  border: 2px solid var(--ink-black);
  background: #d4d4d4;
}

.filter-switch.is-active .filter-switch__led {
  background: var(--hot-magenta);
}

.filter-switch__count {
  padding: 1px 6px;
  background: var(--ink-black);
  color: var(--surface-white);
  font-size: 0.72rem;
}

.stack-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.stack-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: var(--surface-white);
}

.stack-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stack-card__cat {
  display: inline-block;
  padding: 3px 9px;
  border: 2.5px solid var(--ink-black);
  color: var(--ink-black);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.stack-card__cat.is-blue {
  color: var(--surface-white);
}

.stack-card__pct {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.35rem;
}

.stack-card__name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.08rem;
  line-height: 1.25;
}

.arcade-meter {
  position: relative;
  height: 26px;
  background: var(--bg-cream);
  border: 3px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--ink-black);
  overflow: hidden;
}

.arcade-meter__fill {
  height: 100%;
  border-right: 3px solid var(--ink-black);
  transition: width 0.35s ease;
}

.arcade-meter__ticks {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  pointer-events: none;
}

.arcade-meter__ticks span {
  border-right: 1.5px dashed rgba(0, 0, 0, 0.28);
}

/* Vue TransitionGroup animations */
.zine-stack-move,
.zine-stack-enter-active,
.zine-stack-leave-active {
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.zine-stack-enter-from,
.zine-stack-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}

.zine-stack-leave-active {
  position: absolute;
  width: calc(50% - 9px);
}

@media (max-width: 780px) {
  .stack-grid {
    grid-template-columns: 1fr;
  }

  .zine-stack-leave-active {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .zine-stack-move,
  .zine-stack-enter-active,
  .zine-stack-leave-active {
    transition: none;
  }
}
</style>
