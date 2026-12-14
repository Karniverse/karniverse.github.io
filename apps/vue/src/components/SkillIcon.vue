<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  skillName: string;
}>();

const key = computed(() => props.skillName.toLowerCase());
</script>

<template>
  <svg
    class="skill-svg"
    viewBox="0 0 36 36"
    width="34"
    height="34"
    fill="none"
    aria-hidden="true"
  >
    <!-- Arduino / Microchip -->
    <g v-if="key.includes('arduino')" stroke="#000" stroke-width="2.6" stroke-linecap="square">
      <rect x="9" y="9" width="18" height="18" fill="#FFE600" />
      <rect x="13" y="13" width="10" height="10" fill="#2E5BFF" />
      <path d="M13 4v5M18 4v5M23 4v5M13 27v5M18 27v5M23 27v5M4 13h5M4 18h5M4 23h5M27 13h5M27 18h5M27 23h5" />
    </g>

    <!-- Python -->
    <g v-else-if="key.includes('python')" stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <path d="M18 5c-5 0-6 2.5-6 5v3h7v2H9c-3 0-4 2.5-4 6s1 6 4 6h3v-4c0-2.5 2-4 5-4h6c2.5 0 4-1.5 4-4V10c0-3-2-5-9-5Z" fill="#2E5BFF" />
      <path d="M18 31c5 0 6-2.5 6-5v-3h-7v-2h10c3 0 4-2.5 4-6s-1-6-4-6h-3v4c0 2.5-2 4-5 4h-6c-2.5 0-4 1.5-4 4v5c0 3 2 5 9 5Z" fill="#FFE600" />
      <circle cx="15" cy="9.5" r="1.4" fill="#FFF" stroke="none" />
      <circle cx="21" cy="26.5" r="1.4" fill="#000" stroke="none" />
    </g>

    <!-- HTML -->
    <g v-else-if="key.includes('html')" stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <path d="M6 5h24l-2.4 22.5L18 31l-9.6-3.5L6 5Z" fill="#FF2A85" />
      <path d="M12 12h12l-.5 4H15l.4 4h7.5l-.8 5.5-4.1 1.4-4.1-1.4-.3-2.5" stroke="#FFF" stroke-width="2.5" stroke-linecap="round" />
    </g>

    <!-- CSS -->
    <g v-else-if="key.includes('css')" stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <path d="M6 5h24l-2.4 22.5L18 31l-9.6-3.5L6 5Z" fill="#2E5BFF" />
      <path d="M11.5 12h13l-1 4.5H15m8.5 0-.8 7.5-4.7 1.6-4.7-1.6-.4-3" stroke="#FFE600" stroke-width="2.5" stroke-linecap="round" />
    </g>

    <!-- JavaScript -->
    <g v-else-if="key.includes('javascript') || key === 'js'" stroke="#000" stroke-width="2.5">
      <rect x="5" y="5" width="26" height="26" fill="#FFE600" />
      <path d="M15 16v9c0 2-1.2 3-3 3-1.3 0-2.2-.6-2.8-1.5M26 17.5c-.6-1-1.7-1.5-3-1.5-1.9 0-3 1-3 2.5 0 1.7 1.3 2.3 3.2 2.9 2 .6 3.1 1.4 3.1 3.2 0 1.9-1.5 3.2-3.7 3.2-1.8 0-3.1-.7-4-2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- React -->
    <g v-else-if="key.includes('react')" stroke="#000" stroke-width="2.4">
      <ellipse cx="18" cy="18" rx="13" ry="5.5" fill="#FFF" fill-opacity="0.6" />
      <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(60 18 18)" />
      <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(120 18 18)" />
      <circle cx="18" cy="18" r="3.4" fill="#FF2A85" />
    </g>

    <!-- Node.js -->
    <g v-else-if="key.includes('node')" stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#8EFF9A" />
      <path d="M13 22V14l10 8v-8" stroke="#000" stroke-width="2.6" stroke-linecap="round" />
    </g>

    <!-- NPM -->
    <g v-else-if="key.includes('npm')" stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <rect x="4" y="10" width="28" height="16" fill="#FF2A85" />
      <path d="M9 22v-8h5v8M17 26V14h5v8h-5M25 22v-8h4v8" stroke="#FFF" stroke-width="2.4" stroke-linecap="square" />
    </g>

    <!-- Fallback Bolt -->
    <g v-else stroke="#000" stroke-width="2.5" stroke-linejoin="round">
      <polygon points="20,4 8,20 17,20 15,32 28,16 19,16" fill="#FFE600" />
    </g>
  </svg>
</template>

<style scoped>
.skill-svg {
  flex-shrink: 0;
}
</style>
