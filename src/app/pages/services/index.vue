<template>
  <div class="services-page">
    <section class="section">
      <div class="wrap split">
        <div class="split__aside">
          <div class="split__aside-inner">
            <SectionHeader
              title="Software, Integrations, and Websites for Small Businesses"
              subtitle="You get the scope and price in writing before I start, and you work directly with me."
              level="h1"
            />
          </div>
        </div>
        <div class="split__body">
          <ServiceRows v-if="services" :services="services" />
        </div>
      </div>
    </section>

    <ProjectFitGuide />

    <ProcessSection />

    <SplitSection title="Where AI Fits" title-id="services-ai-title" class="services-ai">
      <div class="services-ai__body">
        <p>I use AI inside custom software and integrations when it saves real time. It can sort a busy inbox, read invoices into draft records, or draft routine replies.</p>
        <p>Someone on your team approves each draft before anything is sent, saved, or charged. I keep sensitive data out of AI services unless the task needs it.</p>
        <p><NuxtLink to="/services/systems-integration#workflow-examples">See five examples in the Automation Calculator</NuxtLink></p>
      </div>
    </SplitSection>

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
    question: 'How long does a project take?',
    answer: 'It depends on the size of the job, so I don\'t quote a number before we talk. You get an estimate in the written scope before any work starts. Larger projects are split into phases that each deliver something you can use. If something changes the estimate, I tell you when I find it.',
  },
  {
    question: 'What happens if I\'m unavailable during the project?',
    answer: 'I keep working on what I can and tell you what is waiting on you. If you go quiet for a long stretch, I pause the project and pick it back up when you\'re ready.',
  },
  {
    question: 'Who owns the code and content?',
    answer: 'You do. At handover you get the source code, the accounts, and the content, and the written scope lists exactly what is included. If you want another developer to take over later, they can do that without calling me first.',
  },
  {
    question: 'Is accessibility part of the build?',
    answer: 'Yes, on every project. I build with semantic HTML, keyboard navigation, readable color contrast, and alt text on every meaningful image. I test each page with a keyboard before I call it done.',
  },
  {
    question: 'Do you work with businesses outside South Carolina?',
    answer: 'Yes. I\'m based in South Carolina, but the work happens over video calls, email, and shared documents. The scope, checkpoints, and handover are the same wherever you are.',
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
  margin-bottom: var(--space-sm);
}
</style>
