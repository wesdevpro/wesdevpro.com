<template>
  <!-- Nuxt Content's heading markup, unchanged: the id comes from the
       parser and the heading text links to itself, so existing #fragments,
       the post contents list and no-JS reading all work as before. The copy
       button sits beside the heading, not in it, so it never becomes part of
       the heading's name in a screen reader's heading list. -->
  <div class="prose-heading">
    <component :is="tag" :id="id" ref="heading">
      <a v-if="id && generate" :href="`#${id}`"><slot /></a>
      <slot v-else />
    </component>
    <CopyButton
      v-if="id"
      icon="fa-link"
      icon-only
      copied-text="Link copied"
      :label="`Copy link to section: ${headingText}`"
      :text="sectionUrl"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ tag: 'h2' | 'h3'; id?: string }>()

const { headings } = useRuntimeConfig().public.mdc as {
  headings?: { anchorLinks?: boolean | Record<string, boolean> }
}
const generate = computed(() => {
  const links = headings?.anchorLinks
  return typeof links === 'boolean' ? links : Boolean(links?.[props.tag])
})

const heading = useTemplateRef<HTMLElement>('heading')
const headingText = ref('')
onMounted(() => {
  headingText.value = heading.value?.textContent?.trim() ?? ''
})

function sectionUrl() {
  return `${location.origin}${location.pathname}#${props.id}`
}
</script>

<style scoped>
/* The button follows the heading text, on its last line. The heading's
   width is capped to leave the button's room, with or without JavaScript,
   so the button's arrival never rewraps it. The page sets the vertical
   rhythm on the wrapper (styles.css): a flex row's margins don't collapse. */
.prose-heading {
  display: flex;
  align-items: last baseline;
  gap: var(--space-2xs);
}

.prose-heading > :is(h2, h3) {
  max-width: calc(100% - 1.75rem - var(--space-2xs));
}

/* Shown while the pointer or focus is on the heading, and always on touch
   screens, which have no hover. */
.prose-heading > :deep(.copy-control) {
  flex: none;
  opacity: 0;
  transition: opacity var(--dur-fast) var(--ease-standard);
}

.prose-heading:is(:hover, :focus-within) > :deep(.copy-control),
.prose-heading > :deep(.copy-control:has(.is-copied, .is-failed)) {
  opacity: 1;
}

@media (pointer: coarse) {
  .prose-heading > :deep(.copy-control) {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prose-heading > :deep(.copy-control) {
    transition: none;
  }
}
</style>
