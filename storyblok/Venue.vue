<script setup>
import PageHeader from './PageHeader'

const props = defineProps({ blok: Object })
const { tr } = useTranslated()
const { internalLink } = useLinks()
const version = useEnvironment()
const storyblokApi = useStoryblokApi()

/* Load parent */
const { story: parent } = await useAsyncStoryblok(
  '/la-fira/espais',
  {
    api: { version }
  }
)

/* Load relations */
const { data: stages } = await useAsyncData(
  'stages_' + props.blok._uid,
  async () => await storyblokApi.get(`cdn/stories`, {
    version,
    by_uuids_ordered: props.blok.stages.join(','),
  }), {
    dedupe: 'defer',
    getCachedData: (key, nuxtApp) => {
      const cachedContent = useState('stages_' + props.blok._uid)
      return cachedContent.value
      ? cachedContent.value
      : nuxtApp.payload.data[key]
    }
  }
)

/* Background */
const img = useImage()
const backgroundStyle = computed(() => {
  if (!props.blok.picture?.filename) return false
  const imgUrl = img(props.blok.picture.filename, { width: 1500 })
  return { backgroundImage: `url('${imgUrl}')` }
})
</script>

<template>
  <div v-editable="blok" class="venue">
    <div class="background">
      <div class="background-holder">
        <div class="page-background grayscale" :style="backgroundStyle" />
      </div>
    </div>
    <PageHeader
      :blok="{
        small_container: true,
        color: parent.content.body[0].color,
        shape: parent.content.body[0].shape,
        title: tr(parent.content.body[0], 'title'),
        link: internalLink(`/${parent.full_slug}`)
      }"
      title-tag="p"
      class="relative z-10 -mt-[100vh]"
    />
    <div class="container container-sm padded relative z-10">
      <article class="venue-card">
        <div v-if="blok.picture?.filename" class="venue-picture">
          <NuxtImg
            :src="blok.picture.filename"
            :alt="`Foto de ${blok.name}`"
            sizes="100vw md:800px"
          />
          <h1>{{ tr(blok, 'name') }}</h1>
        </div>
        <h1 v-else>{{ tr(blok, 'name') }}</h1>
        <div class="venue-stages my-4">
          <h2>{{ $t('venue.stages') }}</h2>
          <LegosStageList :stages="stages.data.stories" />
        </div>
        <hr />
        <div v-if="blok.address" class="venue-address my-4">
          <h2>{{ $t('venue.address') }}</h2>
          <address>{{ blok.address }}</address>
        </div>
        <div v-if="blok.map" class="venue-map" v-html="blok.map" />
      </article>
    </div>
  </div>
</template>

<style scoped>
.venue {
  position: relative;

  h2 {
    font-family: var(--font-base);
    font-weight: bold;
    margin-bottom: var(--spacer-2);
  }

  hr {
    border-bottom: 1px var(--color-black) solid;
  }

  address {
    font-style: normal;
  }

  .page-background {
    opacity: .35;
  }
}

.venue-card {
  background: var(--color-white);
  color: var(--color-black);
  padding: var(--site-padding);
  margin-bottom: 5rem;

  h1 {
    font-size: var(--text-xl);
    font-weight: bold;
    line-height: 1;
  }

  .venue-picture h1 {
    position: absolute;
    top: calc(var(--spacer-4) * -1);
    left: calc(var(--spacer-4) * -1);
    background: var(--color-white);
    padding: var(--spacer-4);
  }
}

.venue-picture {
  position: relative;
  border-bottom: 1px var(--color-black) solid;

  img {
    width: 100%;
    height: 380px;
    object-fit: cover;
  }
}

.venue-map {
  border-top: 1px var(--color-black) solid;
  border-bottom: 1px var(--color-black) solid;

  & :deep(iframe) {
    width: 100%;
  }
}
</style>