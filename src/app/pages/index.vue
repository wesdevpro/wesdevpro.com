<template>
  <div class="home-page">
    <HomeHero />
    <HomeProof />
    <HomeProblems />
    <HomeServices />
    <HomeAutomationDemos />
    <HomeFeaturedWork />
    <HomeWhyMe />
    <HomeFounder />
    <ProcessSection />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Custom Software and Automation for Small Businesses',
  description: 'I build custom software, connect the business systems you already use, and build websites that bring in inquiries. Independent software engineer based in South Carolina.',
  ogTitle: 'wesdevpro · Custom Software, Automation, and Websites for Small Businesses',
  ogDescription: 'Custom software, systems integration, and websites for small businesses, built directly by an experienced software engineer.',
  ogImage: absoluteUrl(DEFAULT_OG_IMAGE),
  twitterCard: 'summary_large_image'
})

// The ProfessionalService / Organization / WebSite graph lives in app.vue
// so every page references the same @id.
</script>
