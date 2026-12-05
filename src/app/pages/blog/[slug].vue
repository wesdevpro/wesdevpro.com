<template>
  <article v-if="post" class="detail-page section is-medium">
    <Breadcrumbs :items="[{ label: 'Blog', to: '/blog' }, { label: post.title, to: post.path }]" />
    <header class="detail-page__header surface-panel">
      <p class="eyebrow">Blog</p>
      <h1 class="detail-page__title">{{ post.title }}</h1>
      <p v-if="post.description" class="detail-page__description">{{ post.description }}</p>
      <div class="detail-page__meta">
        <span v-if="post.date" class="detail-page__meta-item">Published {{ publishedLabel }}</span>
        <span v-if="post.tags?.length" class="detail-page__meta-item">{{ post.tags.length }} topic{{ post.tags.length === 1 ? '' : 's' }}</span>
      </div>
      <AuthorCard
        v-if="author?.name && author?.github"
        :name="author.name"
        :github="author.github"
        :avatar="author.avatar"
        :url="author.url"
      />
    </header>

    <section class="detail-page__prose">
      <div class="content">
        <ContentRenderer :value="post" />
      </div>
    </section>

    <NextStepPanel title="Dealing with something like this in your business?" :services="relatedServices">
      I build software, integrations, and websites for small businesses. Tell me what you're working on, and I'll tell you honestly whether I can help.
    </NextStepPanel>

    <nav v-if="nextPost" class="detail-page__more" aria-label="More posts">
      <NuxtLink :to="nextPost.path" class="detail-page__more-link">
        Next: {{ nextPost.title }} <span aria-hidden="true">-&gt;</span>
      </NuxtLink>
      <NuxtLink to="/blog" class="detail-page__more-link detail-page__more-link--secondary">
        All posts <span aria-hidden="true">-&gt;</span>
      </NuxtLink>
    </nav>
  </article>
  <section v-else class="empty-page">
    <h1>Page Not Found</h1>
    <p>The post you're looking for doesn't exist.</p>
    <NuxtLink to="/blog">Go back to blog</NuxtLink>
  </section>
</template>

<script setup lang="ts">
import AuthorCard from '~/components/blog/AuthorCard.vue'

const route = useRoute()

// Keyed by route.path (not a static 'post' string) and watching the route:
// useAsyncData's cache is global across the whole app, keyed by the string
// you give it. A static key here previously collided with work/[slug].vue's
// own useAsyncData('post', ...) — and, since Vue Router reuses this same
// component instance across /blog/a -> /blog/b navigations, even two
// different blog posts could show stale cached data without `watch`.
const { data: post } = await useAsyncData(`blog-post:${route.path}`, () =>
  queryCollection('blog')
    .path(route.path)
    .first(),
  { watch: [() => route.path] }
)

const fallbackAuthor = 'undefined'

const { data: author } = await useAsyncData(`blog-author:${route.path}`, () =>
  queryCollection('authors')
    .where('github', '=', post.value?.author || fallbackAuthor)
    .first(),
  { watch: [post] }
)

// "Next post" — same sort as the blog index, wrapping around to the first
// post so this always has something to point to as long as more than one
// post exists.
const { data: allPosts } = await useAsyncData('all-blog-posts', async () => {
  const data = await queryCollection('blog').all()
  return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

const nextPost = computed(() => {
  const list = allPosts.value
  if (!list || list.length < 2 || !post.value) return null
  const currentIndex = list.findIndex((item) => item.path === post.value?.path)
  if (currentIndex === -1) return null
  return list[(currentIndex + 1) % list.length]
})

const publishedLabel = computed(() => (post.value?.date ? formatDate(post.value.date) : ''))

// A post's category points readers at the service it relates to. Categories
// with no single matching service (open source, behind the build) show no link.
const CATEGORY_SERVICE: Record<string, string> = {
  'AI for small businesses': '/services/custom-software',
  'Business automation': '/services/systems-integration',
  'Website strategy': '/services/web-development',
  'Software engineering': '/services/custom-software',
  'Business technology': '/services/systems-integration',
}
const { data: services } = await useServices()
const relatedServices = computed(() => {
  const target = post.value?.category ? CATEGORY_SERVICE[post.value.category] : undefined
  return (services.value ?? []).filter((service) => service.path === target)
})

useSeoMeta({
  title: () => post.value?.title || 'Blog Post',
  description: () => post.value?.description || 'Technical writing and engineering insights by wesdevpro.',
  ogTitle: () => post.value?.title || 'Blog Post · wesdevpro',
  ogDescription: () => post.value?.description || 'Technical writing and engineering insights by wesdevpro.',
  ogImage: () => absoluteUrl(post.value?.coverImage || DEFAULT_OG_IMAGE),
  ogType: 'article',
  articlePublishedTime: () => post.value?.date ? new Date(post.value.date).toISOString() : undefined,
  twitterCard: 'summary_large_image'
})

useHead(() => {
  if (!post.value) return {}
  const url = absoluteUrl(route.path)
  return {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.value.title,
          description: post.value.description,
          datePublished: post.value.date ? new Date(post.value.date).toISOString() : undefined,
          dateModified: new Date(post.value.updated || post.value.date).toISOString(),
          // Search engines need an absolute URL here; coverImage is site-relative. Same reason ogImage above is absolute.
          image: absoluteUrl(post.value.coverImage || DEFAULT_OG_IMAGE),
          author: author.value?.name
            ? {
                '@type': 'Person',
                name: author.value.name,
                ...(post.value.author === 'wesdevpro' ? { '@id': absoluteUrl('/about#person'), url: absoluteUrl('/about') } : {}),
              }
            : undefined,
          publisher: { '@id': absoluteUrl('/#organization') },
          articleSection: post.value.category,
          keywords: post.value.tags?.join(', '),
          mainEntityOfPage: url,
        }),
      },
    ],
  }
})
</script>

<style scoped>
.detail-page__more {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: var(--border-hairline);
}

.detail-page__more-link {
  font-weight: var(--weight-bold);
  color: var(--color-link);
}

.detail-page__more-link:hover,
.detail-page__more-link:focus-visible {
  color: var(--color-accent);
}

.detail-page__more-link--secondary {
  color: var(--color-text-muted);
}
</style>
