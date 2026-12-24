<template>
  <article class="card content-card content-card--case-study is-fullheight" :class="{ 'has-keyline': keyline, 'content-card--no-media': !coverImage }">
    <!-- Mouse-only shortcut: the title link below is the accessible path to
         the same page, so this one is kept out of the tab order and the
         accessibility tree instead of announcing a second, duplicate link. -->
    <NuxtLink v-if="coverImage" :to="path" class="content-card__media-link" tabindex="-1" aria-hidden="true">
      <MediaFrame :src="coverImage" alt="" />
    </NuxtLink>

    <div class="card-content content-card__body">
      <div class="content-card__meta-row">
        <p v-if="eyebrowText" class="content-card__eyebrow">{{ eyebrowText }}</p>
        <a
          v-if="repoUrl"
          :href="repoUrl"
          class="content-card__secondary-link"
          target="_blank"
          rel="noopener"
        >
          Repository
        </a>
      </div>

      <component :is="titleTag" class="title is-4 content-card__title">
        <NuxtLink :to="path" class="content-card__title-link">
          {{ name }}
        </NuxtLink>
      </component>

      <p v-if="description" class="content-card__summary">
        {{ description }}
      </p>

      <div v-if="previewTags.length" class="content-card__tags" aria-label="Topics">
        <NuxtLink
          v-for="tag in previewTags"
          :key="`${path}-${tag}`"
          :to="{ path: '/work', query: { tag } }"
          class="content-card__tag content-card__tag--link"
          :aria-label="`More work tagged ${tag}`"
        >
          {{ tag }}
        </NuxtLink>
        <span v-if="overflowTagCount > 0" class="content-card__tag content-card__tag--muted">
          +{{ overflowTagCount }}
        </span>
      </div>

      <div class="content-card__footer">
        <NuxtLink :to="path" class="content-card__cta">
          Read the {{ name }} Case Study <span aria-hidden="true">-&gt;</span>
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
interface Props {
  name: string
  description?: string
  coverImage?: string
  path: string
  date: string | Date
  dateVerified?: boolean
  client?: string
  tags?: string[]
  repoUrl?: string
  keyline?: boolean
  concept?: boolean
  /** Heading level for the card title, so callers keep document order correct. */
  titleTag?: 'h2' | 'h3'
}

const props = withDefaults(defineProps<Props>(), {
  description: undefined,
  coverImage: undefined,
  client: undefined,
  tags: undefined,
  repoUrl: undefined,
  keyline: false,
  concept: false,
  dateVerified: true,
  titleTag: 'h2',
})

const previewTags = computed(() => props.tags?.slice(0, 3) ?? [])
const overflowTagCount = computed(() => Math.max((props.tags?.length ?? 0) - previewTags.value.length, 0))

// Client / Open Source / Concept status should read unmistakably on every
// card, not just the ones missing a verified date — inferred from existing
// fields rather than a new required field, so nothing needs backfilling.
const statusLabel = computed(() => {
  if (props.concept) return 'Concept Project'
  if (props.client) return 'Client Project'
  if (props.repoUrl) return 'Open Source'
  return null
})

// The two placeholder-date entries (dateVerified: false) don't get a fake
// exact date rendered as if it were real.
const eyebrowText = computed(() => {
  const status = statusLabel.value
  const dateText = props.dateVerified ? formatDate(props.date, 'short') : null
  if (status && dateText) return `${status} · ${dateText}`
  return status || dateText
})
</script>
