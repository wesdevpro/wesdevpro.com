<template>
  <ProseHeading :id="id" tag="h2"><slot /></ProseHeading>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>()
</script>
