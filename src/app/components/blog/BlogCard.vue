<template>
    <article class="card content-card content-card--blog is-fullheight">
        <!-- Mouse-only shortcut, like CaseStudyCard: the title link is the
             accessible path to the same post. -->
        <NuxtLink :to="path" class="content-card__media-link" tabindex="-1" aria-hidden="true">
            <MediaFrame :src="imgSrc" alt="" :eager="eager" />
        </NuxtLink>

        <div class="card-content content-card__body">
            <div class="content-card__meta-row">
                <p class="content-card__eyebrow">{{ dateLabel }}<template v-if="readingMinutes"> · {{ readingMinutes }} min read</template></p>
                <p v-if="authorName" class="content-card__author">By {{ authorName }}</p>
            </div>

            <h2 class="title is-4 content-card__title">
                <NuxtLink :to="path" class="content-card__title-link">
                    {{ title }}
                </NuxtLink>
            </h2>

            <p v-if="description" class="content-card__summary">
                {{ description }}
            </p>

            <div v-if="previewTags.length" class="content-card__tags" aria-label="Post topics">
                <NuxtLink
                    v-for="tag in previewTags"
                    :key="`${path}-${tag}`"
                    :to="{ path: '/blog', query: { tag } }"
                    class="content-card__tag content-card__tag--link"
                    :aria-label="`More posts tagged ${tag}`"
                >
                    {{ tag }}
                </NuxtLink>
                <span v-if="overflowTagCount > 0" class="content-card__tag content-card__tag--muted">
                    +{{ overflowTagCount }}
                </span>
            </div>

            <div class="content-card__footer">
                <NuxtLink :to="path" class="content-card__cta">
                    Read the Post <span aria-hidden="true">-&gt;</span>
                </NuxtLink>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
interface Props {
    title: string
    description?: string
    imgSrc?: string
    path: string
    date: string | Date
    tags?: string[]
    /** Display name, already resolved from the authors collection. */
    authorName?: string
    readingMinutes?: number
    /** Load the cover immediately: the first card, in view on page load. */
    eager?: boolean
}

const props = defineProps<Props>()

const dateLabel = computed(() => formatDate(props.date, 'short'))

const previewTags = computed(() => props.tags?.slice(0, 3) ?? [])
const overflowTagCount = computed(() => Math.max((props.tags?.length ?? 0) - previewTags.value.length, 0))
</script>
