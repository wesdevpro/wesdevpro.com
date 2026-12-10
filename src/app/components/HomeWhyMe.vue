<template>
  <SplitSection
    eyebrow="Working With Me"
    title="One Engineer, Start to Finish"
    subtitle="Hiring an independent engineer should feel less risky than hiring an agency, not more."
    title-id="home-why-title"
    class="home-why"
  >
    <template #aside>
      <div class="home-why__founder">
        <p>I'm Wesley Ford, a software engineer in South Carolina. I work full-time in financial technology and take on a small number of client projects alongside it, so I'm selective about what I take on and honest about timelines before we start.</p>
        <NuxtLink to="/about" class="home-why__link">More About Me <span aria-hidden="true">-&gt;</span></NuxtLink>
      </div>
    </template>

    <div class="why-grid">
      <div v-for="point in points" :key="point.title" class="why-point">
        <h3 class="why-point__title">{{ point.title }}</h3>
        <p class="why-point__body">{{ point.body }}</p>
      </div>
    </div>

    <div class="home-why__process">
      <p class="label">How a Project Runs</p>
      <ol class="process-line">
        <li v-for="(step, index) in steps" :key="step">
          <span class="process-line__n" aria-hidden="true">{{ index + 1 }}</span>{{ step }}
        </li>
      </ol>
      <NuxtLink to="/services#process" class="home-why__link">What Happens at Each Step <span aria-hidden="true">-&gt;</span></NuxtLink>
    </div>
  </SplitSection>
</template>

<script setup lang="ts">
const points = [
  {
    title: 'You Talk to the Person Building It',
    body: 'There is no account manager passing messages along. The engineer you explain the problem to is the one who writes the code, so details don\'t get lost between a sales call and the build.',
  },
  {
    title: 'Scope and Price in Writing First',
    body: 'Before any work starts you get a written scope, a timeline, and a price. If something changes along the way, I tell you when I find it and we agree on it before I keep going.',
  },
  {
    title: 'You Own Everything',
    body: 'The source code, the hosting, the domain, and every account belong to you from the start. Nothing is locked to me or to a platform you would need my help to leave.',
  },
  {
    title: 'Built to Be Handed Over',
    body: 'I write plain, documented code on mainstream technology, the same discipline I use maintaining an open source library. Another developer can pick it up later without calling me first.',
  },
]

const steps = ['Discovery', 'Scope and Price', 'Build', 'Testing', 'Launch', 'Handover']
</script>

<style scoped>
.home-why {
  border-top: var(--border-hairline);
}

.home-why__founder {
  max-width: var(--measure-lede);
  margin-bottom: var(--space-lg);
  color: var(--color-text-muted);
}

.home-why__founder p {
  color: inherit;
}

.home-why__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 0.3em;
  font-weight: var(--weight-semibold);
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--space-xl);
}

.why-point {
  padding-block: var(--space-md) var(--space-lg);
  border-top: var(--border-hairline);
}

.why-point__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-1);
}

.why-point__body {
  margin: 0;
}

.home-why__process {
  margin-top: var(--space-lg);
  padding-top: var(--space-md);
  border-top: var(--keyline-width) solid var(--color-ink-deep);
}

.process-line {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  margin: var(--space-2xs) 0 var(--space-xs);
  padding: 0;
  list-style: none;
  font-family: var(--font-display);
  font-size: var(--step-1);
  color: var(--color-text-strong);
}

.process-line__n {
  margin-right: 0.45em;
  font-family: var(--font-mono);
  font-size: var(--text-small);
  color: var(--color-accent);
}

@media (max-width: 768px) {
  .why-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
