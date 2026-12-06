<template>
  <span
    class="status-badge"
    :data-tone="status.tone"
  >
    <svg
      v-if="status.tone === 'new'"
      class="status-badge__dot"
      width="8"
      height="8"
      viewBox="0 0 8 8"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="4"
        cy="4"
        r="4"
        fill="currentColor"
      />
    </svg>
    <IconWay v-else-if="status.tone === 'way'" />
    <IconCheck v-else-if="status.tone === 'done'" />
    {{ status.label }}
  </span>
</template>

<script setup>
import IconWay from '../icons/IconWay.vue'
import IconCheck from '../icons/IconCheck.vue'

defineProps({
  status: { type: Object, required: true },
})
</script>

<style scoped src="./StatusBadge.css"></style>
