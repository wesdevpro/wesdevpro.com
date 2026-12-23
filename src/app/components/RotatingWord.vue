<template>
  <span class="rotating-word">
    <!-- Screen readers get the first word only, so the heading reads the
         same every time and nothing is announced on each change. -->
    <span class="is-sr-only">{{ words[0] }}</span>
    <span ref="stack" class="rotating-word__stack" aria-hidden="true" :style="slotWidth ? { width: `${slotWidth}px` } : undefined">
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
const stack = useTemplateRef<HTMLElement>("stack")
let timer: ReturnType<typeof setInterval> | undefined

// The slot is as wide as the word showing, and eases to the next word's
// width, so the rest of the headline closes up instead of leaving a gap.
// Widths change with the viewport and once the mono face loads.
const widths = ref<number[]>([])
const slotWidth = computed(() => widths.value[index.value])

// The heading keeps the height it has with the widest word, so a word that
// wraps the line differently can never move the content below it.
function measure() {
  const el = stack.value
  if (!el) return
  widths.value = [...el.children].map((item) => item.getBoundingClientRect().width)
  const heading = el.closest<HTMLElement>("h1, h2, h3, p")
  if (!heading) return
  // Measured with the transition off, so the trial width never animates.
  el.style.transition = "none"
  heading.style.minHeight = ""
  el.style.width = `${Math.max(...widths.value)}px`
  heading.style.minHeight = `${heading.getBoundingClientRect().height}px`
  el.style.width = `${slotWidth.value}px`
  void el.offsetWidth
  el.style.transition = ""
}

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
  if (reducedMotion) return
  measure()
  document.fonts.ready.then(measure)
  window.addEventListener("resize", measure)
  if (!paused.value) start()
})

onBeforeUnmount(() => {
  stop()
  window.removeEventListener("resize", measure)
})
</script>

<style scoped>
/* The word showing sits in the flow and sets the slot's width; the others
   wait on top of it. The clip hides a longer outgoing word while the slot
   narrows, and leaves room above and below for the rise. */
.rotating-word__stack {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  vertical-align: baseline;
  clip-path: inset(-0.5em 0 -0.5em 0);
  transition: width 400ms var(--ease-standard);
}

/* Longer than the site's usual 140-240ms so it reads as calm, not as a
   flicker; the owner asked for 700ms, then for a quicker 400ms (2026-12-10). */
.rotating-word__item {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transform: translateY(0.35em);
  transition:
    opacity 400ms var(--ease-standard),
    transform 400ms var(--ease-standard);
}

.rotating-word__item:nth-child(even) {
  color: var(--color-link);
}

/* The incoming word rises into place while the outgoing one fades upward. */
.rotating-word__item.is-current {
  position: relative;
  opacity: 1;
  transform: none;
}

.rotating-word__item.was-current {
  transform: translateY(-0.35em);
}

@media (prefers-reduced-motion: reduce) {
  .rotating-word__stack,
  .rotating-word__item {
    transition: none;
  }
}
</style>
