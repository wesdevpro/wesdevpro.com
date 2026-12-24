<template>
  <div>
    <section class="blog-index section is-fullheight-navbar">
      <div class="wrap">
        <SectionHeader
          title="Writing on Software and Automation"
          subtitle="Notes from building software for small businesses and maintaining Buefy."
          level="h1"
        />

        <!-- A filter over one post only gets in the way. -->
        <TagFilter
          v-if="(posts?.length ?? 0) > 1"
          :tags="tags"
          :active="activeTag"
          :result-count="filtered.length"
          :noun="['post', 'posts']"
          @select="setTag"
        />

        <ul v-if="filtered.length" class="ruled">
          <li v-for="post in filtered" :key="post.path">
            <BlogCard
              :title="post.title"
              :description="post.description"
              :path="post.path"
              :date="post.date"
              :reading-minutes="minutesByPath[post.path]"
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
  title: 'Writing on Software and Automation',
  description: 'I write about custom software, business automation, and small business websites, plus notes from maintaining the Buefy open source library.',
  ogTitle: 'Writing on Software and Automation · wesdevpro',
  ogDescription: 'I write about custom software, business automation, and small business websites, plus notes from maintaining the Buefy open source library.',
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
        name: 'Writing on Software and Automation',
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
