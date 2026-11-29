<script setup>
defineProps({ blok: Object })
const { tr } = useTranslated()
const { internalLink } = useLinks()
</script>

<template>
  <NuxtLink 
    v-if="blok.link.linktype === 'story'"
    :class="['cta', `color-${blok.color}`, `text-${blok.size}`]"
    :to="internalLink(blok.link.cached_url)"
  >
    <ShapesGate v-if="blok.shape" :shape="blok.shape" />
    <span class="compensate">{{ tr(blok, 'label') }}</span>
  </NuxtLink>
  <a
    v-else
    :href="blok.link.linktype === 'url' ? blok.link.cached_url : null"
    :class="['cta', `color-${blok.color}`, `text-${blok.size}`]"
  >
    <ShapesGate v-if="blok.shape" :shape="blok.shape" />
    <span class="compensate">{{ tr(blok, 'label') }}</span>
  </a>
</template>

<style scoped>
.cta {
  display: flex;
  background-color: var(--color);
  color: inherit;
  border-radius: 10rem;
  font-weight: bold;
  padding: .25em .75em;
  gap: .25em;
  align-items: center;
  color: var(--color-black);

  &.color-black {
    color: var(--color-white);
  }

  &:hover {
    background: var(--color-black);
    color: var(--color-white);
  }

  svg {
    height: 1em;
    width: 1em;
    flex-shrink: 0;
  }
}
</style>