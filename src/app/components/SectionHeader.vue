<template>
  <header class="section-header">
    <p v-if="eyebrow" class="section-header__eyebrow">{{ eyebrow }}</p>
    <component :is="level" :id="titleId" class="title section-header__title">{{ title }}</component>
    <p v-if="subtitle" class="section-header__subtitle">{{ subtitle }}</p>
  </header>
</template>

<script setup lang="ts">
interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  level?: 'h1' | 'h2'
  /** id for the heading, so a parent <section> can point aria-labelledby at it */
  titleId?: string
}

withDefaults(defineProps<Props>(), {
  eyebrow: undefined,
  subtitle: undefined,
  titleId: undefined,
  level: 'h2',
})
</script>
