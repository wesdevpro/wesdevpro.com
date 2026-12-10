<template>
  <div v-if="service" class="service-page">
    <section class="section service-hero">
      <div class="wrap service-hero__grid">
        <div class="service-hero__main">
          <SiteBreadcrumbs :items="[{ label: 'Services', to: '/services' }, { label: service.title, to: service.path }]" />
          <SectionHeader
            :eyebrow="service.title"
            :title="service.headline || service.title"
            :subtitle="service.summary"
            level="h1"
          />
          <div class="service-hero__actions">
            <NuxtLink :to="contactHref" class="button is-primary is-medium">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
            <NuxtLink to="/work" class="button is-light is-medium">Explore My Work <span aria-hidden="true">-&gt;</span></NuxtLink>
          </div>
        </div>
        <aside v-if="service.whoFor" class="service-who">
          <p class="label label--accent">Who It's For</p>
          <p>{{ service.whoFor }}</p>
        </aside>
      </div>
    </section>

    <SplitSection eyebrow="Problems I Solve" title="What This Fixes" title-id="service-fixes-title" class="service-fixes">
      <div class="content service-intro__prose">
        <ContentRenderer :value="service" />
      </div>
      <ProblemSolutionList v-if="service.problems?.length" :items="service.problems" />
    </SplitSection>

    <section v-if="service.includes?.length" class="section service-deliverables" aria-labelledby="service-deliverables-title">
      <div class="wrap service-deliverables__grid">
        <div class="service-deliverables__main">
          <SectionHeader eyebrow="Deliverables" title="What You Get" title-id="service-deliverables-title" />
          <ul class="service-list">
            <li v-for="item in service.includes" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div v-if="service.excludes?.length" class="service-deliverables__aside">
          <p class="label">Scoped Separately</p>
          <ul class="service-list service-list--muted">
            <li v-for="item in service.excludes" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <SplitSection
      v-if="service.useCases?.length"
      eyebrow="Use Cases"
      title="Typical Projects"
      subtitle="These are typical examples of the work, not descriptions of specific client engagements."
      title-id="service-use-cases-title"
    >
      <div class="use-cases">
        <article v-for="useCase in service.useCases" :key="useCase.title" class="use-case">
          <h3 class="use-case__title">{{ useCase.title }}</h3>
          <p class="use-case__body">{{ useCase.body }}</p>
        </article>
      </div>
    </SplitSection>

    <WorkflowBench v-if="hasWorkflows" :service="slug" />

    <ProcessSection />

    <FaqSection v-if="faqItems.length" :items="faqItems" />

    <section v-if="relatedWork?.length" class="section" aria-labelledby="service-related-title">
      <div class="wrap">
        <SectionHeader eyebrow="Related Work" title="Projects Like This" title-id="service-related-title" />
        <div class="related-work">
          <CaseStudyCard
            v-for="project in relatedWork"
            :key="project.path"
            :name="project.name"
            :description="project.description"
            :cover-image="project.coverImage"
            :path="project.path"
            :date="project.date"
            :date-verified="project.dateVerified !== false"
            :client="project.client"
            :tags="project.tags"
            :repo-url="project.repoUrl"
            :concept="!!project.concept"
            title-tag="h3"
          />
        </div>
      </div>
    </section>

    <ContactHero
      :title="`Talk to me about ${service.title.toLowerCase()}.`"
      :href="contactHref"
    />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: service } = await useAsyncData(`service:${route.path}`, () =>
  queryCollection('services').path(route.path).first(),
  { watch: [() => route.path] }
)

if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

const slug = computed(() => route.path.split('/').pop())
const contactHref = computed(() => `/contact?service=${slug.value}`)

// The workflow bench appears on services that have illustrative workflows.
const hasWorkflows = computed(() => workflows.some((item) => item.service.slug === slug.value))

const faqItems = computed(() => service.value?.faq ?? [])

const { data: visibleWork } = await useVisibleWork()
const relatedWork = computed(() => {
  const paths = service.value?.relatedWork ?? []
  return (visibleWork.value ?? []).filter((item) => paths.includes(item.path))
})

// Each service has its own 1200x630 share card (public/images/og-<slug>.png).
const ogImage = computed(() => ogImageMeta(`/images/og-${slug.value}.png`))

useSeoMeta({
  title: () => service.value?.seoTitle || service.value?.title || 'Service',
  description: () => service.value?.summary || 'A service I offer.',
  ogTitle: () => `${service.value?.seoTitle || service.value?.title || 'Service'} · wesdevpro`,
  ogDescription: () => service.value?.summary || 'A service I offer.',
  ogImage: () => ogImage.value.ogImage,
  ogImageAlt: () => ogImage.value.ogImageAlt,
  ogImageWidth: () => ogImage.value.ogImageWidth,
  ogImageHeight: () => ogImage.value.ogImageHeight,
  twitterCard: 'summary_large_image',
})

useHead(() => {
  if (!service.value) return {}
  const url = absoluteUrl(route.path)
  return {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: service.value.title,
          image: ogImage.value.ogImage,
          serviceType: service.value.title,
          description: service.value.summary,
          url,
          provider: { '@id': absoluteUrl('/#organization') },
          areaServed: [
            { '@type': 'State', name: 'South Carolina' },
            { '@type': 'Country', name: 'United States' },
          ],
        }),
      },
      ...(faqItems.value.length
        ? [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqItems.value.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            }),
          }]
        : []),
    ],
  }
})
</script>

<style scoped>
.service-hero__grid {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
  align-items: end;
}

.service-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: var(--space-md);
}

.service-who {
  padding-top: var(--space-sm);
  border-top: var(--keyline-width) solid var(--color-ink-deep);
}

.service-who p:last-child {
  margin: 0.35rem 0 0;
}

.service-fixes {
  padding-top: 0;
}

.service-intro__prose {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-lg);
}

.service-deliverables {
  border-top: var(--border-hairline);
  border-bottom: var(--border-hairline);
  background: var(--surface-sunken);
}

.service-deliverables__grid {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
}

.service-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.service-list li {
  position: relative;
  padding: 0.6rem 0 0.6rem 1.4rem;
  border-top: var(--border-hairline);
}

.service-list li::before {
  content: var(--label-marker);
  position: absolute;
  left: 0;
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.service-list--muted li {
  color: var(--color-text-muted);
}

.service-list--muted li::before {
  color: var(--color-text-muted);
}

.use-cases {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-lg) var(--space-xl);
}

/* A hairline rule above each use case. A left-side keyline here read as a
   third signature next to the eyebrow slash and the top keyline. */
.use-case {
  border-top: var(--border-hairline);
  padding-top: var(--space-sm);
}

.use-case__title {
  margin-bottom: 0.4rem;
  font-size: var(--step-1);
}

.use-case__body {
  margin: 0;
  color: var(--color-text-muted);
}

.related-work {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: var(--space-lg);
}

@media (min-width: 1024px) {
  .service-hero__grid,
  .service-deliverables__grid {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  }

  .service-hero__main {
    grid-column: 1 / span 8;
  }

  .service-who {
    grid-column: 9 / span 4;
  }

  .service-deliverables__main {
    grid-column: 1 / span 7;
  }

  .service-deliverables__aside {
    grid-column: 9 / span 4;
    padding-top: calc(var(--step-4) * 2.6);
  }
}

@media (max-width: 768px) {
  .use-cases {
    grid-template-columns: 1fr;
  }
}
</style>
