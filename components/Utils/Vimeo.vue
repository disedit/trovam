<script setup>
defineProps({
  videoId: { type: String, required: true },
  aspect: { type: String, default: '16 / 9' }
})
</script>

<template>
  <div class="video-player relative" :style="{ '--aspect': aspect }">
    <iframe
      width="560"
      height="315"
      :src="`https://player.vimeo.com/video/${videoId}?dnt=1`"
      title="Vimeo video player"
      frameborder="0"
      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
  </div>
</template>

<style scoped>
.video-player {
  iframe {
    aspect-ratio: var(--aspect, 16/9);
    width: 100%;
    height: 100%;
  }
}
</style>
