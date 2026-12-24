<template>
  <section class="section" :aria-labelledby="titleId">
    <div class="wrap split">
      <div class="split__aside">
        <div class="split__aside-inner">
          <SectionHeader :eyebrow="eyebrow" :title="title" :subtitle="subtitle" :title-id="titleId" />
          <slot name="aside" />
        </div>
      </div>
      <div class="split__body">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
  titleId: string
}>()
</script>
