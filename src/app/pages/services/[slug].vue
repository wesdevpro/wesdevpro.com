<template>
  <div v-if="service">
    <PageBand :title="service.headline || service.title" :subtitle="service.summary" :scene="serviceScene(service.path)">
      <template #breadcrumbs>
        <SiteBreadcrumbs :items="[{ label: 'Services', to: '/services' }, { label: service.title, to: service.path }]" />
      </template>
      <p v-if="service.whoFor" class="service-hero__who">{{ service.whoFor }}</p>
      <NuxtLink :to="contactHref" class="button is-medium is-primary service-hero__action">Discuss Your Project</NuxtLink>
    </PageBand>

    <WorkflowBench v-if="slug === 'systems-integration'" />

    <!-- What the written scope would say, in the order people ask. -->
    <section class="section" aria-labelledby="service-included-title">
      <div class="wrap scope">
        <div>
          <h2 id="service-included-title" class="title is-section">What's Included</h2>
          <ul class="scope__included">
            <li v-for="item in service.includes" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="scope__rest">
          <template v-if="service.excludes?.length">
            <h3>Not Included</h3>
            <ul>
              <li v-for="item in service.excludes" :key="item">{{ item }}</li>
            </ul>
          </template>
          <template v-if="service.priceFactors">
            <h3>What Raises the Price</h3>
            <p>{{ service.priceFactors }}</p>
          </template>
          <p>Nothing starts until you agree to a written scope that says what will be built, what is left out, how long it should take, and what it costs.</p>
          <p><NuxtLink to="/services#process">See how a project runs</NuxtLink></p>
        </div>
      </div>
    </section>

    <section class="section is-ruled" :aria-label="`About ${service.title.toLowerCase()}`">
      <div class="wrap detail-page__prose">
        <div class="content prose-split">
          <ContentRenderer :value="service" />
        </div>
      </div>
    </section>

    <div v-for="item in relatedWork" :key="item.path" class="section bleed on-road service-proof">
      <div class="wrap">
        <WorkItem :title="item.name" :to="item.path" level="h2" :image="item.image">
          <p>{{ item.description }}</p>
        </WorkItem>
      </div>
    </div>

    <FaqSection v-if="faqItems.length" :items="faqItems" />

    <ContactHero
      :title="`Ask about ${service.title.toLowerCase()}.`"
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

const { data: work } = await useVisibleWork()
const relatedWork = computed(() => (work.value ?? [])
  .filter((item) => service.value?.relatedWork?.includes(item.path) && item.coverImage)
  .map(({ path, name, description, coverImage, coverAlt, coverWidth = 1600, coverHeight = 900 }) => ({
    path, name, description,
    image: { src: coverImage!, alt: coverAlt ?? '', width: coverWidth, height: coverHeight },
  })))

const slug = computed(() => route.path.split('/').pop())
const contactHref = computed(() => `/contact?service=${slug.value}`)

const faqItems = computed(() => service.value?.faq ?? [])

// Each service has its own 1200x630 share card (public/images/og-<slug>.png).
const ogImage = computed(() => ogImageMeta(`/images/og-${slug.value}.png`))

useSeoMeta({
  title: () => service.value?.seoTitle || service.value?.title || 'Service',
  description: () => service.value?.summary || 'A service from wesdevpro.',
  ogTitle: () => `${service.value?.seoTitle || service.value?.title || 'Service'} · wesdevpro`,
  ogDescription: () => service.value?.summary || 'A service from wesdevpro.',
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
.service-hero__who {
  max-width: var(--measure-lede);
  margin: var(--space-sm) 0 0;
}

.service-hero__action {
  margin-top: var(--space-md);
}

.scope {
  display: grid;
  gap: var(--space-xl);
}

.scope__included {
  display: grid;
  gap: var(--space-sm);
  margin: var(--space-lg) 0 0;
  font-size: var(--step-1);
}

.scope__included li {
  position: relative;
  padding-left: 2.4rem;
  line-height: 1.5;
}

/* The tick from the drawings. */
.scope__included li::before {
  content: '';
  position: absolute;
  top: 0.3em;
  left: 0.35rem;
  width: 0.5rem;
  height: 0.95rem;
  border: solid var(--town-line);
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
}

.scope__rest {
  align-self: start;
  padding: var(--space-lg);
  border-radius: var(--radius-lg);
  background: var(--surface-raised);
}

.scope__rest h3 {
  margin: 0 0 var(--space-2xs);
  font-size: var(--step-1);
}

.scope__rest :is(ul, p) + h3 {
  margin-top: var(--space-md);
}

.scope__rest ul {
  margin: 0;
  padding-left: 1.2rem;
  list-style: disc;
}

.scope__rest p + p {
  margin-top: var(--space-sm);
}

.service-proof {
  padding-bottom: 0;
  background: var(--surface-raised);
}

@media (min-width: 56.25em) {
  .scope {
    grid-template-columns: 7fr 5fr;
  }
}
</style>
