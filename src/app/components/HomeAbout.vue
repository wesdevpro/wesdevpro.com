<template>
  <SplitSection title="Working With Me" title-id="home-about-title">
    <div class="home-about">
      <p>I'm a software engineer in South Carolina. I work full-time in financial technology, where software has to be correct and secure before it ships. I take on a small number of client projects alongside it.</p>
      <p>There is no account manager between us. If something changes the price or the schedule, I tell you when I find it, and we agree on it before I keep going.</p>
      <p>At handover you get the code and the accounts, and the written scope lists exactly what is included. I document what I build so another developer can take it over.</p>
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
