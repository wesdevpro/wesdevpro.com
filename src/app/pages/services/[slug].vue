<template>
  <div v-if="service" class="service-page">
    <section class="section">
      <div class="wrap service-hero" :class="{ 'service-hero--image': service.image }">
        <div>
          <SiteBreadcrumbs :items="[{ label: 'Services', to: '/services' }, { label: service.title, to: service.path }]" />
          <SectionHeader :title="service.headline || service.title" :subtitle="service.summary" level="h1" />
          <p v-if="service.whoFor" class="service-hero__who">{{ service.whoFor }}</p>
          <NuxtLink :to="contactHref" class="button is-primary is-medium">Start a Project</NuxtLink>
        </div>
        <figure v-if="service.image" class="service-hero__figure">
          <img
            class="home-shot"
            :src="service.image.src"
            :alt="service.image.alt"
            :width="service.image.width"
            :height="service.image.height"
            fetchpriority="high"
          >
          <figcaption>{{ service.image.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <WorkflowBench v-if="slug === 'systems-integration'" />

    <section class="section">
      <div class="wrap service-body">
        <div class="detail-page__prose service-body__prose">
          <div class="content">
            <ContentRenderer :value="service" />
          </div>
        </div>
        <aside class="service-body__aside" aria-labelledby="service-included-title">
          <h2 id="service-included-title" class="service-body__title">What's Included</h2>
          <ul>
            <li v-for="item in service.includes" :key="item">{{ item }}</li>
          </ul>
          <template v-if="service.excludes?.length">
            <h3 class="service-body__subtitle">Priced Separately</h3>
            <ul>
              <li v-for="item in service.excludes" :key="item">{{ item }}</li>
            </ul>
          </template>
          <p><NuxtLink to="/services#process">See how a project runs</NuxtLink></p>
        </aside>
      </div>
    </section>

    <FaqSection v-if="faqItems.length" :items="faqItems" />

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
.service-hero {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
  align-items: center;
}

.service-hero__who {
  max-width: var(--measure-lede);
  margin-bottom: var(--space-md);
}

.service-hero__figure {
  margin: 0;
}

.service-hero__figure figcaption {
  margin-top: var(--figure-gap);
  font-size: var(--step--1);
  font-style: normal;
  text-align: left;
  color: var(--color-text-muted);
}

.service-body {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
}

.service-body__prose {
  min-width: 0;
}

.service-body__prose :deep(.content > div > .prose-heading:first-child) {
  margin-top: 0;
}

/* These tables hold sentences, not figures, so they use the body face. */
.service-body__prose .content :deep(table) {
  font-family: var(--font-body);
  font-size: var(--step--1);
}

.service-body__prose .content :deep(th) {
  letter-spacing: normal;
  text-transform: none;
}

.service-body__prose .content :deep(:is(th, td):first-child) {
  width: 40%;
  padding-left: 0;
}

.service-body__title {
  margin-bottom: var(--space-sm);
  font-size: var(--step-2);
}

.service-body__subtitle {
  margin: var(--space-md) 0 var(--space-2xs);
  font-size: var(--step-1);
}

.service-body__aside ul {
  margin: 0 0 var(--space-md);
  padding-left: 1.2rem;
  list-style: disc;
}

.service-body__aside li + li {
  margin-top: var(--space-2xs);
}

@media (min-width: 1024px) {
  .service-hero--image {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .service-body {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  }

  .service-body__prose {
    grid-column: 1 / span 7;
  }

  .service-body__aside {
    grid-column: 9 / span 4;
  }
}
</style>
