<template>
  <SplitSection title="Working With Me" title-id="home-about-title">
    <div class="home-about">
      <p>I'm a software engineer in South Carolina. I work full-time in financial technology, where software has to be correct and secure before it ships. I take on a small number of client projects alongside it.</p>
      <p>If a product you can buy already does the job, I'll tell you to buy it. If something changes the price or the schedule, I tell you when I find it, and we agree on it before I keep going.</p>
      <p>At handover you get the code, the accounts listed in the scope, and documentation another developer can follow.</p>
      <p class="home-about__links">
        <NuxtLink to="/about">Read more about me</NuxtLink>
        <NuxtLink to="/services#process">See how a project runs</NuxtLink>
      </p>
    </div>
  </SplitSection>
</template>

<style scoped>
.home-about {
  max-width: var(--measure-prose);
}

.home-about p + p {
  margin-top: var(--space-sm);
}

.home-about__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  font-weight: var(--weight-semibold);
}
</style>
