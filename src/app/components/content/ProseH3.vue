<template>
  <ProseHeading :id="id" tag="h3"><slot /></ProseHeading>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>()
</script>
