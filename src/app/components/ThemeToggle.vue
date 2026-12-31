<template>
  <div class="navbar-item theme-switch-item">
    <!-- Rendered on the server at full size (no <ColorScheme> wrapper), so
         nothing shifts when it hydrates. The checked state is only known in
         the browser, because the choice lives in localStorage. -->
    <div class="theme-switch" role="radiogroup" aria-label="Color theme" @keydown="onKeydown">
      <button
        v-for="(option, index) in options"
        :key="option.value"
        ref="buttonEls"
        type="button"
        role="radio"
        class="theme-switch__option"
        :aria-checked="mounted && selected === option.value ? 'true' : 'false'"
        :aria-label="option.label"
        :title="option.label"
        :tabindex="tabIndexFor(index)"
        @click="choose(option.value)"
      >
        <SiteIcon :name="option.icon" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IconName } from './SiteIcon.vue'

type Preference = 'light' | 'dark' | 'night' | 'system'

const colorMode = useColorMode()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})

const options: { value: Preference; label: string; icon: IconName }[] = [
  { value: 'light', label: 'Light theme', icon: 'sun' },
  { value: 'dark', label: 'Dark theme', icon: 'moon' },
  { value: 'night', label: 'Purple theme', icon: 'star' },
  { value: 'system', label: 'Match system theme', icon: 'circle-half-stroke' },
]

const selected = computed(() => colorMode.preference as Preference)
const buttonEls = ref<HTMLButtonElement[]>([])

// Roving tabindex: one stop in the tab order, arrow keys move within.
function tabIndexFor(index: number) {
  const current = mounted.value ? options.findIndex((o) => o.value === selected.value) : -1
  return index === (current === -1 ? 0 : current) ? 0 : -1
}

function choose(value: Preference) {
  colorMode.preference = value
}

function onKeydown(event: KeyboardEvent) {
  const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']
  if (!keys.includes(event.key)) return
  event.preventDefault()
  const current = Math.max(0, options.findIndex((o) => o.value === selected.value))
  const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
  const next = (current + step + options.length) % options.length
  choose(options[next]!.value)
  nextTick(() => buttonEls.value[next]?.focus())
}
</script>

<style scoped>
.theme-switch-item {
  padding-inline: var(--space-2xs);
}

.theme-switch {
  display: inline-flex;
  padding: 2px;
  border: var(--border-hairline);
  border-radius: var(--radius-pill);
  background: var(--color-surface-1);
}

.theme-switch__option {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}

.theme-switch__option:hover {
  color: var(--color-text-strong);
}

.theme-switch__option[aria-checked="true"] {
  background: var(--surface-raised);
  color: var(--color-text-strong);
  box-shadow: inset 0 0 0 1px var(--color-border-control);
}

.theme-switch__option:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

@media (prefers-reduced-motion: reduce) {
  .theme-switch__option {
    transition: none;
  }
}

@media (forced-colors: active) {
  .theme-switch__option[aria-checked="true"] {
    border: 2px solid Highlight;
  }
}

@media print {
  .theme-switch {
    display: none;
  }
}

@media (max-width: 1023px) {
  .theme-switch__option {
    width: var(--touch-target);
    height: var(--touch-target);
  }
}

/* The narrowest desktop header has no room for four full-width buttons. */
@media (min-width: 1024px) and (max-width: 1215px) {
  .theme-switch__option {
    width: 1.625rem;
  }
}

/* The desktop header has no room for bigger buttons, so only the area that
   answers a tap grows. */
@media (min-width: 1024px) and (pointer: coarse) {
  .theme-switch__option {
    position: relative;
  }

  .theme-switch__option::after {
    content: "";
    position: absolute;
    inset-block: calc((2rem - var(--touch-target)) / 2);
    inset-inline: 0;
  }
}
</style>
