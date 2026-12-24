// Shared content queries. The sort order and the offline rule used to be
// repeated in every component that listed work, services or posts; keeping them
// here means a new rule (or a new flag) changes in one place.
//
// The useAsyncData keys are fixed strings on purpose: every caller wants
// the same list, so they share one cached result per page render.

/** Services in display order (`order` ascending, unordered last). */
export function useServices() {
  return useAsyncData('content:services', async () => {
    const data = await queryCollection('services').all()
    return data.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
  })
}

/** Blog posts, newest first. */
export function usePosts() {
  return useAsyncData('content:posts', async () => {
    const data = await queryCollection('blog').all()
    return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  })
}

/** Work entries that can be shown: `offline` entries are excluded, then
 *  sorted by `order`, with newer dates first among equal orders. */
export function useVisibleWork() {
  return useAsyncData('content:visible-work', async () => {
    const data = await queryCollection('work').all()
    return data
      .filter((item) => !item.offline)
      .sort((a, b) => ((a.order ?? Infinity) - (b.order ?? Infinity)) || (new Date(b.date).getTime() - new Date(a.date).getTime()))
  })
}
