<template>
  <div>
    <section class="section is-fullheight-navbar">
      <div class="container is-max-desktop">
        <SectionHeader
          eyebrow="Selected Work"
          title="Client Work and Case Studies"
          subtitle="Each case study covers the problem, how I approached it, and what changed, with figures only where I can point to a source."
          level="h1"
        />

        <TagFilter
          :tags="tags"
          :active="activeTag"
          :result-count="filtered.length"
          :noun="['project', 'projects']"
          @select="setTag"
        />

        <div v-if="filtered.length" class="columns is-multiline is-variable is-6 mt-2 listing-grid">
          <div v-for="project in filtered" :key="project.path" class="column is-half-desktop is-full-tablet">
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
              :keyline="!!project.featured"
              :concept="!!project.concept"
            />
          </div>
        </div>

        <p v-else>No work found.</p>
      </div>
    </section>
    <ContactHero title="Want something like this for your business?" />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Client Work and Case Studies',
  description: 'Case studies of my client work and open source projects, including the Buefy migration from Vue 2 to Vue 3, with the problem, the approach, and the results.',
  ogTitle: 'Client Work and Case Studies · wesdevpro',
  ogDescription: 'Case studies of my client work and open source projects, including the Buefy migration from Vue 2 to Vue 3, with the problem, the approach, and the results.',
  ...ogImageMeta(),
})

const { data: projects } = await useVisibleWork()
const { tags, activeTag, filtered, setTag } = useTagFilter(projects, (project) => project.tags)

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
