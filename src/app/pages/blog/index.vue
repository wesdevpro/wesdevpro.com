<template>
  <div>
    <section class="blog-index section is-fullheight-navbar">
      <div class="wrap">
        <SectionHeader
          eyebrow="Writing"
          title="Notes on Software, Automation, and Open Source"
          subtitle="I write about software, automation, and websites for small businesses, and about what I learn maintaining Buefy."
          level="h1"
        />

        <TagFilter
          :tags="tags"
          :active="activeTag"
          :result-count="filtered.length"
          :noun="['post', 'posts']"
          @select="setTag"
        />

        <ul v-if="filtered.length" class="columns is-multiline is-variable is-6 listing-grid">
          <li v-for="(post, index) in filtered" :key="post.path" class="column is-half-desktop is-full-tablet">
            <BlogCard
              :eager="index === 0"
              :title="post.title"
              :description="post.description"
              :img-src="post.coverImage"
              :path="post.path"
              :date="post.date"
              :tags="post.tags"
              :author-name="authorNames[post.author]"
              :reading-minutes="minutesByPath[post.path]"
            />
          </li>
        </ul>

        <p v-else>No posts found.</p>
      </div>
    </section>
    <ContactHero title="Have a problem you want solved, not just read about?" />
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

const { data: posts } = await useAsyncData('posts', async () => {
  const data = await queryCollection('blog').all()
  return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

// Posts store the author's GitHub handle; cards show the person's name.
const { data: authors } = await useAsyncData('authors', () => queryCollection('authors').all())
const authorNames = computed<Record<string, string>>(() =>
  Object.fromEntries((authors.value ?? []).map((a) => [a.github, a.name])),
)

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
