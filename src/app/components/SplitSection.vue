<template>
  <section class="section" :aria-labelledby="titleId">
    <div class="wrap split">
      <div class="split__aside">
        <div class="split__aside-inner">
          <SectionHeader :title="title" :subtitle="subtitle" :title-id="titleId" />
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
  title: string
  subtitle?: string
  titleId: string
}>()
</script>
