<template>
  <nav class="post-toc" aria-labelledby="post-toc-title">
    <p id="post-toc-title" class="label">On This Page</p>
    <ol class="post-toc__list">
      <li v-for="link in flat" :key="link.id" :class="`post-toc__item--depth-${link.depth}`">
        <a
          :href="`#${link.id}`"
          class="post-toc__link"
          :aria-current="link.id === activeId ? 'location' : undefined"
        >{{ link.text }}</a>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content'

const props = defineProps<{ links: TocLink[] }>()

const flat = computed(() => props.links.flatMap((link) => [link, ...(link.children ?? [])]))

// Marks the section being read. This only changes a color and an
// aria-current value; nothing moves, so it stays within the site's
// "motion confirms interaction" rule.
const activeId = ref<string | null>(null)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const headings = flat.value
    .map((link) => document.getElementById(link.id))
    .filter((el): el is HTMLElement => !!el)
  if (!headings.length || !('IntersectionObserver' in window)) return

  const visible = new Set<string>()
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      // The first heading in document order that is in the band wins; when
      // none is (deep inside a long section), keep the last one marked.
      const first = headings.find((h) => visible.has(h.id))
      if (first) activeId.value = first.id
    },
    // A band across the upper part of the viewport, below the sticky navbar.
    { rootMargin: '-80px 0px -55% 0px' },
  )
  headings.forEach((h) => observer!.observe(h))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.post-toc {
  position: sticky;
  top: calc(var(--navbar-height) + var(--space-md));
  padding-top: var(--space-3xs);
}

.post-toc__list {
  list-style: none;
  margin: var(--space-2xs) 0 0;
  padding: 0;
  border-left: var(--border-hairline);
}

.post-toc__link {
  display: block;
  padding: var(--space-3xs) 0 var(--space-3xs) var(--space-sm);
  margin-left: -1px;
  border-left: 1px solid transparent;
  color: var(--color-text-muted);
  font-size: var(--text-small);
  line-height: var(--leading-snug);
  text-decoration: none;
}

.post-toc__item--depth-3 .post-toc__link {
  padding-left: var(--space-lg);
}

.post-toc__link:hover,
.post-toc__link:focus-visible {
  color: var(--color-accent);
  text-decoration: underline;
}

.post-toc__link[aria-current="location"] {
  border-left-color: var(--color-ink);
  color: var(--color-text-strong);
  font-weight: var(--weight-semibold);
}

@media (max-width: 1023px) {
  .post-toc {
    position: static;
  }
}
</style>
