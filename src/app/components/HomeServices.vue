<template>
  <section class="section home-services">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Services"
        title="What I Build"
        subtitle="Three kinds of work, each scoped and priced in writing before anything starts."
      />

      <div class="columns is-variable is-6">
        <div v-for="service in services" :key="service.path" class="column is-one-third">
          <ServiceCard
            :title="service.title"
            :who-for="service.summary"
            :includes="service.includes?.slice(0, 3)"
            :href="service.path"
            :cta-label="`Explore ${service.title}`"
            keyline
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useAsyncData('home-services', async () => {
  const data = await queryCollection('services').all()
  return data.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
})
</script>
