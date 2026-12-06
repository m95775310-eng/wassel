<template>
  <section
    class="loading-state"
    role="status"
    aria-live="polite"
  >
    <p class="loading-state__bar">
      <span class="loading-state__dot" />
      جاري تحميل الطلبات…
    </p>
    <div class="loading-state__progress">
      <span class="loading-state__progress-fill" />
    </div>
    <ul
      class="loading-state__rows"
      aria-hidden="true"
    >
      <li
        v-for="n in 8"
        :key="n"
        class="loading-state__row"
      >
        <span class="loading-state__block loading-state__block--short" />
        <span class="loading-state__block loading-state__block--long" />
        <span class="loading-state__block loading-state__block--mid" />
      </li>
    </ul>
  </section>
</template>

<style scoped src="./LoadingState.css"></style>
