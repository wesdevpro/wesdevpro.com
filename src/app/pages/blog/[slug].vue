<template>
  <article v-if="post" class="detail-page detail-page--post section">
    <div class="wrap">
      <SiteBreadcrumbs :items="[{ label: 'Blog', to: '/blog' }, { label: post.title, to: post.path }]" />
      <header class="detail-page__header">
        <p class="eyebrow">{{ post.category || 'Writing' }}</p>
        <h1 class="detail-page__title">{{ post.title }}</h1>
        <p v-if="post.description" class="detail-page__description">{{ post.description }}</p>
        <div class="detail-page__meta">
          <span v-if="published" class="detail-page__meta-item">Published <time :datetime="published.iso">{{ published.label }}</time></span>
          <span v-if="updated" class="detail-page__meta-item">Updated <time :datetime="updated.iso">{{ updated.label }}</time></span>
          <span class="detail-page__meta-item">{{ minutes }} min read</span>
        </div>
        <AuthorCard
          v-if="author?.name && author?.github"
          :name="author.name"
          :github="author.github"
          :avatar="author.avatar"
          :url="author.url"
        />
      </header>

      <div class="post-layout" :class="{ 'post-layout--with-toc': tocLinks.length >= 3 }">
        <PostToc v-if="tocLinks.length >= 3" :links="tocLinks" class="post-layout__toc" />

        <div class="post-layout__body">
          <section class="detail-page__prose">
            <div class="content">
              <ContentRenderer :value="post" />
            </div>
          </section>

          <NextStepPanel title="Dealing with Something Like This in Your Business?" :services="relatedServices">
            I build software, integrations, and websites for small businesses. Tell me what you're working on, and I'll tell you straight whether I can help.
          </NextStepPanel>

          <nav v-if="nextPost" class="detail-page__more" aria-label="More posts">
            <NuxtLink :to="nextPost.path" class="detail-page__more-link">
              Next: {{ nextPost.title }} <span aria-hidden="true">-&gt;</span>
            </NuxtLink>
            <NuxtLink to="/blog" class="detail-page__more-link detail-page__more-link--secondary">
              All Posts <span aria-hidden="true">-&gt;</span>
            </NuxtLink>
          </nav>
        </div>
      </div>
    </div>
  </article>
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

// A real 404 (error.vue), like services/[slug].vue, instead of a "not found"
// message served with a 200 that search engines could index.
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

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

function isoDate(date: string | Date) {
  return new Date(date).toISOString()
}

const published = computed(() =>
  post.value?.date ? { iso: isoDate(post.value.date), label: formatDate(post.value.date) } : null,
)

// Only show "Updated" when it is a different day from the publish date.
const updated = computed(() => {
  const p = post.value
  if (!p?.updated || isoDate(p.updated).slice(0, 10) === isoDate(p.date).slice(0, 10)) return null
  return { iso: isoDate(p.updated), label: formatDate(p.updated) }
})

const words = computed(() => countWords(post.value?.body))
const minutes = computed(() => readingMinutes(post.value?.body))

// Table of contents from the h2/h3 headings Nuxt Content already collected.
// Shown only for posts with at least three sections.
interface TocLink { id: string; text: string; depth: number; children?: TocLink[] }
const tocLinks = computed<TocLink[]>(() => (post.value?.body as { toc?: { links?: TocLink[] } } | undefined)?.toc?.links ?? [])

// A post's category points readers at the service it relates to.
const CATEGORY_SERVICE: Record<string, string> = {
  'AI for small businesses': '/services/custom-software',
  'Business automation': '/services/systems-integration',
  'Website strategy': '/services/web-development',
  'Software engineering': '/services/custom-software',
  'Business technology': '/services/systems-integration',
  // Open source posts are about keeping long-lived software working, which
  // is the custom software offer (the Buefy post ends by pointing there).
  'Open source': '/services/custom-software',
}
const { data: services } = await useServices()
const relatedServices = computed(() => {
  const target = post.value?.category ? CATEGORY_SERVICE[post.value.category] : undefined
  return (services.value ?? []).filter((service) => service.path === target)
})

const ogImage = computed(() => ogImageMeta(
  post.value?.coverImage || DEFAULT_OG_IMAGE,
  post.value?.coverImage ? `${post.value.title} cover image` : undefined,
))

useSeoMeta({
  title: () => post.value?.title || 'Blog Post',
  description: () => post.value?.description || 'Writing on software and automation for small businesses.',
  ogTitle: () => `${post.value?.title || 'Blog Post'} · wesdevpro`,
  ogDescription: () => post.value?.description || 'Writing on software and automation for small businesses.',
  ogImage: () => ogImage.value.ogImage,
  ogImageAlt: () => ogImage.value.ogImageAlt,
  ogImageWidth: () => ogImage.value.ogImageWidth,
  ogImageHeight: () => ogImage.value.ogImageHeight,
  ogType: 'article',
  articlePublishedTime: () => (post.value?.date ? isoDate(post.value.date) : undefined),
  // Also what @nuxtjs/sitemap reads for this URL's <lastmod>.
  articleModifiedTime: () => (post.value ? isoDate(post.value.updated || post.value.date) : undefined),
  articleAuthor: () => (author.value?.name ? [author.value.name] : undefined),
  articleTag: () => post.value?.tags,
  articleSection: () => post.value?.category,
  twitterCard: 'summary_large_image',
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
          '@id': `${url}#article`,
          headline: post.value.title,
          description: post.value.description,
          datePublished: post.value.date ? isoDate(post.value.date) : undefined,
          dateModified: isoDate(post.value.updated || post.value.date),
          // Search engines need an absolute URL here; coverImage is site-relative.
          image: ogImage.value.ogImage,
          author: author.value?.name
            ? {
                '@type': 'Person',
                name: author.value.name,
                ...(post.value.author === 'wesdevpro' ? { '@id': absoluteUrl('/about#person'), url: absoluteUrl('/about') } : {}),
              }
            : undefined,
          publisher: { '@id': absoluteUrl('/#organization') },
          isPartOf: { '@id': absoluteUrl('/blog#webpage') },
          articleSection: post.value.category,
          keywords: post.value.tags?.join(', '),
          inLanguage: 'en-US',
          wordCount: words.value,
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
  gap: var(--space-xs) var(--space-md);
  margin-top: var(--space-xl);
  padding-top: var(--space-md);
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

/* On the 12-column grid like the case studies: contents in the margin
   column when the post has enough headings, prose at its measure beside it. */
.detail-page--post {
  max-width: none;
}

.detail-page--post .detail-page__header > * {
  max-width: 52rem;
}

@media (min-width: 1024px) {
  .post-layout {
    display: grid;
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
    gap: var(--grid-gutter);
    align-items: start;
  }

  .post-layout__body {
    grid-column: 1 / span 8;
  }

  .post-layout--with-toc .post-layout__toc {
    grid-column: 1 / span 3;
  }

  .post-layout--with-toc .post-layout__body {
    grid-column: 4 / span 7;
  }
}

@media (max-width: 1023px) {
  .post-layout__toc {
    margin-bottom: var(--space-md);
  }
}
</style>
