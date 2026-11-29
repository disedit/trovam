<script setup>
definePageMeta({ middleware: 'translations' })

/* Load site settings */
const settings = await useSettings()
const global = settings?.value?.data?.story?.content

/* Load page */
const { locale } = useI18n()
const { tr } = useTranslated() 
const { slug } = useRoute().params
const version = useEnvironment()
const story = await useStory(
  slug && slug.length > 0 ? slug.join('/') : 'home',
  {
    version,
    resolve_relations: 'Artist.stage,Stage.venue,Artist.extra_concerts'
  }
)
const page = story?.value?.content

/* SEO Metatags */
const { t } = useI18n()
const isHome = story.value.full_slug === 'home'
const siteName = global?.site_name || 'Fira Trovam'
const brand = siteName.split(' - ')[0]
const year = story.value.full_slug.match(/^20\d\d(?=\/)/)?.[0]

// Unlike tr(), doesn't fall back to Catalan
const translated = (object, key) => object?.[locale.value === 'ca' ? key : `${key}_${locale.value}`]

// "Programació | Fira Trovam 2025", without repeating the year
const pageNumber = usePageNumber()
const isPaginated = page.component === 'PostsIndex'
const name = translated(page, 'seo_title') || tr(page, 'title') || tr(page, 'name') || story.value.name
const suffix = year && !name.includes(year) ? `${brand} ${year}` : brand
const title = computed(() => {
  if (isHome) return translated(page, 'seo_title') || siteName
  const number = isPaginated && pageNumber.value > 1 ? ` (${t('news.page', { page: pageNumber.value })})` : ''
  return `${name}${number} | ${suffix}`
})

function getTemplateDescription () {
  if (isHome) return t('seo.home')
  if (page.component === 'Artist' && year) return t('seo.artist', { name, year })
  if (page.component === 'Venue') return [t('seo.venue', { name }), page.address].filter(Boolean).join(' ')
  return year ? t('seo.edition', { name, year }) : t('seo.page', { name })
}

// The description in the settings is about the current edition, so it's only
// used in the home page
const postText = page.component === 'Post'
  ? page.body?.map(blok => richTextToText(translated(blok, 'content'))).join(' ')
  : ''
const description = [
  translated(page, 'seo_description'),
  translated(page, 'summary'),
  page.component === 'Artist' && richTextToText(translated(page, 'description')),
  postText,
  isHome && translated(global, 'seo_description')
].map(text => excerpt(text || '')).find(Boolean) || getTemplateDescription()

const picture = page.seo_picture?.filename || page.picture?.filename || global?.seo_picture?.filename
const ogImage = shareImage(picture)
const isCropped = ogImage !== picture
const isPost = page.component === 'Post'
const keywords = tr(page, 'seo_keywords') || tr(global, 'seo_keywords') || ''

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage,
  ogImageWidth: isCropped ? 1200 : undefined,
  ogImageHeight: isCropped ? 630 : undefined,
  twitterCard: 'summary_large_image',
  keywords,
  ogSiteName: siteName,
  twitterSite: global?.twitter_account || undefined,
  ogType: isPost ? 'article' : 'website',
  articlePublishedTime: isPost ? madridDateTime(page.publish_date) || story.value.created_at : undefined,
  robots: isEmptyPage(page) ? 'noindex, follow' : undefined
})

const seo = useSeoState()
seo.value = { ...seo.value, paginated: isPaginated }

useStructuredData({
  story: story.value,
  settings: { ...global, site_name: siteName },
  title: name,
  description,
  image: ogImage
})
</script>

<template>
  <StoryblokComponent
    v-if="story"
    :blok="story.content"
    :meta="story"
  />
</template>
