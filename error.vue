<script setup>
defineProps({
  error: { type: Object, required: true }
})

/* The nav and footer need the settings before they render */
await useSettings()
</script>

<template>
  <div>
    <SiteNav />
    <main class="error-page">
      <h1>Error {{ error.status }}</h1>
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.error-page {
  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  place-items: center;

  h1 {
    font-weight: bold;
    font-size: var(--text-4xl);
  }
}
</style>