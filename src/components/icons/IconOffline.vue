<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" />
    <circle
      cx="12"
      cy="19"
      r="1.4"
      fill="currentColor"
      stroke="none"
    />
    <path d="M3 3l18 18" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 28 },
})
</script>
