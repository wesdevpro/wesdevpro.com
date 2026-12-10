<template>
  <div class="home-page">
    <HomeHero />
    <HomeProof />
    <HomeProblems />
    <ProjectFitGuide />
    <HomeServices />
    <!-- Real work before the illustrative demos, so proof comes first. -->
    <HomeFeaturedWork />
    <HomeAutomationDemos />
    <HomeWhyMe />
    <HomeFounder />
    <ProcessSection />
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Custom Software and Automation for Small Businesses',
  description: 'I build custom software, connect the systems you already use, and build websites that bring in inquiries. Software engineer based in South Carolina.',
  ogTitle: 'Custom Software and Automation for Small Businesses · wesdevpro',
  ogDescription: 'I build custom software, systems integrations, and websites for small businesses, and you work directly with me, the engineer who builds them.',
  ...ogImageMeta(),
})

// The ProfessionalService / Organization / WebSite / Person graph lives in
// app.vue so every page references the same @id.
</script>
