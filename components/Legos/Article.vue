<script setup>
const props = defineProps({
  article: { type: Object, required: true },
  level: { type: Number, default: 2 },
  clickable: { type: Boolean, default: true },
  noSummary: { type: Boolean, default: false },
  noPicture: { type: Boolean, default: false },
})

const { tr } = useTranslated()
const { internalLink } = useLinks()
const { locale } = useI18n()
const router = useRouter()
const hTag = computed(() => `h${props.level}`)
const { shortDate } = useDate()
const { random } = useUtils()
const rotate = useState(`rotate-${props.article.uuid}`, () => random(-3,3))

function navigate(e, to) {
  e.preventDefault()
  if (props.clickable) {
    router.push(to)
  }
}

/* Articles that aren't translated are only available in Catalan */
const link = computed(() => {
  const path = `/${props.article.full_slug}`
  return getAvailableLocales(props.article.content).includes(locale.value) ? internalLink(path) : path
})

const post = {
  title: tr(props.article.content, 'title'),
  picture: props.article.content.picture,
  date: props.article.content.publish_date || props.article.created_at,
  summary: tr(props.article.content, 'summary')
}
</script>

<template>
  <a
    :href="link"
    class="article"
    :style="{
      '--rotate': `${rotate}deg`
    }"
    draggable="false"
    @click="navigate($event, link)">
    <div v-if="post.picture?.filename && !noPicture" class="article-picture">
      <NuxtImg
        :src="post.picture.filename"
        :alt="post.picture.alt"
        draggable="false"
        sizes="100vw md:800px"
      />
    </div>
    <time :datetime="post.date">
      {{ shortDate(post.date) }}
    </time>
    <Component :is="hTag" class="article-title" draggable="false">
      {{ tr(post, 'title') }}
    </Component>
    <div v-if="!noSummary" class="hidden md:block mt-auto">
      <p class="article-summary">
        {{ tr(post, 'summary') }}
      </p>
    </div>
  </a>
</template>

<style scoped>
.article {
  --card-padding: var(--spacer-4);
  background: var(--color-white);
  color: var(--color-black);
  transition: .25s ease;
  padding: var(--card-padding);
  display: flex;
  flex-direction: column;
  gap: var(--card-padding);
  --focus-weight: 4px;
}

.article-title {
  font-weight: bold;
  font-size: var(--text-lg);
  line-height: 1;
}

.article-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin-block-start: auto;
}

.article-picture {
  img {
    aspect-ratio: 1;
    object-fit: cover;
    height: 100%;
    width: 100%;
    max-height: 200px;
  }
}

@media (max-width: 767px) {
  .article-title {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
  }
}

@media (hover: hover) {
  .article {
    &:hover {
      transform: scale(1.05) translateY(-2%) rotate(var(--rotate, -2deg));
      box-shadow: var(--card-shadow);

      .article-title {
        text-decoration: underline;
        text-underline-offset: .1em;
      }
    }
  }
}
</style>