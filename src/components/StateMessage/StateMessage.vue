<template>
  <section
    class="state-message"
    :data-variant="variant"
  >
    <span class="state-message__icon">
      <slot name="icon" />
    </span>
    <h2 class="state-message__title">
      {{ title }}
    </h2>
    <p
      v-if="text"
      class="state-message__text"
    >
      {{ text }}
    </p>
    <button
      v-if="actionLabel"
      class="button state-message__action"
      :class="variant === 'danger' ? 'button--primary' : 'button--secondary'"
      type="button"
      @click="emit('action')"
    >
      {{ actionLabel }}
    </button>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
  actionLabel: { type: String, default: '' },
  variant: {
    type: String,
    default: 'neutral',
    validator: (value) => ['danger', 'neutral'].includes(value),
  },
})

const emit = defineEmits(['action'])
</script>

<style scoped src="./StateMessage.css"></style>
