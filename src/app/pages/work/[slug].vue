<template>
  <div v-if="visiblePost">
    <article>
      <PageBand class="case__band" :title="visiblePost.name" :subtitle="visiblePost.description">
        <template #breadcrumbs>
          <SiteBreadcrumbs :items="[{ label: 'Work', to: '/work' }, { label: visiblePost.name, to: visiblePost.path }]" />
        </template>
        <template v-if="visiblePost.coverImage" #board>
          <RoadsideBoard :src="visiblePost.coverImage" :alt="visiblePost.coverAlt || `${visiblePost.name} logo`" :width="visiblePost.coverWidth" :height="visiblePost.coverHeight" eager />
        </template>
      </PageBand>

      <div class="section"><div class="wrap">
        <dl class="case__facts">
          <div v-for="item in articleMeta" :key="item.label">
            <dt class="label">{{ item.label }}</dt>
            <dd>
              <a v-if="item.href" :href="item.href" target="_blank" rel="noopener">{{ item.value }}</a>
              <template v-else>{{ item.value }}</template>
            </dd>
          </div>
        </dl>

        <div v-if="visiblePost.screenshots?.length" class="detail-page__screenshots">
          <MediaFrame v-for="src in visiblePost.screenshots" :key="src" :src="src" :alt="`${visiblePost.name} screenshot`" />
        </div>

        <!-- Always with their date and source. -->
        <div v-if="visiblePost.stat" class="case__numbers" role="group" aria-label="In numbers">
          <ProofStat big :value="visiblePost.stat.value" :label="visiblePost.stat.label" />
          <ProofStat v-if="visiblePost.secondaryStat" big :value="visiblePost.secondaryStat.value" :label="visiblePost.secondaryStat.label" />
          <p v-if="visiblePost.stat.asOf" class="case__numbers-note">
            Measured {{ formatDate(visiblePost.stat.asOf, 'short') }}<template v-if="visiblePost.stat.source"> from the {{ visiblePost.stat.source }}</template>.
          </p>
        </div>

        <div class="detail-page__prose case__prose">
          <div class="content prose-split">
            <ContentRenderer :value="visiblePost" />
          </div>
        </div>

        <div class="case__end">
          <PullQuote
            v-if="visiblePost.testimonial"
            class="detail-page__testimonial"
            :attribution="[visiblePost.testimonial.author, visiblePost.testimonial.business].filter(Boolean).join(', ')"
          >
            {{ visiblePost.testimonial.quote }}
          </PullQuote>

          <p v-for="service in relatedServices" :key="service.path">
            <NuxtLink :to="service.path">Read about {{ service.title.toLowerCase() }}</NuxtLink>
          </p>

          <nav v-if="nextWork" class="detail-page__more" aria-label="More work">
            <NuxtLink :to="nextWork.path" class="detail-page__more-link">
              Next: {{ nextWork.name }}
            </NuxtLink>
            <NuxtLink to="/work" class="detail-page__more-link detail-page__more-link--secondary">
              All Work
            </NuxtLink>
          </nav>
        </div>
      </div></div>
    </article>
    <ContactHero :title="visiblePost.client ? 'Want something like this for your business?' : undefined" :href="contactPath(relatedServices)" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

// useAsyncData keys are shared by the whole app, and Vue Router reuses this
// component between entries. The path as key, plus the watch, keeps one page
// from showing another's data.
const { data: post } = await useAsyncData(`work-post:${route.path}`, () =>
  queryCollection('work')
    .path(route.path)
    .first(),
  { watch: [() => route.path] }
)

// An `offline: true` entry (e.g. a concept build that isn't actually live
// yet) is treated exactly like a missing one — same "not found" state, no
// separate messaging that would confirm the page exists but is hidden.
const visiblePost = computed(() => (post.value && !post.value.offline ? post.value : null))

