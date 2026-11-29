import { StoryblokClient } from '@storyblok/vue'
import { defineSitemapEventHandler } from '#sitemap/server'

export default defineSitemapEventHandler(async () => {
  const { accessToken, apiOptions } = useRuntimeConfig().public.storyblok
  const storyblok = new StoryblokClient({ accessToken, ...apiOptions })

  const stories = await storyblok.getAll('cdn/stories', {
    version: 'published',
    per_page: 100,
    excluding_slugs: '_manteniment/*',
    // Only used as data in other pages, they have no page component
    filter_query: { component: { not_in: 'Settings,Stage,ProSpeaker' } }
  })

  return stories
    .filter(story => !isEmptyPage(story.content))
    .flatMap((story) => {
      const path = (story.path || `/${story.full_slug}`).replace(/\/+$/, '')

      // The module adds the hreflang alternatives between these URLs
      return getAvailableLocales(story.content).map((locale: string) => ({
        loc: (locale === DEFAULT_LOCALE ? path : `/${locale}${path}`) || '/',
        lastmod: story.published_at
      }))
    })
})
