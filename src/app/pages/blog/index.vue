<template>
  <div>
    <section class="blog-index section is-fullheight-navbar">
      <div class="container is-max-widescreen">
        <header class="listing-header">
          <p class="listing-header__eyebrow">Writing</p>
          <h1 class="title is-1 listing-header__title">Blog Posts</h1>
          <p class="subtitle is-5 listing-header__subtitle">
            Practical writing on software, automation, and websites for small businesses, plus what I learn maintaining Buefy.
          </p>
        </header>

        <ul v-if="posts?.length" class="columns is-multiline is-variable is-6 listing-grid">
          <li v-for="post in posts" :key="post.path" class="column is-half-desktop is-full-tablet">
            <BlogCard
              :title="post.title"
              :description="post.description"
              :imgSrc="post.coverImage"
              :path="post.path"
              :date="post.date"
              :tags="post.tags"
              :author="post.author"
            />
          </li>
        </ul>

        <p v-else>No posts found.</p>
      </div>
    </section>
    <ContactHero title="Have a problem you want solved, not just read about?" />
  </div>
</template>

<script setup async lang="ts">
useSeoMeta({
  title: 'Blog',
  description: 'Practical writing on custom software, business automation, and small business websites, plus notes from maintaining the Buefy open-source library.',
  ogTitle: 'Blog · wesdevpro',
  ogDescription: 'Practical writing on software, automation, and websites for small businesses.',
  ogImage: absoluteUrl(DEFAULT_OG_IMAGE),
  twitterCard: 'summary_large_image'
})

const { data: posts } = await useAsyncData('posts', async () => {
  const data = await queryCollection('blog').all()
  return data.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })
})
</script>