// A real 404 (error.vue), like services/[slug].vue, instead of a "not found"
// message served with a 200 that search engines could index.
if (!visiblePost.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

// "Next work" — same sort as the Work index, offline entries excluded so
// this can never link somewhere that 404s, wrapping around to the first
// visible entry.
const { data: allWork } = await useVisibleWork()

// Services list the case studies that demonstrate them (`relatedWork`), so
// the reverse lookup here needs no extra frontmatter on work entries.
const { data: services } = await useServices()
const relatedServices = computed(() =>
  (services.value ?? []).filter((service) => visiblePost.value && service.relatedWork?.includes(visiblePost.value.path))
)

const nextWork = computed(() => {
  const list = allWork.value
  if (!list || list.length < 2 || !visiblePost.value) return null
  const currentIndex = list.findIndex((item) => item.path === visiblePost.value?.path)
  if (currentIndex === -1) return null
  return list[(currentIndex + 1) % list.length]
})

const articleMeta = computed(() => {
  if (!visiblePost.value) return []
  const items: { label: string; value: string; href?: string }[] = []
  if (visiblePost.value.concept) {
    items.push({ label: 'Status', value: 'Concept, not a delivered engagement' })
  } else if (visiblePost.value.client) {
    items.push({ label: 'Status', value: 'Client Project' })
  } else if (visiblePost.value.repoUrl) {
    items.push({ label: 'Status', value: 'Open Source' })
  }
  if (visiblePost.value.client || visiblePost.value.sector) {
    items.push({ label: 'Client', value: [visiblePost.value.client, visiblePost.value.sector].filter(Boolean).join(', ') })
  }
  // A handful of entries carry a known-placeholder date (dateVerified: false)
  // until a real one is confirmed — don't render it as if it were real.
  if (visiblePost.value.dateVerified !== false) {
    items.push({ label: visiblePost.value.client ? 'Launched' : 'Case study published', value: formatDate(visiblePost.value.date) })
  }
  if (visiblePost.value.liveUrl) items.push({ label: 'Live Site', value: visiblePost.value.liveUrl.replace(/^https?:\/\//, ''), href: visiblePost.value.liveUrl })
  if (visiblePost.value.repoUrl) items.push({ label: 'Repository', value: `${visiblePost.value.name} on GitHub`, href: visiblePost.value.repoUrl })
  // `stack` lists technologies actually used; `tags` are topics and are not
  // shown here, so a tag like "migration" never reads as a technology.
  if (visiblePost.value.stack?.length) items.push({ label: 'Stack', value: visiblePost.value.stack.join(', ') })
  return items
})

// One separator only: the title template in app.vue adds " · wesdevpro".
function seoTitle(name?: string, concept?: boolean) {
  if (!name) return 'Case Study'
  return concept ? `${name} (Concept Project)` : `${name} Case Study`
}

function seoDescription(description?: string, concept?: boolean) {
  const fallback = 'A case study of a project I built.'
  const text = description ?? fallback
  return concept ? `Concept site: ${text}` : text
}

const ogImage = computed(() => ogImageMeta(
  visiblePost.value?.coverImage || DEFAULT_OG_IMAGE,
  visiblePost.value?.coverAlt ?? (visiblePost.value?.coverImage ? `${visiblePost.value.name} cover image` : undefined),
))
// Same defaults as the Work index: a cover is 1600x900 unless the entry says otherwise.
const ogImageSize = computed(() => (visiblePost.value?.coverImage
  ? { width: visiblePost.value.coverWidth ?? 1600, height: visiblePost.value.coverHeight ?? 900 }
  : { width: ogImage.value.ogImageWidth, height: ogImage.value.ogImageHeight }))

useSeoMeta({
  title: () => seoTitle(visiblePost.value?.name, visiblePost.value?.concept),
  description: () => seoDescription(visiblePost.value?.description, visiblePost.value?.concept),
  ogTitle: () => `${seoTitle(visiblePost.value?.name, visiblePost.value?.concept)} · wesdevpro`,
  ogDescription: () => seoDescription(visiblePost.value?.description, visiblePost.value?.concept),
  ogImage: () => ogImage.value.ogImage,
  ogImageAlt: () => ogImage.value.ogImageAlt,
  ogImageWidth: () => ogImageSize.value.width,
  ogImageHeight: () => ogImageSize.value.height,
  ogType: 'article',
  twitterCard: 'summary_large_image',
})

// BreadcrumbList schema is emitted by <SiteBreadcrumbs> in the template.
// The case study itself is an Article about the work; an open source entry
// with a repository also gets a SoftwareSourceCode node it is "about".
useHead(() => {
  const work = visiblePost.value
  if (!work) return {}
  const url = absoluteUrl(route.path)
  const about = work.repoUrl
    ? {
        '@type': 'SoftwareSourceCode',
        name: work.name,
        codeRepository: work.repoUrl,
      }
    : work.liveUrl
      ? { '@type': 'WebSite', name: work.name, url: work.liveUrl }
      : undefined
  return {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: seoTitle(work.name, work.concept),
          description: work.description,
          url,
          mainEntityOfPage: url,
          image: ogImage.value.ogImage,
          // A client entry's date is the site's launch, not the article's.
          ...(work.dateVerified !== false && !work.client ? { datePublished: new Date(work.date).toISOString() } : {}),
          author: { '@id': absoluteUrl('/about#person') },
          publisher: { '@id': absoluteUrl('/#organization') },
          isPartOf: { '@id': absoluteUrl('/#website') },
          inLanguage: 'en-US',
          ...(about ? { about } : {}),
        }),
      },
    ],
  }
})
</script>

<style scoped>
/* A billboard needs more of the band than a drawing. */
@media (min-width: 48em) {
  .case__band {
    --scene: 54%;
  }

  .case__band.case__band {
    --road: 1.75rem;
    --legs: 5rem;
  }
}

.case__facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr));
  gap: var(--space-sm) var(--space-lg);
  margin: 0;
}

.case__facts dd {
  margin: 0;
}

.case__numbers {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md) var(--space-xl);
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: var(--border-hairline);
}

.case__numbers-note {
  align-self: end;
  margin: 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.case__prose {
  margin-top: var(--space-xl);
}

.case__end {
  max-width: var(--measure-prose);
  margin-top: var(--space-xl);
}

/* Under the text, not under its headings. */
@media (min-width: 64em) {
  .case__end {
    margin-left: calc((100% - var(--grid-gutter)) / 3 + var(--grid-gutter));
  }
}

.detail-page__screenshots {
  display: grid;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.detail-page__testimonial {
  margin-top: var(--space-lg);
}
</style>
