<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M8 8l8 8M16 8l-8 8" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 12 },
})
</script>
