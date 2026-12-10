<template>
  <div v-if="service" class="service-page">
    <section class="section service-hero">
      <div class="container is-max-desktop">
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
    </section>

    <section class="section service-intro">
      <div class="container is-max-desktop">
        <div class="columns is-variable is-8">
          <div class="column is-7 content service-intro__prose">
            <ContentRenderer :value="service" />
          </div>
          <aside v-if="service.whoFor" class="column is-5">
            <div class="card has-keyline-primary service-who">
              <p class="eyebrow">Who It's For</p>
              <p>{{ service.whoFor }}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section v-if="service.problems?.length" class="section">
      <div class="container is-max-desktop">
        <SectionHeader eyebrow="Problems I Solve" title="What This Fixes" />
        <ProblemSolutionList :items="service.problems" />
      </div>
    </section>

    <section v-if="service.includes?.length" class="section service-deliverables">
      <div class="container is-max-desktop">
        <div class="columns is-variable is-8">
          <div class="column is-7">
            <SectionHeader eyebrow="Deliverables" title="What You Get" />
            <ul class="service-list">
              <li v-for="item in service.includes" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div v-if="service.excludes?.length" class="column is-5">
            <p class="eyebrow service-deliverables__aside-label">Scoped Separately</p>
            <ul class="service-list service-list--muted">
              <li v-for="item in service.excludes" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section v-if="service.useCases?.length" class="section">
      <div class="container is-max-desktop">
        <SectionHeader
          eyebrow="Use Cases"
          title="Typical Projects"
          subtitle="These are typical examples of the work, not descriptions of specific client engagements."
        />
        <div class="use-cases">
          <article v-for="useCase in service.useCases" :key="useCase.title" class="use-case">
            <h3 class="title is-5 use-case__title">{{ useCase.title }}</h3>
            <p class="use-case__body">{{ useCase.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <ProcessSection />

    <FaqSection v-if="faqItems.length" :items="faqItems" />

    <section v-if="relatedWork?.length" class="section">
      <div class="container is-max-desktop">
        <SectionHeader eyebrow="Related Work" title="Projects Like This" />
        <div class="columns is-multiline is-variable is-6">
          <div v-for="project in relatedWork" :key="project.path" class="column is-half-desktop is-full-tablet">
            <CaseStudyCard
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
.service-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: var(--space-md);
}

.service-intro {
  padding-top: 0;
}

.service-intro__prose {
  max-width: var(--measure-prose);
}

.service-who {
  padding: var(--space-lg);
}

.service-who p:last-child {
  margin: 0.5rem 0 0;
}

.service-deliverables {
  border-top: var(--border-hairline);
  border-bottom: var(--border-hairline);
  background: var(--surface-sunken);
}

.service-deliverables__aside-label {
  margin-top: 0.4rem;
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
}

.use-case__body {
  margin: 0;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .use-cases {
    grid-template-columns: 1fr;
  }
}
</style>
