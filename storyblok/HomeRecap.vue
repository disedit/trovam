<script setup>
const props = defineProps({ blok: Object })
const { tr } = useTranslated()
const { internalLink } = useLinks()
</script>

<template>
  <section v-editable="blok" class="home-recap relative py-14 md:py-32" :aria-labelledby="`title-${blok._uid}`">
    <div class="container padded">
      <h2 :id="`title-${blok._uid}`" class="headline mb-4">
        <span class="compensate">{{ tr(blok, 'title') }}</span>
        <ShapesRings class="hidden md:block" />
        <ShapesArtists2 class="md:hidden" />
        <span class="compensate">{{ blok.year }}</span>
      </h2>
      <UtilsAnimateIn rotate="-2deg" :duration="1" start="top 75%">
        <div class="polaroid">
          <UtilsYoutube :video-id="blok.youtube_id" aspect="16 / 6.5" />
          <div class="flex justify-end">
            <ElementsButton rounded color="pink" size="sm" variant="negative" :to="blok.link.linktype === 'story' ? internalLink(blok.link.cached_url) : blok.link.cached_url">
              <template #icon-prepend>
                <ShapesArtists2 class="hidden md:block" />
                <ShapesShape5 class="md:hidden" />
              </template>
              {{ $t('recap.editions') }}
            </ElementsButton>
          </div>
        </div>
      </UtilsAnimateIn>
    </div>
  </section>
</template>

<style scoped>
.home-recap {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: clip;

  h2 {
    display: flex;
    font-size: var(--text-2xl);
    gap: .5em;
    align-items: center;
    justify-content: center;
  }

  svg {
    color: var(--color-blue);
    height: 1em;
  }

  .polaroid {
    max-width: 1100px;
    margin-inline: auto;
    rotate: -1deg;
  }
}

@media (max-width: 767px) {
  .home-recap {
    min-height: 75svh;
  }
}
</style>