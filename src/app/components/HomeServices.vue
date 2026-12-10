<template>
  <SplitSection
    eyebrow="Services"
    title="What I Build"
    subtitle="Three kinds of work, each scoped and priced in writing before anything starts."
    title-id="home-services-title"
    class="home-services"
  >
    <ServiceRows v-if="services" :services="services" />
  </SplitSection>
</template>

<script setup lang="ts">
// Read from the services collection so the homepage and /services/<slug>
// pages can't drift apart.
const { data: services } = await useServices()
</script>
