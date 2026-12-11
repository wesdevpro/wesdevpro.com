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
      overlay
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
/* The heading keeps room at its end for the button, with or without
   JavaScript, so the button's arrival never rewraps it. */
.prose-heading {
  --copy-inset: 0;
  position: relative;
}

.prose-heading > :is(h2, h3) {
  padding-inline-end: 2.25rem;
}
</style>
