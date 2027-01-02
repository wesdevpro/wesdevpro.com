<template>
  <div v-if="post">
    <article>
      <PageBand class="post__band" :title="post.title" :subtitle="post.description" scene="blog">
        <template #breadcrumbs>
          <SiteBreadcrumbs :items="[{ label: 'Blog', to: '/blog' }, { label: post.title, to: post.path }]" />
        </template>
        <div class="detail-page__meta">
          <span v-if="author?.name" class="detail-page__meta-item">
            By <NuxtLink v-if="author.url" :to="author.url">{{ author.name }}</NuxtLink><template v-else>{{ author.name }}</template>
          </span>
          <span v-if="published" class="detail-page__meta-item">Published <time :datetime="published.iso">{{ published.label }}</time></span>
          <span v-if="updated" class="detail-page__meta-item">Updated <time :datetime="updated.iso">{{ updated.label }}</time></span>
          <span class="detail-page__meta-item">{{ minutes }} min read</span>
        </div>
      </PageBand>

      <div class="section"><div class="wrap">
        <div class="post-layout" :class="{ 'post-layout--with-toc': showToc }">
          <PostToc v-if="showToc" :links="tocLinks" class="post-layout__toc" />

          <div class="post-layout__body">
            <section class="detail-page__prose">
              <div class="content" :class="{ 'prose-split': !showToc }">
                <ContentRenderer :value="post" />
              </div>
            </section>

            <p v-for="service in relatedServices" :key="service.path" class="post-layout__service">
              <NuxtLink :to="service.path">Read about {{ service.title.toLowerCase() }}</NuxtLink>
            </p>

            <nav v-if="nextPost" class="detail-page__more" aria-label="More posts">
              <NuxtLink :to="nextPost.path" class="detail-page__more-link">
                Next: {{ nextPost.title }}
              </NuxtLink>
              <NuxtLink to="/blog" class="detail-page__more-link detail-page__more-link--secondary">
                All Posts
              </NuxtLink>
            </nav>
          </div>
        </div>
      </div></div>
    </article>
    <ContactHero :href="contactPath(relatedServices)" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

// useAsyncData keys are shared by the whole app, and Vue Router reuses this
// component between posts. The path as key, plus the watch, keeps one page
// from showing another's data.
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

const { data: author } = await useAsyncData(`blog-author:${route.path}`, () =>
  queryCollection('authors')
    .where('github', '=', post.value?.author ?? '')
    .first(),
  { watch: [post] }
)

// "Next post" — same sort as the blog index, wrapping around to the first
// post so this always has something to point to as long as more than one
// post exists.
const { data: allPosts } = await usePosts()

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
  post.value ? { iso: isoDate(post.value.date), label: formatDate(post.value.date) } : null,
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
// Shown only for posts long enough to need one.
const tocLinks = computed(() => post.value?.body.toc?.links ?? [])
const showToc = computed(() => tocLinks.value.length >= 3 && minutes.value >= 3)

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
  post.value?.coverAlt,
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
  articlePublishedTime: () => (post.value ? isoDate(post.value.date) : undefined),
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
          datePublished: isoDate(post.value.date),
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
          isPartOf: { '@type': 'Blog', '@id': absoluteUrl('/blog#webpage') },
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
/* A post's title is long, so the drawing gives it room. */
@media (min-width: 48em) {
  .post__band.post__band {
    --scene: min(26rem, 34vw);
  }
}

/* Contents in the margin column when the post has enough headings, and the
   words at their measure beside it. */
.post-layout__service {
  margin-top: var(--space-md);
}

@media (min-width: 1024px) {
  .post-layout {
    display: grid;
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
    gap: var(--grid-gutter);
    align-items: start;
  }

  .post-layout__body {
    grid-column: 1 / -1;
  }

  /* Under the text, not under its headings. */
  .post-layout:not(.post-layout--with-toc) :is(.post-layout__service, .detail-page__more) {
    margin-left: calc((100% - var(--grid-gutter)) / 3 + var(--grid-gutter));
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
