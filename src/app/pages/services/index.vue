<template>
  <div class="services-page">
    <PageBand
      title="Software, Integrations, and Websites for Small Businesses"
      subtitle="The scope and price are in writing before work starts, and you work directly with the engineer."
      scene="services"
    >
      <div class="hero-actions">
        <NuxtLink to="/contact" class="button is-medium is-primary">Discuss Your Project</NuxtLink>
      </div>
    </PageBand>

    <section class="section" aria-label="Services">
      <div class="wrap">
        <ServiceRows v-if="services" :services="services" />
      </div>
    </section>

    <ProjectFitGuide />

    <ProcessSection />

    <SplitSection title="Your Team Checks the Work Instead of Typing It" title-id="services-ai-title">
      <div class="services-page__prose">
        <p>Some jobs are mostly reading and retyping: supplier invoices, website inquiries, the same questions answered again. AI can do the reading. The invoice arrives as a draft bill, and the inquiry arrives as a customer record with a reply drafted. Someone on your team approves each one before it reaches a customer or your books.</p>
        <p>Checking still takes time, so the <NuxtLink to="/services/systems-integration#workflow-examples">Automation Calculator</NuxtLink> counts it. If an AI subscription you already pay for would do the job, I'll tell you that instead.</p>
        <p><NuxtLink to="/services/custom-software#faq-title">How AI and sensitive data are handled</NuxtLink></p>
      </div>
    </SplitSection>

    <SplitSection title="When wesdevpro Fits, and When It Doesn't" title-id="services-fit-title" class="is-ruled">
      <div class="services-page__prose">
        <p>It's a good fit if you want to talk to the person who builds the software, see the scope and price in writing first, and own the code at the end.</p>
        <p>It isn't if you need someone on call during the workday, or several people on your project at once. One person does the work, so only a few projects run at a time.</p>
      </div>
    </SplitSection>

    <FaqSection :items="faqItems" />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
const { data: services } = await useServices()

// Service-specific questions live on each /services/<slug> page. These are
// the ones that apply to every engagement. The pricing,
// maintenance, repair and availability terms are owner decisions (2026-12-24):
// no published price, repair period or reply time.
const faqItems = [
  {
    question: 'How is a project priced?',
    answer: 'It depends on the work, so I don\'t quote a number before we talk. The price goes up with the number of systems involved, the amount of old data to move, and how much has to be custom. You get the price in the written scope before work starts. If something changes it, we agree on the change before the work goes on.',
  },
  {
    question: 'How long does a project take?',
    answer: 'It depends on the size of the job. The written scope gives you an estimate before any work starts. Larger projects are split into phases that each deliver something you can use. If something changes the estimate, I tell you when I find it.',
  },
  {
    question: 'What if my team gets busy during the project?',
    answer: 'I keep working on what I can and tell you what is waiting on you. If you go quiet for a long stretch, I pause the project and pick it back up when you\'re ready.',
  },
  {
    question: 'What if you can\'t finish the project?',
    answer: 'We agree on that in writing before work starts, because the right answer depends on the project. The agreement says what happens to the code, the accounts, and any money you\'ve already paid.',
  },
  {
    id: 'ownership',
    question: 'Who owns the code and content?',
    answer: 'You do. At handover you get the source code, the accounts, and the content, and the written scope lists exactly what is included. If you want another developer to take over later, they can do that without calling me first.',
  },
  {
    question: 'Is maintenance available after launch?',
    answer: 'Yes, if you want it. Some software needs regular updates, and some only needs a change now and then, so maintenance is agreed separately for each client. The agreement says what is covered and what it costs. You can also have another developer look after it, because you get the code and documentation at handover.',
  },
  {
    question: 'What if something breaks after launch?',
    answer: 'Your written scope says how long I fix faults in my own work at no extra charge, and how later fixes are handled. We agree on that before work starts, because a small website and a system your team uses all day need different arrangements.',
  },
  {
    question: 'Can I reach you during the workday?',
    answer: 'I have a full-time job, so I\'m not on call during the workday. If your project may need urgent help at certain times, tell me early. We agree on what is realistic in the scope, and I say so if I\'m not the right fit.',
  },
  {
    question: 'Is accessibility part of the build?',
    answer: 'Yes, on every project. I check that every page works with a keyboard, that the text has enough contrast to read, and that images have descriptions for people who can\'t see them.',
  },
  {
    question: 'Do you work with businesses outside South Carolina?',
    answer: 'Yes. I\'m based in South Carolina, but the work happens over video calls, email, and shared documents. The scope, checkpoints, and handover are the same wherever you are.',
  },
]

useSeoMeta({
  title: 'Custom Software, Integrations, and Websites',
  description: 'Small business software development from an independent engineer in South Carolina: custom software, systems integration and workflow automation, and websites.',
  ogTitle: 'Custom Software, Integrations, and Websites · wesdevpro',
  ogDescription: 'Custom business software, systems integration and workflow automation, and websites for small businesses, each scoped in writing.',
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
            name: 'Custom Software, Integrations, and Websites',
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
.services-page__prose p {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-sm);
}
</style>
