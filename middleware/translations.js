/**
 * Redirects articles to Catalan if they aren't translated. It's temporary (302),
 * as they can be translated later. This is a middleware because the language
 * switcher renders before the page, and it needs the available languages.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  // Already done in the server, the state is in the payload
  if (import.meta.client && useNuxtApp().isHydrating) return

  const seo = useSeoState()
  const [, prefix, path] = to.path.match(/^(?:\/(es|en))?\/(noticies\/.+?)\/?$/) || []

  if (!path) {
    seo.value = { ...seo.value, locales: LOCALES }
    return
  }

  const version = useEnvironment()
  const storyblokApi = useStoryblokApi()
  // The page handles the errors when it loads the story
  const response = await storyblokApi.get(`cdn/stories/${path}`, { version }).catch(() => null)
  const locales = getAvailableLocales(response?.data?.story?.content)
  seo.value = { ...seo.value, locales }

  // Editors can still open every language in Storyblok
  const isEditor = '_storyblok' in to.query
  if (prefix && !locales.includes(prefix) && !isEditor) {
    return navigateTo({ path: `/${path}`, query: to.query, hash: to.hash }, { redirectCode: 302 })
  }
})
