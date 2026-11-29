<script setup>
const slider = ref(null)
const isDown = ref(false)
const startX = ref(null)
const scrollLeft = ref(null)
const velX = ref(0)
const momentumId = ref(null)
const safeDisplacement = 10
const isMotionIntentional = ref(false)

function onMouseDown (e) {
  isDown.value = true
  startX.value = e.pageX - slider.value.offsetLeft
  scrollLeft.value = slider.value.scrollLeft
  cancelMomentumTracking()
}

function onMouseLeave () {
  isDown.value = false
}

function preventClick(e) {
  e.preventDefault()
  e.stopImmediatePropagation()
}

function onMouseUp (e) {
  const dx = startX.value - e.clientX
  isMotionIntentional.value = Math.abs(dx) > safeDisplacement
  isDown.value = false
  beginMomentumTracking()
}

function onMouseMove (e) {
  if (!isDown.value) return
  const x = e.pageX - slider.value.offsetLeft
  const walk = (x - startX.value)
  const prevScrollLeft = slider.value.scrollLeft
  slider.value.scrollLeft = scrollLeft.value - walk
  velX.value = slider.value.scrollLeft - prevScrollLeft
}

// Momentum
function onWheel () {
  cancelMomentumTracking()
}

function beginMomentumTracking () {
  cancelMomentumTracking()
  momentumId.value = requestAnimationFrame(momentumLoop)
}

function cancelMomentumTracking () {
  cancelAnimationFrame(momentumId.value)
}

function momentumLoop () {
  slider.value.scrollLeft += velX.value
  velX.value *= 0.95
  if (Math.abs(velX.value) > 0.5) {
    momentumId.value = requestAnimationFrame(momentumLoop)
  }
}
</script>

<template>
  <div
    :class="['slider', 'touch', { active: isDown }]"
    ref="slider"
    class="slider"
    @mousedown="onMouseDown"
    @mouseleave="onMouseLeave"
    @mouseup="onMouseUp"
    @mousemove.prevent="onMouseMove"
    @wheel="onWheel">
      <slot :clickable="!isMotionIntentional" />
  </div>
</template>

<style scoped>
.slider {
  display: flex;
  flex-wrap: nowrap;
  gap: var(--site-padding);
  overflow-x: auto;
  cursor: grabbing;
  scrollbar-color: var(--color) var(--color-yellow);
  padding-inline-start: calc(((100vw - var(--container-max-width)) / 2) + var(--site-padding));
  padding-inline-end: var(--site-padding);
  padding-block: var(--site-padding);
  user-select: none;

  &::-webkit-scrollbar {
    width: 13px;
  }

  /* Track */
  &::-webkit-scrollbar-track {
    background: var(--color-black);
  }

  /* Handle */
  &::-webkit-scrollbar-thumb {
    background: var(--color-yellow);
    border-radius: 2rem;
    border: 3px var(--color-black) solid;
  }

  /* Handle on hover */
  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-yellow);
  }
}
</style>