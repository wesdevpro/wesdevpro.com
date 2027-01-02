<template>
  <section class="section">
    <div class="wrap content">
      <h1 class="title">Three Homepage Concepts</h1>
      <p>Drafts to compare. Try each one on a phone and a computer, and change the theme from the menu. The links, search, calculator, and the sentence at the top all work. The contact form can't send from this preview.</p>
      <ul>
        <li v-for="item in CONCEPTS" :key="item.to"><NuxtLink :to="item.to">{{ item.letter }}: {{ item.name }}</NuxtLink></li>
        <li><NuxtLink to="/">Live Homepage</NuxtLink></li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({ title: 'Homepage Concepts', description: 'Three drafts of the wesdevpro homepage to compare.', robots: 'noindex, nofollow' })
</script>
