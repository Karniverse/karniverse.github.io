<script setup lang="ts">
import { ref } from "vue";

const paused = ref(false);

const items = [
  "ZINE LAB // VUE 3.5",
  "HARDWARE HACKER",
  "IOT & ARDUINO",
  "PC ARCHITECT",
  "GAME PLAYTESTER",
  "AI IMAGE STUDIO",
  "BUILD // BREAK // SHIP"
];
</script>

<template>
  <div class="tape-stage" role="region" aria-label="Ticker banner">
    <div class="tape-strip" :class="{ 'tape-strip--paused': paused }">
      <div class="tape-track">
        <div class="tape-group" v-for="copy in 2" :key="copy" :aria-hidden="copy === 2">
          <span v-for="(label, idx) in items" :key="`${copy}-${idx}`" class="tape-item">
            <span class="tape-star" aria-hidden="true">★</span>
            {{ label }}
          </span>
        </div>
      </div>
    </div>

    <button
      type="button"
      class="tape-toggle"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      {{ paused ? "▶ PLAY TAPE" : "❚❚ PAUSE TAPE" }}
    </button>
  </div>
</template>

<style scoped>
.tape-stage {
  position: relative;
  overflow: hidden;
  padding: 20px 0 26px;
}

.tape-strip {
  background: var(--electric-yellow);
  color: var(--ink-black);
  border-top: var(--border-solid);
  border-bottom: var(--border-solid);
  box-shadow: 0 5px 0 var(--ink-black);
  transform: rotate(-1.5deg) scale(1.03);
  padding: 10px 0;
  overflow: hidden;
}

.tape-track {
  display: flex;
  width: max-content;
  animation: zine-marquee 26s linear infinite;
}

.tape-strip--paused .tape-track,
.tape-strip:hover .tape-track {
  animation-play-state: paused;
}

.tape-group {
  display: flex;
  align-items: center;
  gap: 28px;
  padding-right: 28px;
}

.tape-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

.tape-star {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: var(--hot-magenta);
  color: var(--ink-black);
  border: 2.5px solid var(--ink-black);
  font-size: 0.8rem;
  line-height: 1;
}

.tape-toggle {
  position: absolute;
  right: 16px;
  bottom: 2px;
  z-index: 4;
  padding: 4px 10px;
  background: var(--ink-black);
  color: var(--electric-yellow);
  border: 2.5px solid var(--ink-black);
  box-shadow: 3px 3px 0 var(--hot-magenta);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.tape-toggle:hover {
  background: var(--cobalt-blue);
  color: var(--surface-white);
}

@keyframes zine-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tape-track {
    animation: none;
  }
}
</style>
