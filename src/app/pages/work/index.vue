<template>
  <div>
    <section class="section is-fullheight-navbar">
      <div class="container is-max-desktop">
        <SectionHeader
          eyebrow="Selected Work"
          title="Work"
          subtitle="Client work, open source, and product-focused builds."
          level="h1"
        />

        <div v-if="projects?.length" class="columns is-multiline is-variable is-6 mt-2 listing-grid">
          <div v-for="project in projects" :key="project.path" class="column is-half-desktop is-full-tablet">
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
  title: 'Work',
  description: 'Client work, open source contributions, and product-focused builds by wesdevpro.',
  ogTitle: 'Work · wesdevpro',
  ogDescription: 'Client work, open source contributions, and product-focused builds by wesdevpro.',
  ogImage: absoluteUrl(DEFAULT_OG_IMAGE),
  twitterCard: 'summary_large_image'
})

const { data: projects } = await useVisibleWork()
</script>
