<script setup>
const props = defineProps({
  src: { type: String, required: true }
})

/* Decorative, so it's downloaded once the rest of the page has loaded */
const source = ref(undefined)
const load = () => { source.value = props.src }

onMounted(() => {
  if (document.readyState === 'complete') load()
  else window.addEventListener('load', load, { once: true })
})

onBeforeUnmount(() => window.removeEventListener('load', load))
</script>

<template>
  <video :src="source" autoplay muted loop playsinline aria-hidden="true" />
</template>
