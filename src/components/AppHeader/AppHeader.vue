<template>
  <header class="app-header">
    <div class="app-header__inner">
      <p class="app-header__brand">
        <span class="app-header__logo">
          <IconBox />
        </span>
        <span class="app-header__name">وصّل</span>
        <span class="app-header__tagline">متابعة الطلبات</span>
      </p>
      <p class="app-header__date">
        {{ today }}
      </p>
    </div>
  </header>
</template>

<script setup>
import IconBox from '../icons/IconBox.vue'

defineProps({
  today: { type: String, required: true },
})
</script>

<style scoped src="./AppHeader.css"></style>
