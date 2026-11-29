<script lang="ts" setup>
const props = defineProps({ blok: Object })
const showTicketsArrow = ref(false)
const { shortDate, time } = useDate()
const { tr } = useTranslated()
</script>

<template>
  <div v-if="blok.concert_date" class="artist-concert">
    <div class="sticky top-navbar-plus">
      <div class="artist-concert-date" v-if="blok.concert_date">
        <span>{{ shortDate(blok.concert_date) }}</span>
        <span>{{ blok.time_override || time(blok.concert_date) }}</span>
      </div>

      <LegosStage v-if="blok.stage" :stage="blok.stage.content" class="artist-concert-stage" />

      <a v-if="blok.cta_url" :href="blok.cta_url" target="_blank" class="artist-concert-tickets" @mouseenter="showTicketsArrow = true" @mouseleave="showTicketsArrow = false">
        <span class="compensate">{{ tr(blok, 'cta_label') || $t('artists.tickets') }}</span>
        
        <Transition name="fade-right" mode="out-in">
          <Icon name="material-symbols:arrow-forward" v-if="showTicketsArrow" class="arrow" key="arrow" />
          <Icon name="f7:tickets" v-else key="tickets" />
        </Transition>
      </a>

      <UtilsRichText v-if="tr(blok, 'concert_info')" :content="tr(blok, 'concert_info')" class="artist-concert-info" />
    </div>
  </div>
</template>

<style scoped>
.artist-concert {
  flex-grow: 1;

  .sticky {
    display: flex;
    flex-direction: column;
    gap: var(--card-padding);
    font-size: var(--text-md);
  }
}

.artist-concert-date {
  font-size: var(--text-xl);
  font-weight: bold;
  display: flex;
  gap: var(--card-padding);
  justify-content: space-between;
}

.artist-concert-stage {
  display: block;
  border: 3px var(--color-white) solid;
  padding: .5em .5em .4em .5em;
  border-radius: 10rem;
  color: var(--color-white);
  text-align: center;
  transition: .25s ease;

  &:hover {
    background: var(--color-white);
    color: var(--color-black);
  }
}

.artist-concert-tickets {
  display: flex;
  border: 3px var(--color-white) solid;
  padding: .5em 1.25em;
  border-radius: 10rem;
  color: var(--color-black);
  justify-content: space-between;
  align-items: center;
  gap: var(--spacer-2);
  background-color: var(--color-white);
  font-weight: bold;
  transition: .25s ease;

  &:hover {
    background: var(--color-red);
    color: var(--color-white);
    border-color: var(--color-red);
  }
}

.artist-concert-info {
  & :deep(h3) {
    border-bottom: 2px var(--color-black) solid;
    margin-bottom: .5em;
  }
}
</style>