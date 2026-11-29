<script setup>
import { Vue3Marquee } from 'vue3-marquee'

const props = defineProps({ blok: Object })
const { tr } = useTranslated()

const { internalLink } = useLinks()
const wrapperComponent = computed(() => {
  return props.blok?.link?.cached_url ? props.blok?.link.linktype === 'url' ? 'a' : resolveComponent('NuxtLink') : 'section'
})

const img = useImage()
const backgroundStyle = computed(() => {
  if (!props.blok.background_picture?.filename) return false
  const imgUrl = img(props.blok.background_picture.filename, { width: 1000 })
  return { backgroundImage: `url('${imgUrl}')` }
})

const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 800)

const marqueeContent = computed(() => {
  return props.blok.marquee ? tr(props.blok, 'marquee').split('_/_') : false
})
</script>

<template>
  <Component
    :is="wrapperComponent"
    :to="props.blok?.link?.cached_url && props.blok.link.linktype !== 'url' ? internalLink(props.blok.link.cached_url) : null"
    :href="props.blok?.link?.cached_url && props.blok.link.linktype === 'url' ? props.blok.link.cached_url : null"
    :target="props.blok?.link?.cached_url && props.blok.link.linktype === 'url' ? props.blok.link.target : null"
    v-editable="blok"
    :class="['home-hero', {
      scrolled: scrolled && blok.animate,
      'background-filter': blok.background_filter
    }]"
    :style="backgroundStyle"
  >
    <div class="container">
      <div class="home-hero-text" v-html="tr(blok, 'text')" />
    </div>
    <ShapesArrows v-if="blok.arrows" class="arrows" />
    <Vue3Marquee v-if="blok.marquee" clone class="home-hero-marquee">
      <span class="mx-10" v-for="(text, index) in marqueeContent" :key="index">{{ text }}</span>
    </Vue3Marquee>
  </Component>
</template>

<style scoped>
.home-hero {
  position: relative;
  background: var(--color-black);
  min-height: 100vh;
  min-height: 100svh;
  background-size: cover;
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: var(--text-xl);
  font-family: var(--font-headline);
  padding: var(--site-padding);
  padding-block-start: var(--navbar-safest-area);
  color: var(--color-white);

  .container {
    margin-block: auto;
    position: relative;
    z-index: 2;
  }

  .arrows {
    height: 5rem;
    color: var(--color-yellow);
    transition: .5s ease;
    animation: arrow 3s infinite;
  }

  &.scrolled {
    .arrows,
    .home-hero-text {
      opacity: 0;
      transform: translateY(-20%);
    }
  }
}

.home-hero-text {
  transition: .5s ease;
}

.home-hero-marquee {
  font-family: var(--font-heavy);
  font-size: var(--text-md);
  margin-inline: calc(var(--site-padding) * -1);
  margin-top: 1rem;
}

.background-filter::before {
  background-attachment: fixed;
}

@media (max-width: 767px) {
  .home-hero,
  .background-filter::before {
    background-attachment: scroll;
  }
}

@keyframes arrow {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(20%);
  }
  100% {
    transform: translateY(0);
  }
}
</style>