<script setup>
/* The nav and footer need the settings before they render */
await useSettings()

const head = useLocaleHead()
const seo = useSeoState()
const pageNumber = usePageNumber()

/* Canonical URLs have no trailing slash, and only keep ?page= in paginated lists */
const pageUrl = (url) => {
  const query = seo.value.paginated && pageNumber.value > 1 ? `?page=${pageNumber.value}` : ''
  return url.split('?')[0].replace(/\/+$/, '') + query
}

/* Skips the languages that the page isn't translated to */
const isAvailable = (language) => {
  return language === 'x-default' || seo.value.locales.includes(language.split(/[-_]/)[0])
}

/* Getters, as the page sets its SEO details after the layout is set up */
useHead({
  htmlAttrs: {
    lang: () => head.value.htmlAttrs.lang,
    dir: () => head.value.htmlAttrs.dir
  },
  link: () => head.value.link
    .filter(link => !link.hreflang || isAvailable(link.hreflang))
    .map(link => ({ ...link, href: pageUrl(link.href) })),
  meta: () => head.value.meta
    .filter(meta => meta.property !== 'og:locale:alternate' || isAvailable(meta.content))
    .map((meta) => {
      if (meta.property === 'og:url') return { ...meta, content: pageUrl(meta.content) }
      // Open Graph needs a territory, while hreflang targets all English speakers
      if (meta.content === 'en') return { ...meta, content: 'en_GB' }
      return meta
    })
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator :color="false" />
    <SiteNav />
    <main class="page">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.page {
  min-height: 100vh;
  min-height: 100svh;
}

.nuxt-loading-indicator {
  background: var(--color-yellow);
  top: 0;
}
</style>