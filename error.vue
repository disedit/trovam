<script setup>
const props = defineProps({
  error: { type: Object, required: true }
})

/* The nav and footer need the settings before they render */
await useSettings()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const title = computed(() => props.error.status === 404 ? t('error.not_found') : t('error.generic'))
useHead({ htmlAttrs: { lang: locale } })
useSeoMeta({
  title: () => `${title.value} | Fira Trovam`,
  robots: 'noindex'
})

const links = computed(() => [
  { to: '/', label: t('error.home') },
  { to: '/info', label: t('error.info') },
  { to: '/noticies', label: t('news.title') }
])
</script>

<template>
  <div>
    <SiteNav />
    <main class="error-page">
      <div class="container padded">
        <p>Error {{ error.status }}</p>
        <h1>{{ title }}</h1>
        <ul class="error-links list-reset">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="localePath(link.to)">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </div>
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
  text-align: center;

  h1 {
    font-weight: bold;
    font-size: var(--text-4xl);
    line-height: 1;
  }

  .error-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacer-4);
    margin-top: var(--spacer-6);
  }
}
</style>