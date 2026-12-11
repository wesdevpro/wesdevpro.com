<template>
  <span class="rotating-word">
    <!-- Screen readers get the first word only, so the heading reads the
         same every time and nothing is announced on each change. -->
    <span class="is-sr-only">{{ words[0] }}</span>
    <!-- With `href`, each word is also a link for pointer and touch. It stays
         out of the tab order: the parent provides the keyboard path. The
         word holds still while a mouse is over it (not after a tap, which
         would never send the matching leave). -->
    <span
      ref="stack"
      class="rotating-word__stack"
      aria-hidden="true"
      :style="slotWidth ? { width: `${slotWidth}px` } : undefined"
      @pointerenter="hovering = $event.pointerType === 'mouse'"
      @pointerleave="hovering = false"
    >
      <component
        :is="href ? 'a' : 'span'"
        v-for="(word, i) in words"
        :key="word"
        class="rotating-word__item"
        :class="{ 'is-current': i === index, 'was-current': i === previous }"
        :href="href"
        :tabindex="href ? -1 : undefined"
        @click="emit('choose', i, $event)"
      >{{ word }}</component>
    </span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  words: string[]
  href?: string
  /** Holds the current word, e.g. while the parent's link to it has focus. */
  hold?: boolean
}>()
const emit = defineEmits<{ choose: [index: number, event: MouseEvent] }>()
const paused = defineModel<boolean>("paused", { default: false })
const index = defineModel<number>("index", { default: 0 })

const INTERVAL_MS = 3200

const previous = ref(-1)
const hovering = ref(false)
const stopped = computed(() => paused.value || props.hold || hovering.value)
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

watch(stopped, (isStopped) => {
  if (isStopped || reducedMotion) stop()
  else start()
})

onMounted(() => {
  reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (reducedMotion) return
  measure()
  document.fonts.ready.then(measure)
  window.addEventListener("resize", measure)
  if (!stopped.value) start()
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
  transition: width 700ms var(--ease-standard);
}

/* A slow change, longer than the site's usual 140-240ms, by the owner's
   request (2026-12-10): it should read as calm, not as a flicker. */
.rotating-word__item {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transform: translateY(0.35em);
  transition:
    opacity 700ms var(--ease-standard),
    transform 700ms var(--ease-standard);
}

.rotating-word__item:nth-child(even) {
  color: var(--color-link);
}

/* Only the word showing takes the pointer; the waiting ones sit on top of
   it, invisible, and would otherwise catch the click. */
.rotating-word__item:not(.is-current) {
  pointer-events: none;
}

a.rotating-word__item {
  color: inherit;
  text-decoration: none;
}

a.rotating-word__item:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.12em;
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
