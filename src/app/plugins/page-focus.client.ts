import { isNavigationFailure, NavigationFailureType } from 'vue-router'

// A link that changes the page can take keyboard focus away with it: the link
// is gone, or it was in a menu that closed. Focus then goes to the new page,
// or to the section the link named. Focus that is still visible stays put.
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  let hash: string | null = null

  // Back and Forward return to a scroll position, and plain "#" links are
  // handled by the browser. Both fire popstate; the site's own links don't.
  let isBrowserMove = false
  window.addEventListener('popstate', () => { isBrowserMove = true })

  // Nuxt repeats the first navigation while it starts, and with a "#" in the
  // address once more after that. The visitor hasn't changed the page until
  // they press something.
  let hasActed = false
  for (const type of ['click', 'keydown', 'popstate']) {
    window.addEventListener(type, () => { hasActed = true }, { capture: true, once: true })
  }

  async function moveFocus() {
    await nextTick() // The menu may still be closing.
    if (hash === null) return
    const target = hash ? document.getElementById(hash.slice(1)) : null
    hash = null

    const isLost = document.activeElement === document.body || !document.activeElement?.getClientRects().length
    const destination = target ?? (isLost ? document.getElementById('main-content') : null)
    if (!destination) return
    if (!destination.hasAttribute('tabindex')) destination.setAttribute('tabindex', '-1')
    destination.focus({ preventScroll: true })
  }

  router.afterEach((to, _from, failure) => {
    if (nuxtApp.isHydrating || !hasActed) return
    // The router reports a link to the current page as a failure, but the
    // visitor still followed it.
    if (failure && !isNavigationFailure(failure, NavigationFailureType.duplicated)) return
    hash = isBrowserMove ? '' : to.hash
    isBrowserMove = false
  })
  nuxtApp.hook('page:loading:end', moveFocus)
})
