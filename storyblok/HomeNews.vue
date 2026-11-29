<script setup>
const props = defineProps({ blok: Object })

/* Fetch background */
const img = useImage()
const backgroundStyle = computed(() => {
  if (!props.blok.background_picture?.filename) return false
  const imgUrl = img(props.blok.background_picture.filename, { width: 1000 })
  return { backgroundImage: `url('${imgUrl}')` }
})

/* Fetch posts */
const { tr } = useTranslated()
const { internalLink } = useLinks()
const storyblokApi = useStoryblokApi()
const { data: posts } = await useAsyncData(
  'posts_home',
  async () => await storyblokApi.get(`cdn/stories`, {
    version: 'published',
    excluding_fields: 'body',
    starts_with: `noticies/`,
    is_startpage: false,
    per_page: 8,
    sort_by: 'created_at:desc',
  }), {
    dedupe: 'defer',
    getCachedData: (key, nuxtApp) => {
      const cachedContent = useState('posts_home')
      return cachedContent.value
      ? cachedContent.value
      : nuxtApp.payload.data[key]
    }
  }
)

/* Animations */
const { $gsap, $ScrollTrigger } = useNuxtApp()
onMounted(() => {
  $gsap.set(".home-news-card", { y: 50, opacity: 0, rotate: '-2deg' })

  $ScrollTrigger.batch(".home-news-card", {
    start: "top 75%",
    onEnter: elements => $gsap.to(elements, { y: 0, opacity: 1, rotate: 0, stagger: 0.25, ease: 'power4.out' }),
    onLeaveBack: elements => $gsap.set(elements, { y: 50, opacity: 0, rotate: '-2deg', overwrite: true })
  })

  $gsap.from('.home-news-title', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '.home-news',
      start: 'top 90%'
    }
  })
})
</script>

<template>
  <section
    v-editable="blok"
    class="home-news background-filter"
    :style="backgroundStyle"
    :aria-labelledby="`title-${blok._uid}`"
  >
    <div class="container padded relative z-10">
      <NuxtLink :to="internalLink(blok.link.cached_url)" class="text-white hover:text-yellow">
        <h2 :id="`title-${blok._uid}`" class="home-news-title headline" v-html="tr(blok, 'text')" />
      </NuxtLink>
    </div>
    <div class="relative z-10">
      <ShapesCurlyArrow class="arrow z-10" />
      <SiteSlider class="home-news-slider hide-scrollbar" v-slot="{ clickable }">
        <div class="dummy-card" />
        <div
          class="home-news-card"
          v-for="post in posts.data.stories"
          :key="post.uuid"
        >
          <LegosArticle
            :clickable="clickable"
            :article="post"
            no-picture
          />
        </div>
        <NuxtLink
          :to="internalLink(blok.link.cached_url)"
          class="home-news-more"
          draggable="false"
        >
          <ShapesShape7 />
          {{ $t('news.all') }}
        </NuxtLink>
      </SiteSlider>
      <SiteNewsletter home />
    </div>
  </section>
</template>

<style scoped>
.home-news {
  position: relative;
  background-size: cover;
  background-attachment: fixed;
  background-position: center;
  --card-width: 33vw;
  min-height: 100svh;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  /* Nested to outrank SiteSlider's own .slider padding, whatever the CSS load order */
  .home-news-slider {
    position: relative;
    padding-block: 4rem;
    margin-block-start: -2rem;
  }

  .dummy-card {
    width: 9rem;
    flex-shrink: 0;
  }

  .arrow {
    position: absolute;
    top: .5rem;
    left: calc(((100vw - min(100vw, var(--container-max-width))) / 2) + var(--site-padding));
    width: 8rem;
    color: var(--color-yellow);
    pointer-events: none;
    z-index: 0;
  }
}

.home-news-title {
  font-size: var(--text-2xl);
  margin-top: 20vh;
  line-height: 1.1;
}

.home-news-card {
  display: flex;
  width: var(--card-width);
  max-width: 500px;
  flex-shrink: 0;
}

.home-news-more {
  width: var(--card-width);
  max-width: 500px;
  border: 3px var(--color-white) solid;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: var(--color-white);
  font-size: var(--text-lg);
  gap: var(--spacer-5);

  &:hover {
    text-decoration: underline;
  }

  svg {
    height: 4em;
    color: var(--color-yellow);
  }
}

.background-filter::before {
  background-attachment: fixed;
}

.background-filter::after {
  display: block;
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1));
  z-index: 0;
}

@media (max-width: 1023px) {
  .home-news {
    --card-width: 50vw;
  }
}

@media (max-width: 767px) {
  .home-news {
    --card-width: 65vw;
    background-attachment: scroll;

    .dummy-card {
      width: 0;
    }

    .arrow {
      height: 5rem;
      z-index: 0;
      top: 4rem;
    }
  }

  .home-news-title {
    margin-top: 10vh;
    text-align: left;
  }

  .background-filter::before {
    background-attachment: scroll;
  }
}
</style>