import type { Ref } from 'vue'

/**
 * Client-side tag filtering for a listing page, kept in the URL as ?tag=
 * so a filtered view can be linked and the back button works.
 *
 * The query is only read after mount: pages are prerendered without a query
 * string, so reading it during setup would make the server and client markup
 * disagree. Until then every item shows, which is also the no-JS result.
 */
export function useTagFilter<T>(items: Ref<T[] | null | undefined>, getTags: (item: T) => string[] | undefined) {
  const route = useRoute()
  const router = useRouter()
  const mounted = ref(false)
  onMounted(() => {
    mounted.value = true
  })

  /** Every tag in use, most common first, then alphabetical. */
  const tags = computed(() => {
    const counts = new Map<string, number>()
    for (const item of items.value ?? []) {
      for (const tag of getTags(item) ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }))
  })

  const activeTag = computed(() => {
    if (!mounted.value) return null
    const tag = route.query.tag
    if (typeof tag !== 'string') return null
    // Ignore a tag nothing uses (an old link, a typo) instead of showing an empty grid.
    return tags.value.some((t) => t.tag === tag) ? tag : null
  })

  const filtered = computed(() => {
    const list = items.value ?? []
    const tag = activeTag.value
    return tag ? list.filter((item) => getTags(item)?.includes(tag)) : list
  })

  function setTag(tag: string | null) {
    const query = { ...route.query }
    if (tag) query.tag = tag
    else delete query.tag
    router.replace({ query })
  }

  return { tags, activeTag, filtered, setTag }
}
