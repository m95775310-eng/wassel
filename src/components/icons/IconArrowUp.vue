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
    <path d="M12 20V4M6 10l6-6 6 6" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 18 },
})
</script>
