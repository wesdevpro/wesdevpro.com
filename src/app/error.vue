<template>
  <NuxtLayout name="default">
    <section class="empty-page">
      <p class="eyebrow">{{ isNotFound ? '404' : 'Error' }}</p>
      <h1>{{ heading }}</h1>
      <p>
        {{ isNotFound
          ? "The page you're looking for doesn't exist, or the link is out of date."
          : "Sorry, something broke on this end. Reloading the page usually fixes it." }}
      </p>
      <div class="empty-page__actions">
        <NuxtLink to="/contact" class="button is-primary is-medium" @click="handleClick">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
        <NuxtLink to="/work" class="button is-light is-medium" @click="handleClick">See the Work <span aria-hidden="true">-&gt;</span></NuxtLink>
      </div>
      <p class="empty-page__home">
        <NuxtLink to="/" @click="handleClick">Back to the Home Page</NuxtLink>
        <span aria-hidden="true"> · </span>
        <NuxtLink to="/blog" @click="handleClick">Read the Blog</NuxtLink>
      </p>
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
.empty-page__actions {
  display: flex;
  justify-content: center;
  gap: var(--space-xs);
  flex-wrap: wrap;
  margin-top: var(--space-md);
}

.empty-page__home {
  margin: var(--space-md) 0 0;
  font-size: var(--text-small);
}
</style>
