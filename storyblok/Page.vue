<script setup>
const props = defineProps({ blok: Object, meta: Object })

const settings = useState('settings')
const siteName = computed(() => settings.value?.data?.story?.content?.site_name)

const img = useImage()
const backgroundStyle = computed(() => {
  if (!props.blok.background?.filename) return false
  const imgUrl = img(props.blok.background.filename, { width: 1500 })
  return { backgroundImage: `url('${imgUrl}')` }
})
</script>

<template>
  <div
    v-editable="blok"
    class="page"
  >
    <h1 v-if="meta?.full_slug === 'home'" class="visually-hidden">{{ siteName }}</h1>
    <div v-if="backgroundStyle" class="background">
      <div class="background-holder">
        <div :class="['page-background' , { 'with-overlay': blok.background_overlay }]" :style="backgroundStyle" />
      </div>
    </div>
    <div :class="['relative z-10', { '-mt-[100vh]': !!backgroundStyle, 'container padded': blok.container }]">
      <StoryblokComponent
        v-for="blok in blok.body"
        :key="blok._uid"
        :blok="blok" />
    </div>
    <div class="background-overlay" v-if="blok.background_overlay" />
  </div>
</template>

<style scoped>
.page {
  position: relative;
  background-size: cover;
  background-attachment: fixed;
}

.container {
  padding-block-end: 150px;
}

.background-overlay {
  background: rgba(0, 0, 0, .5);
  position: absolute;
  inset: 0;
  z-index: 1;
}
</style>