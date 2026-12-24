<template>
  <div class="home-page">
    <HomeHero />
    <HomeServices />
    <HomeWork />
    <HomePrinciples />
    <HomeCalculator />
    <HomeAbout />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Custom Software and Websites for Small Businesses',
  description: 'Custom applications, connected business systems, and websites for small businesses. You get a written scope and price first. Based in South Carolina.',
  ogTitle: 'Custom Software and Websites for Small Businesses · wesdevpro',
  ogDescription: 'Custom applications, connected business systems, and websites for small businesses. You work directly with Wesley Ford, the engineer who builds them.',
  ...ogImageMeta(),
})

// The ProfessionalService / Organization / WebSite / Person graph lives in
// app.vue so every page references the same @id.
</script>
