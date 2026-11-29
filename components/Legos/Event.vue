<script setup>
const props = defineProps({
  event: Object,
  stages: Object
})

const { tr } = useTranslated()
const { time } = useDate()
const { internalLink } = useLinks()
const stage = props.stages[props.event.stage]

const hasDescription = props.event.description.content[0]?.content
</script>

<template>
  <article class="event focus-black">
    <time :datetime="event.date" class="event-time">
      {{ time(event.date) }}
      <span v-if="event.time_end" class="text-base opacity-50">
        {{ event.time_end }}
      </span>
    </time>
    <div class="event-info">
      <h3 class="event-title compensate">
        <NuxtLink v-if="event.link" :to="internalLink(`/${event.link}`)">
          {{ tr(event, 'title') }}
        </NuxtLink>
        <span v-else>
          {{ tr(event, 'title') }}
        </span>
        <span v-if="event.concert_with">
          <span v-for="coartist in event.concert_with" :key="coartist.id">
            +
            <NuxtLink :to="internalLink(coartist.full_slug)">
              {{ coartist.content.name }}
            </NuxtLink>
          </span>
        </span>
      </h3>
      <div class="event-meta">
        <LegosStage
          v-if="event.stage"
          :stage="stage.content"
          class="event-location compensate"
        />
        <span v-else-if="event.stage_other" class="event-location compensate">
          <span>{{ event.stage_other }}</span>
          <span v-if="event.stage_other_subline" class="stage-venue">
            {{ event.stage_other_subline }}
          </span>
        </span>
        <UtilsButton
          v-if="event.cta_url"
          :to="event.cta_url"
          icon="f7:tickets"
          target="_blank"
          rel="noopener"
          class="event-button"
        >
          {{ tr(event, 'cta_label') || $t('artists.tickets') }}
        </UtilsButton>
      </div>
      <UtilsRichText
        v-if="hasDescription"
        :content="tr(event, 'description')"
        class="event-description"
      />
    </div>
  </article>
</template>

<style scoped>
.event {
  --card-padding: var(--spacer-4);
  display: grid;
  grid-template-columns: 110px 1fr;
}

.event-info {
  display: grid;
  color: var(--color-black);
  background: var(--color-white);
  padding: var(--card-padding);
  grid-template-columns: 1fr auto;
  gap: var(--spacer-4);
}

.event-time {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  background: var(--color);
  color: var(--color-black);
  padding: var(--card-padding);
  font-size: var(--text-md);
  font-weight: bold;
}

.event-title {
  font-size: var(--text-md);
  font-weight: bold;

  a {
    color: var(--color-black);

    &:hover {
      text-decoration: underline;
      color: var(--color);
    }
  }
}

.event-description {
  font-size: var(--text-base);
  border-top: 2px var(--color-black) solid;
  padding-top: .75rem;
  grid-column: span 2;
  margin-top: -.5rem;
}

.event-meta {
  display: flex;
  gap: var(--spacer-4);
  align-items: center;
  align-self: center;
}

.event-location {
  color: var(--color-black);
  text-align: right;
  font-family: var(--font-heavy);
  text-transform: uppercase;
  padding-top: .25em;
  margin-top: -.5em;

  & :deep(.stage-venue) {
    text-transform: initial;
    font-family: var(--font-base);
    display: block;
    font-weight: bold;
    font-size: .85em;
  }
}

a.event-location {
  &:hover,
  &:focus {
    background: var(--color);
  }
}

@media (max-width: 767px) {
  .event {
    --card-padding: var(--spacer-3);
    grid-template-columns: 4.25rem 1fr;
  }

  .event-title {
    top: -0.1em;
  }

  .event-time {
    font-size: var(--text-base);
  }

  .event-info {
    grid-template-columns: 1fr;
  }

  .event-description {
    grid-column: 1;
    margin-top: 0;
    border-top-width: 1px;
    font-size: var(--text-sm);
  }

  .event-meta {
    flex-direction: column;
  }

  .event-location {
    align-self: flex-start;
    font-family: var(--font-base);
    border-top: 1px var(--color-black) solid;
    width: 100%;
    text-align: left;
    margin-top: -.5em;
    padding-top: .75em;

    &:hover {
      background-color: transparent;
    }
  }

  .event-button {
    width: 100%;
    justify-content: space-between;
  }
}
</style>