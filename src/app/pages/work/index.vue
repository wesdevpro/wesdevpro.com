<template>
  <div>
    <PageBand
      title="Client Work and Case Studies"
      subtitle="A client website, and the open source library I maintain. Each page says what I did."
      scene="work"
    />

    <section aria-label="Projects">
      <div v-for="(item, index) in items" :key="item.path" class="section bleed on-road project">
        <div class="wrap">
          <WorkItem :title="item.name" :to="item.path" level="h2" :image="item.image" :eager="index === 0" :flip="index % 2 === 1">
            <p>{{ item.description }}</p>
            <p class="work-status">{{ item.status }}</p>
            <template v-if="item.link" #links>
              <a :href="item.link.href" target="_blank" rel="noopener">{{ item.link.label }}</a>
            </template>
          </WorkItem>
        </div>
      </div>
    </section>
    <ContactHero title="Want something like this for your business?" />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Client Work and Case Studies',
  description: 'Case studies from wesdevpro: a website for a land-clearing company in Florida, and moving the Buefy component library from Vue 2 to Vue 3.',
  ogTitle: 'Client Work and Case Studies · wesdevpro',
  ogDescription: 'Case studies from wesdevpro: a website for a land-clearing company in Florida, and moving the Buefy component library from Vue 2 to Vue 3.',
  ...ogImageMeta(),
})

const { data: projects } = await useVisibleWork()

const items = computed(() =>
  (projects.value ?? []).map((project) => ({
    path: project.path,
    name: project.name,
    description: project.description,
    status: statusFor(project),
    image: project.coverImage
      ? { src: project.coverImage, alt: project.coverAlt || `${project.name} logo`, width: project.coverWidth ?? 1600, height: project.coverHeight ?? 900 }
      : undefined,
    link: project.liveUrl
      ? { href: project.liveUrl, label: `Visit ${project.liveUrl.replace(/^https?:\/\//, '')}` }
      : project.repoUrl
        ? { href: project.repoUrl, label: `See the ${project.name} code on GitHub` }
        : undefined,
  })),
)

function statusFor(project: NonNullable<typeof projects.value>[number]) {
  const kind = project.concept ? 'Concept' : project.client ? 'Client project' : 'Open source'
  // A few entries carry a placeholder date until the real one is confirmed.
  if (project.dateVerified === false) return kind
  const verb = project.client ? 'launched' : 'case study published'
  return `${kind}, ${verb} ${formatDate(project.date)}`
}

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': absoluteUrl('/work#webpage'),
        url: absoluteUrl('/work'),
        name: 'Client Work and Case Studies',
        isPartOf: { '@id': absoluteUrl('/#website') },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: (projects.value ?? []).map((project, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(project.path),
            name: project.name,
          })),
        },
      }),
    },
  ],
}))
</script>

<style scoped>
.project {
  padding-bottom: 0;
}

.project:nth-child(even) {
  background: var(--surface-raised);
}

.work-status {
  margin-top: var(--space-2xs);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}
</style>
