<template>
  <!-- Rendered only once the Clipboard API is known to work, so the
       prerendered page and browsers without it show no dead control. The
       parent positions it out of the flow, so its arrival moves nothing. -->
  <!-- Not Bulma's `is-overlay` helper, which stretches an element over its
       whole parent. -->
  <span v-if="supported" class="copy-control" :class="{ 'copy-control--overlay': overlay }">
    <button
      type="button"
      class="copy-button"
      :class="`is-${status}`"
      :aria-label="label"
      @click="copy(typeof text === 'function' ? text() : text)"
    >
      <span class="icon is-small" aria-hidden="true"><i class="fas" :class="statusIcon" /></span>
      <span v-if="!iconOnly" aria-hidden="true">{{ visibleText }}</span>
    </button>
    <span class="is-sr-only" role="status">{{ announcement }}</span>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** What to copy, or a function that reads it at click time. */
    text: string | (() => string)
    /** The button's accessible name. */
    label: string
    icon?: string
    /** Shows only the icon, which turns to a check or a warning; the
        result is still announced. The button never changes size. */
    iconOnly?: boolean
    copiedText?: string
    /** Sits over the top-right corner of a positioned parent. */
    overlay?: boolean
  }>(),
  { icon: 'fa-copy', iconOnly: false, copiedText: 'Copied', overlay: false },
)

const RESET_MS = 2000

// False on the server and in browsers without the Clipboard API (or outside
// a secure context), so those render no button rather than one that fails.
const supported = ref(false)
const status = ref<'idle' | 'copied' | 'failed'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  supported.value = window.isSecureContext && typeof navigator.clipboard?.writeText === 'function'
})

onBeforeUnmount(() => clearTimeout(timer))

// Each click is an attempt; only the latest may set the status or the timer,
// so a slow earlier write can't replace a newer result.
let attempt = 0

async function copy(value: string) {
  const current = ++attempt
  clearTimeout(timer)
  // Back to idle first, so a second copy inside the reset window changes the
  // live region again and is announced again.
  status.value = 'idle'
  await nextTick()
  let result: 'copied' | 'failed'
  try {
    await navigator.clipboard.writeText(value)
    result = 'copied'
  } catch {
    result = 'failed'
  }
  if (current !== attempt) return
  status.value = result
  timer = setTimeout(() => (status.value = 'idle'), RESET_MS)
}

const statusIcon = computed(() => {
  if (status.value === 'copied') return 'fa-check'
  if (status.value === 'failed') return 'fa-triangle-exclamation'
  return props.icon
})

const visibleText = computed(() => {
  if (status.value === 'copied') return props.copiedText
  if (status.value === 'failed') return 'Copy failed'
  return 'Copy'
})

const announcement = computed(() => {
  if (status.value === 'copied') return `${props.copiedText}.`
  if (status.value === 'failed') return 'Copy failed. Select the text and copy it instead.'
  return ''
})
</script>

<style scoped>
.copy-button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3xs);
  min-width: 1.5rem;
  min-height: 1.5rem;
  padding: var(--space-3xs) var(--space-2xs);
  border: var(--border-hairline);
  border-radius: var(--radius-sm);
  background: var(--color-surface-1);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  line-height: 1;
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    color var(--dur-fast) var(--ease-standard),
    border-color var(--dur-fast) var(--ease-standard);
}

.copy-button:hover {
  color: var(--color-accent);
  border-color: var(--color-border-strong);
}

.copy-button.is-copied {
  color: var(--color-accent);
}

.copy-button .icon {
  font-size: 0.85em;
}

/* Over the parent's top-right corner (the parent sets `--copy-inset` to
   move it), shown while the pointer or focus is in the parent or a result
   is showing, and always on touch screens, which have no hover. */
.copy-control--overlay {
  position: absolute;
  top: var(--copy-inset, var(--space-2xs));
  right: var(--copy-inset, var(--space-2xs));
  opacity: 0;
}

:is(:hover, :focus-within) > .copy-control--overlay,
.copy-control--overlay:has(.is-copied, .is-failed) {
  opacity: 1;
}

@media (pointer: coarse) {
  .copy-control--overlay {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .copy-button {
    transition: none;
  }
}
</style>
