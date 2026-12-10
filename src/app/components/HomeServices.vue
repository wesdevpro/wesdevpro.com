<template>
  <section class="section home-services">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Services"
        title="What I Build"
        subtitle="Three kinds of work, each scoped and priced in writing before anything starts."
      />

      <div class="columns is-variable is-6">
        <!-- Keyline on the lead offer only: the signature belongs on a
             minority of cards. -->
        <div v-for="(service, index) in services" :key="service.path" class="column is-one-third">
          <ServiceCard
            :title="service.title"
            :who-for="service.summary"
            :includes="service.includes?.slice(0, 3)"
            :href="service.path"
            :cta-label="`Explore ${service.title}`"
            :keyline="index === 0"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useServices()
</script>
