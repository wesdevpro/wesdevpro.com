<template>
  <span class="rotating-word">
    <!-- Screen readers get the first word only, so the heading reads the
         same every time and nothing is announced on each change. -->
    <span class="is-sr-only">{{ words[0] }}</span>
    <span class="rotating-word__stack" aria-hidden="true">
      <span
        v-for="(word, i) in words"
        :key="word"
        class="rotating-word__item"
        :class="{ 'is-current': i === index, 'was-current': i === previous }"
      >{{ word }}</span>
    </span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ words: string[] }>()
const paused = defineModel<boolean>("paused", { default: false })

const INTERVAL_MS = 3200

const index = ref(0)
const previous = ref(-1)
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  clearInterval(timer)
  timer = undefined
}

function start() {
  stop()
  timer = setInterval(() => {
    previous.value = index.value
    index.value = (index.value + 1) % props.words.length
  }, INTERVAL_MS)
}

let reducedMotion = false

watch(paused, (isPaused) => {
  if (isPaused || reducedMotion) stop()
  else start()
})

onMounted(() => {
  reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!reducedMotion && !paused.value) start()
})

onBeforeUnmount(stop)
</script>

<style scoped>
/* Every word sits in the same grid cell, so the slot is always as wide as
   the longest word and the headline never reflows when the word changes. */
.rotating-word__stack {
  display: inline-grid;
}

/* A slow crossfade, longer than the site's usual 140-240ms, by the owner's
   request (2026-12-10): the change should read as calm, not as a flicker. */
.rotating-word__item {
  grid-area: 1 / 1;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(0.35em);
  transition:
    opacity 700ms var(--ease-standard),
    transform 700ms var(--ease-standard);
}

.rotating-word__item:nth-child(even) {
  color: var(--color-link);
}

/* The incoming word rises into place while the outgoing one fades upward. */
.rotating-word__item.is-current {
  opacity: 1;
  transform: none;
}

.rotating-word__item.was-current {
  transform: translateY(-0.35em);
}

@media (prefers-reduced-motion: reduce) {
  .rotating-word__item {
    transition: none;
  }
}
</style>
