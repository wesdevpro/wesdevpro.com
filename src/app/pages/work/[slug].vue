<template>
  <div v-if="visiblePost">
    <article class="detail-page case section">
      <div class="wrap">
        <SiteBreadcrumbs :items="[{ label: 'Work', to: '/work' }, { label: visiblePost.name, to: visiblePost.path }]" />
        <header class="detail-page__header case__header">
          <h1 class="detail-page__title">{{ visiblePost.name }}</h1>
          <p class="detail-page__description">{{ visiblePost.description }}</p>
        </header>

        <div class="case__intro">
          <MediaFrame v-if="visiblePost.coverImage" class="case__cover" :src="visiblePost.coverImage" :alt="visiblePost.coverAlt || `${visiblePost.name} logo`" eager />
          <dl class="case__facts">
            <div v-for="item in articleMeta" :key="item.label">
              <dt class="label">{{ item.label }}</dt>
              <dd>
                <a v-if="item.href" :href="item.href" target="_blank" rel="noopener">{{ item.value }}</a>
                <template v-else>{{ item.value }}</template>
              </dd>
            </div>
          </dl>
        </div>

        <div v-if="visiblePost.screenshots?.length" class="detail-page__screenshots">
          <MediaFrame v-for="src in visiblePost.screenshots" :key="src" :src="src" :alt="`${visiblePost.name} screenshot`" />
        </div>

        <div class="case__body">
          <section class="detail-page__prose case__prose">
            <div class="content">
              <ContentRenderer :value="visiblePost" />
            </div>
          </section>

          <!-- Figures stay beside the prose on desktop, always with their date
               and source. -->
          <aside v-if="visiblePost.stat" class="case__aside" aria-label="In numbers">
            <div class="case__aside-inner">
              <p class="label">In Numbers</p>
              <ProofStat big :value="visiblePost.stat.value" :label="visiblePost.stat.label" />
              <ProofStat v-if="visiblePost.secondaryStat" :value="visiblePost.secondaryStat.value" :label="visiblePost.secondaryStat.label" />
              <p v-if="visiblePost.stat.asOf" class="case__aside-note">
                Measured {{ formatDate(visiblePost.stat.asOf, 'short') }}<template v-if="visiblePost.stat.source"> from the {{ visiblePost.stat.source }}</template>.
              </p>
            </div>
          </aside>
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
      </div>
    </article>
    <ContactHero title="Want something like this for your business?" :href="contactPath(relatedServices)" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

// Keyed by route.path (not a static 'post' string) and watching the route:
// useAsyncData's cache is global across the whole app, keyed by the string
// you give it. A static key here previously collided with blog/[slug].vue's
// own useAsyncData('post', ...) — navigating between a work case study and
// a blog post (or between two work entries, since Vue Router reuses this
// same component instance across param-only changes) could show stale
// cached data from a different page without a unique key + `watch`.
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
  if (visiblePost.value.date && visiblePost.value.dateVerified !== false) {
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

useSeoMeta({
  title: () => seoTitle(visiblePost.value?.name, visiblePost.value?.concept),
  description: () => seoDescription(visiblePost.value?.description, visiblePost.value?.concept),
  ogTitle: () => `${seoTitle(visiblePost.value?.name, visiblePost.value?.concept)} · wesdevpro`,
  ogDescription: () => seoDescription(visiblePost.value?.description, visiblePost.value?.concept),
  ogImage: () => ogImage.value.ogImage,
  ogImageAlt: () => ogImage.value.ogImageAlt,
  ogImageWidth: () => ogImage.value.ogImageWidth,
  ogImageHeight: () => ogImage.value.ogImageHeight,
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
          ...(work.date && work.dateVerified !== false && !work.client ? { datePublished: new Date(work.date).toISOString() } : {}),
          author: { '@id': absoluteUrl('/about#person') },
          publisher: { '@id': absoluteUrl('/#organization') },
          isPartOf: { '@id': absoluteUrl('/#website') },
          inLanguage: 'en-US',
          ...(work.tags?.length ? { keywords: work.tags.join(', ') } : {}),
          ...(about ? { about } : {}),
        }),
      },
    ],
  }
})
</script>

<style scoped>
.case {
  max-width: none;
}

.case__header {
  padding-bottom: 0;
  border-bottom: 0;
}

.case__intro {
  display: grid;
  gap: var(--space-lg) var(--grid-gutter);
  align-items: start;
}

.case__facts {
  display: grid;
  gap: var(--space-sm);
  margin: 0;
}

.case__facts dd {
  margin: 0;
}

.case__body {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
  margin-top: var(--space-xl);
}

.case__aside-inner {
  display: grid;
  gap: var(--space-md);
  padding-top: var(--space-sm);
  border-top: var(--keyline-width) solid var(--color-accent);
}

.case__aside-note {
  margin: 0;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

/* The case study's own text already gives these figures, so small screens,
   where the box would land right below them, leave it out. */
@media (max-width: 1023px) {
  .case__aside {
    display: none;
  }
}

.case__end {
  max-width: var(--measure-prose);
  margin-top: var(--space-xl);
}

@media (min-width: 1024px) {
  .case__intro,
  .case__body {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  }

  .case__cover {
    grid-column: 1 / span 8;
  }

  .case__facts {
    grid-column: 10 / span 3;
  }

  .case__prose {
    grid-column: 1 / span 8;
  }

  .case__aside {
    grid-column: 10 / span 3;
  }

  .case__aside-inner {
    position: sticky;
    top: calc(var(--navbar-height) + var(--space-lg));
  }
}

.detail-page__screenshots {
  display: grid;
  gap: var(--space-md);
  margin-bottom: 2rem;
}

.detail-page__testimonial {
  margin-top: 2rem;
}
</style>
