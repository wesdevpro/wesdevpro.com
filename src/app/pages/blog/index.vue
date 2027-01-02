<template>
  <div>
    <PageBand title="Writing on Software" subtitle="Notes on building software and maintaining Buefy." scene="blog" />

    <section class="section" aria-label="Posts">
      <div class="wrap">
        <!-- A filter over one post only gets in the way. -->
        <TagFilter
          v-if="(posts?.length ?? 0) > 1"
          :tags="tags"
          :active="activeTag"
          :result-count="filtered.length"
          :noun="['post', 'posts']"
          @select="setTag"
        />

        <ul v-if="filtered.length" class="posts">
          <li v-for="post in filtered" :key="post.path">
            <BlogCard
              :title="post.title"
              :description="post.description"
              :path="post.path"
              :date="post.date"
              :reading-minutes="minutesByPath[post.path]"
              :image="post.coverImage"
            />
          </li>
        </ul>

        <p v-else>No posts found.</p>
      </div>
    </section>
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Writing on Software',
  description: "Articles I've written about building software and maintaining Buefy, an open source library of interface components for Vue.",
  ogTitle: 'Writing on Software · wesdevpro',
  ogDescription: "Articles I've written about building software and maintaining Buefy, an open source library of interface components for Vue.",
  ...ogImageMeta(),
})

const { data: posts } = await usePosts()

const { tags, activeTag, filtered, setTag } = useTagFilter(posts, (post) => post.tags)

const minutesByPath = computed<Record<string, number>>(() =>
  Object.fromEntries((posts.value ?? []).map((post) => [post.path, readingMinutes(post.body)])),
)

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['CollectionPage', 'Blog'],
        '@id': absoluteUrl('/blog#webpage'),
        url: absoluteUrl('/blog'),
        name: 'Writing on Software',
        isPartOf: { '@id': absoluteUrl('/#website') },
        author: { '@id': absoluteUrl('/about#person') },
        blogPost: (posts.value ?? []).map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: absoluteUrl(post.path),
          datePublished: new Date(post.date).toISOString(),
        })),
      }),
    },
  ],
}))
</script>

<style scoped>
.posts {
  display: grid;
  gap: var(--space-xl);
  margin: 0;
}
</style>
