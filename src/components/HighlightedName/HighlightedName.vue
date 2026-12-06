<template>
  <span class="highlighted-name">{{ parts.before }}<mark
    v-if="parts.match"
    class="highlighted-name__match"
  >{{ parts.match }}</mark>{{ parts.after }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  match: { type: Object, default: null },
})

// يقسم الاسم الأصلي بمواضع التطابق، فيبقى النص كما كُتب بهمزاته وتشكيله
const parts = computed(() => {
  if (!props.match) return { before: props.name, match: '', after: '' }
  const { start, end } = props.match
  return {
    before: props.name.slice(0, start),
    match: props.name.slice(start, end),
    after: props.name.slice(end),
  }
})
</script>

<style scoped src="./HighlightedName.css"></style>
