<template>
  <NuxtLayout name="default">
    <section class="section error-page">
      <div class="wrap split">
        <div class="split__aside">
          <p class="eyebrow">{{ isNotFound ? '404' : 'Error' }}</p>
          <h1 class="title error-page__title">{{ heading }}</h1>
          <p class="lede">
            {{ isNotFound
              ? "The page you're looking for doesn't exist, or the link is out of date."
              : "Sorry, something broke on this end. Reloading the page usually fixes it." }}
          </p>
        </div>
        <nav class="split__body" aria-label="Where to go instead">
          <ul class="ruled error-page__links">
            <li v-for="link in links" :key="link.to">
              <NuxtLink :to="link.to" class="error-page__link" @click="handleClick">{{ link.label }} <span aria-hidden="true">-&gt;</span></NuxtLink>
              <p>{{ link.body }}</p>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error?.statusCode === 404)
const heading = computed(() => (isNotFound.value ? 'Page Not Found' : 'Something Went Wrong'))

const links = [
  { to: '/services', label: 'Services', body: 'Custom software, systems integration and websites for small businesses.' },
  { to: '/work', label: 'Work', body: 'Client work and the Buefy open source case study.' },
  { to: '/contact', label: 'Start a Project', body: 'Tell me what you need built. I read every message myself.' },
  { to: '/', label: 'Home Page', body: 'Start from the beginning.' },
]

useSeoMeta({
  title: () => heading.value,
  description: () => (isNotFound.value
    ? "The page you're looking for doesn't exist, or the link is out of date."
    : 'Something went wrong loading this page.'),
  robots: 'noindex',
})

function handleClick() {
  clearError()
}
</script>

<style scoped>
.error-page__title {
  font-size: var(--step-4);
}

.error-page__link {
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: var(--weight-display);
}

.error-page__links p {
  margin: var(--space-3xs) 0 0;
  color: var(--color-text-muted);
}
</style>
