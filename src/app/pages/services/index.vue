<template>
  <div class="services-page">
    <section class="section">
      <div class="container is-max-desktop">
        <SectionHeader
          eyebrow="Services"
          title="Software, Integrations, and Websites for Small Businesses"
          subtitle="Three kinds of work, each scoped and priced in writing before anything starts. You work directly with me, the engineer who builds it."
          level="h1"
        />

        <div class="columns is-variable is-6">
          <div
            v-for="(service, index) in services"
            :key="service.path"
            class="column is-one-third"
          >
            <ServiceCard
              :title="service.title"
              :who-for="service.summary || service.whoFor"
              :includes="service.includes?.slice(0, 3)"
              :starting-price="service.startingPrice"
              :href="service.path"
              :cta-label="`Explore ${service.title}`"
              title-tag="h2"
              :keyline="index === 0"
            />
          </div>
        </div>
      </div>
    </section>

    <ProjectFitGuide />

    <section class="section services-ai">
      <div class="container is-max-desktop">
        <div class="columns is-variable is-8">
          <div class="column is-5">
            <SectionHeader
              eyebrow="Where AI Fits"
              title="AI Is a Tool I Use, Not a Product I Sell"
            />
          </div>
          <div class="column is-7 services-ai__body">
            <p>I don't sell AI as a separate service, because it is rarely the whole answer. I add it inside custom software and integrations when it saves real time, such as sorting a busy inbox, reading invoices into draft records, or drafting routine replies.</p>
            <p>Every AI feature I build keeps a person in the loop. The AI produces a draft, and someone on your team approves it before anything is sent, saved, or charged. I also keep sensitive data out of AI services unless the task needs it.</p>
            <NuxtLink to="/#automation-examples">See Illustrative Examples <span aria-hidden="true">-&gt;</span></NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <ProcessSection />
    <FaqSection :items="faqItems" />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
const { data: services } = await useServices()

// Service-specific questions live on each /services/<slug> page. These are
// the ones that apply to every engagement. The pricing and maintenance
// answers stay out until Wesley decides those terms.
// TODO(wesley): add "How does pricing work?" and "Do you offer ongoing
// maintenance?" once those terms are decided.
const faqItems = [
  {
    question: 'What happens if I\'m unavailable during the project?',
    answer: 'I build in checkpoints, not one long silent stretch, so a slow week on your end doesn\'t stall things. I keep working on what I can and flag anything that\'s blocked. If you go quiet for an extended period, I pause the engagement rather than let it drift, and pick back up whenever you\'re ready.',
  },
  {
    question: 'Who owns the code and content?',
    answer: 'You do. At handover you get the source code, every account, and the content itself, and nothing stays locked to me or to a platform you\'d need my help to leave. If you want another developer to take over later, they can, without calling me first.',
  },
  {
    question: 'Is accessibility part of the build?',
    answer: 'Yes, as a baseline, not an add-on. That means semantic HTML, keyboard navigation, sufficient color contrast in both light and dark themes, and alt text on every meaningful image. I test with a keyboard and a screen reader before calling a page done, not just by eye.',
  },
  {
    question: 'Do you work with businesses outside South Carolina?',
    answer: 'Yes. I\'m based in South Carolina, but the work itself happens over video calls, email, and shared documents, so location rarely matters. Every client gets the same written scope, the same checkpoints along the way, and the same handover at the end, wherever the business happens to be.',
  },
]

useSeoMeta({
  title: 'Custom Software, Integration, and Web Services',
  description: 'I offer custom business software, systems integration and workflow automation, and website development for small businesses, from South Carolina.',
  ogTitle: 'Custom Software, Integration, and Web Services · wesdevpro',
  ogDescription: 'I offer custom business software, systems integration and workflow automation, and website development for small businesses, each scoped in writing.',
  ...ogImageMeta(),
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': absoluteUrl('/services#webpage'),
            url: absoluteUrl('/services'),
            name: 'Custom Software, Integration, and Web Services',
            isPartOf: { '@id': absoluteUrl('/#website') },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: (services.value ?? []).map((service, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: absoluteUrl(service.path),
                name: service.title,
              })),
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ],
      }),
    },
  ],
}))
</script>

<style scoped>
.services-ai {
  border-top: var(--border-hairline);
}

.services-ai__body p {
  max-width: var(--measure-prose);
}
</style>
