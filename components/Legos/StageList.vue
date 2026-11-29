<script setup>
defineProps({
  stages: { type: Array, required: true }
})

const { tr } = useTranslated()
</script>

<template>
  <div class="stages">
    <span v-for="stage in stages" :key="stage._uid">
      {{ tr(stage.content, 'name') }}
    </span>
  </div>
</template>

<style scoped>
.stages {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacer-2);

  span {
    background: var(--color, var(--color-pink));
    color: var(--color-black);
    padding: .25em 1em;
    border-radius: 3rem;
    flex-shrink: 0;
    font-weight: bold;
  }
}
</style>