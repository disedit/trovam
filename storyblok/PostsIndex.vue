<script setup>
const props = defineProps({ blok: Object })

const route = useRoute()
const page = usePageNumber()
const storyblokApi = useStoryblokApi()
const perPage = Number(props.blok.per_page) || 16

const { data: posts } = await useAsyncData(
  () => `posts_${props.blok._uid}_${page.value}`,
  async () => {
    const { data, total } = await storyblokApi.get(`cdn/stories`, {
      version: 'published',
      excluding_fields: 'body',
      starts_with: props.blok.path || `noticies/`,
      is_startpage: false,
      per_page: perPage,
      sort_by: 'created_at:desc',
      page: page.value
    })
    return { stories: data.stories, total }
  }, {
    dedupe: 'defer',
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]
  }
)

if (page.value > 1 && posts.value && !posts.value.stories.length) {
  throw createError({ status: 404, statusText: 'Page Not Found', fatal: true })
}

const totalPages = computed(() => Math.ceil((posts.value?.total || 0) / perPage))
const pageLink = number => ({
  path: route.path.replace(/(.)\/+$/, '$1'),
  query: number > 1 ? { page: number } : {}
})

/* The router doesn't scroll when only the query changes */
watch(page, () => window.scrollTo({ top: 0, behavior: 'instant' }), { flush: 'post' })
</script>

<template>
  <div v-editable="blok" class="posts-index">
    <StoryblokComponent
      v-for="blok in blok.header"
      :blok="blok"
    />
    <div class="container padded mb-10">
      <LegosArticle
        v-for="post in posts?.stories"
        :key="post.uuid"
        :article="post"
      />
    </div>
    <nav v-if="totalPages > 1" class="pagination padded-x" :aria-label="$t('news.pagination')">
      <NuxtLink
        v-for="number in totalPages"
        :key="number"
        :to="pageLink(number)"
        :class="['pagination-link', { active: number === page }]"
        :aria-label="$t('news.page', { page: number })"
        :aria-current="number === page ? 'page' : null"
      >
        {{ number }}
      </NuxtLink>
    </nav>
    <div class="relative z-10">
      <StoryblokComponent
        v-for="blok in blok.footer"
        :blok="blok"
      />
    </div>
  </div>
</template>

<style scoped>
.posts-index {
  .container {
    display: grid;
    gap: var(--site-padding);
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    margin-block-end: var(--spacer-10);
  }
}

.pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacer-2);
  margin-block-end: var(--spacer-10);
}

.pagination-link {
  min-width: 2.75rem;
  padding: .5rem;
  color: var(--color-white);
  font-weight: bold;
  text-align: center;

  &:hover,
  &.active {
    background: var(--color-pink);
    color: var(--color-black);
  }
}

@media (max-width: 767px) {
  .posts-index {
    .container {
      grid-template-columns: 1fr;
    }
  }
}
</style>