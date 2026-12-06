<template>
  <div class="toolbar">
    <form
      class="toolbar__search"
      role="search"
      @submit.prevent
    >
      <label
        class="visually-hidden"
        :for="inputId"
      >ابحث باسم الزبون</label>
      <span class="toolbar__search-icon">
        <IconSearch />
      </span>
      <input
        :id="inputId"
        ref="input"
        class="toolbar__input"
        type="search"
        placeholder="ابحث باسم الزبون"
        autocomplete="off"
        :value="query"
        :disabled="disabled"
        @input="emit('update:query', $event.target.value)"
        @keydown.esc="clear"
      >
      <button
        v-if="query"
        class="toolbar__clear"
        type="button"
        aria-label="مسح البحث"
        :disabled="disabled"
        @click="clear"
      >
        <span class="toolbar__clear-dot">
          <IconClear />
        </span>
      </button>
    </form>

    <div class="toolbar__sort">
      <span
        :id="labelId"
        class="toolbar__sort-label"
      >رتّب حسب</span>
      <div
        class="toolbar__group"
        role="group"
        :aria-labelledby="labelId"
      >
        <button
          v-for="option in SORT_OPTIONS"
          :key="option.value"
          class="toolbar__sort-button"
          type="button"
          :aria-pressed="sortBy === option.value"
          :disabled="disabled"
          @click="emit('sort', option.value)"
        >
          {{ option.label }}
        </button>
      </div>
      <button
        class="toolbar__dir"
        type="button"
        :aria-label="`اتجاه الترتيب: ${dirLabel}، اضغط للعكس`"
        :disabled="disabled"
        @click="emit('toggle-dir')"
      >
        <span class="toolbar__dir-arrow">
          <IconArrowDown v-if="dir === 'desc'" />
          <IconArrowUp v-else />
        </span>
        {{ dirLabel }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, useId, useTemplateRef } from 'vue'
import IconSearch from '../icons/IconSearch.vue'
import IconClear from '../icons/IconClear.vue'
import IconArrowDown from '../icons/IconArrowDown.vue'
import IconArrowUp from '../icons/IconArrowUp.vue'

const props = defineProps({
  query: { type: String, default: '' },
  sortBy: { type: String, default: 'date' },
  dir: { type: String, default: 'desc' },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:query', 'clear', 'sort', 'toggle-dir'])

const SORT_OPTIONS = [
  { value: 'date', label: 'التاريخ' },
  { value: 'amount', label: 'المبلغ' },
]

const DIR_LABELS = {
  date: { desc: 'الأحدث أولاً', asc: 'الأقدم أولاً' },
  amount: { desc: 'الأعلى أولاً', asc: 'الأقل أولاً' },
}

const inputId = useId()
const labelId = useId()
const input = useTemplateRef('input')

const dirLabel = computed(() => DIR_LABELS[props.sortBy][props.dir])

function focusSearch() {
  input.value?.focus()
}

function clear() {
  if (!props.query) return
  emit('clear')
  focusSearch()
}

defineExpose({ focusSearch })
</script>

<style scoped src="./OrdersToolbar.css"></style>
