<template>
  <section class="section home-proof" aria-labelledby="home-proof-title">
    <div class="container is-max-desktop">
      <SectionHeader eyebrow="Credentials" title="Experience You Can Check" title-id="home-proof-title" />

      <div class="columns is-variable is-8">
        <div v-if="bigStat" class="column is-5">
          <div class="proof">
            <ProofStat big :value="bigStat.value" :label="bigStat.label" />
            <ProofStat v-if="smallStat" :value="smallStat.value" :label="smallStat.label" />
            <p class="proof-caption">
              Buefy, the Vue component library I maintain. The all-time count includes the years before I joined.<template v-if="statAsOf"> Measured {{ statAsOf }}<template v-if="bigStat.source"> from the {{ bigStat.source }}</template>.</template>
            </p>
          </div>
        </div>

        <div class="column">
          <ul class="credentials">
            <li>
              <p class="label">Open Source</p>
              <p>I'm the lead maintainer of <NuxtLink to="/work/buefy">Buefy</NuxtLink>, and I led its migration from Vue 2 to Vue 3. Other developers build products on that code, so every release has to keep their work running.</p>
            </li>
            <li>
              <p class="label">Professional Engineering</p>
              <p>I work full-time as a software engineer in financial technology, where software has to be correct and secure before it ships. I bring the same habits to client work.</p>
            </li>
            <li>
              <p class="label">Across the Stack</p>
              <p>I build interfaces, databases, cloud services, and the integrations between them, so one person can carry a project from the first sketch to production.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Figures come from the Buefy entry's frontmatter, where the measurement
// date and source are recorded next to them. Never show a figure here
// without its date.
const { data: work } = await useVisibleWork()
const buefy = computed(() => work.value?.find((item) => item.path === '/work/buefy'))

const bigStat = computed(() => buefy.value?.stat)
const smallStat = computed(() => buefy.value?.secondaryStat)

const statAsOf = computed(() => {
  const date = buefy.value?.stat?.asOf
  if (!date) return null
  return formatDate(date, 'short')
})
</script>

<style scoped>
.home-proof {
  border-top: var(--border-hairline);
  border-bottom: var(--border-hairline);
}

.proof {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.proof-caption {
  margin: 0;
  max-width: var(--measure-caption);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--color-text-muted);
}

.credentials {
  list-style: none;
  margin: 0;
  padding: 0;
}

.credentials li {
  padding-block: var(--space-sm);
  border-top: var(--border-hairline);
}

.credentials li:first-child {
  border-top: 0;
  padding-top: 0;
}

.credentials li p:last-child {
  margin: 0;
}
</style>
