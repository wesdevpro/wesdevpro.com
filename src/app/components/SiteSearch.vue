<template>
  <div class="navbar-item">
    <button
      ref="triggerEl"
      type="button"
      class="site-search-trigger"
      aria-haspopup="dialog"
      aria-keyshortcuts="/ Control+K Meta+K"
      @click="open"
    >
      <SiteIcon name="magnifying-glass" />
      <span class="site-search-trigger__label">Search</span>
      <kbd class="site-search-trigger__kbd" aria-hidden="true">/</kbd>
    </button>

    <!-- Native <dialog>: showModal() traps focus, Escape closes it, and the
         browser returns focus to the trigger afterwards. Teleported to
         <body> because the navbar menu is display:none on touch screens
         while the burger is closed, which would hide the dialog with it.
         Client-only: a closed dialog has nothing worth prerendering.
         Its taps stop here, or the navbar would count them as taps outside
         and close the menu that search was opened from. -->
    <ClientOnly>
    <Teleport to="body">
    <dialog ref="dialogEl" class="site-search" aria-labelledby="site-search-title" @close="onClose" @click.stop="onBackdropClick" @touchstart.stop.passive>
      <div class="site-search__panel">
        <div class="site-search__header">
          <h2 id="site-search-title" class="label">Search the Site</h2>
          <button type="button" class="site-search__close" aria-label="Esc, close search" @click="close">
            <span aria-hidden="true">Esc</span>
          </button>
        </div>

        <input
          ref="inputEl"
          v-model="query"
          class="input site-search__input"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="site-search-results"
          :aria-expanded="results.length > 0 ? 'true' : 'false'"
          :aria-activedescendant="results.length ? `site-search-option-${activeIndex}` : undefined"
          aria-label="Search pages, services, case studies, and posts"
          placeholder="Search services, case studies, posts..."
          autocomplete="off"
          spellcheck="false"
          @keydown="onInputKeydown"
        >

        <p v-if="state === 'loading'" class="site-search__note">Loading the index...</p>
        <p v-else-if="state === 'error'" class="site-search__note">Search couldn't load. The <NuxtLink to="/services" @click="close">services</NuxtLink>, <NuxtLink to="/work" @click="close">work</NuxtLink>, and <NuxtLink to="/blog" @click="close">blog</NuxtLink> pages list everything.</p>

        <ul v-show="results.length" id="site-search-results" class="site-search__results" role="listbox" aria-label="Results">
          <li
            v-for="(result, index) in results"
            :id="`site-search-option-${index}`"
            :key="result.path"
            role="option"
            class="site-search__result"
            :class="{ 'is-active': index === activeIndex }"
            :aria-selected="index === activeIndex ? 'true' : 'false'"
            @mousemove="activeIndex = index"
            @click="go(result.path)"
          >
            <span class="site-search__section">{{ SECTION_LABELS[result.section] }}</span>
            <span class="site-search__title">{{ result.title }}</span>
            <span v-if="result.description" class="site-search__desc">{{ result.description }}</span>
          </li>
        </ul>

        <p v-if="state === 'ready' && query.trim() && !results.length" class="site-search__note">
          Nothing matches "{{ query.trim() }}". Try a broader word, or <NuxtLink to="/contact" @click="close">ask me directly</NuxtLink>.
        </p>
        <p class="is-sr-only" aria-live="polite">{{ statusText }}</p>
      </div>
    </dialog>
    </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
interface SearchEntry {
  path: string
  title: string
  description: string
  section: 'static' | 'blog' | 'work' | 'services'
  tags?: string[]
  text?: string
}

const SECTION_LABELS: Record<SearchEntry['section'], string> = {
  static: 'Page',
  services: 'Service',
  work: 'Case Study',
  blog: 'Post',
}

// Shown before anything is typed: the pages most visitors are looking for.
const SUGGESTED = ['/services', '/work', '/about', '/contact']

const router = useRouter()
const dialogEl = ref<HTMLDialogElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
const triggerEl = ref<HTMLButtonElement | null>(null)

const query = ref('')
const activeIndex = ref(0)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const entries = ref<SearchEntry[]>([])

// The index is the prerendered /api/mcp/search response (same origin, so
// the CSP allows it), fetched the first time the dialog opens.
async function loadIndex() {
  if (state.value === 'ready' || state.value === 'loading') return
  state.value = 'loading'
  try {
    // Fetched as text and parsed here: the prerendered file has no
    // extension, so the host's Content-Type for it isn't guaranteed to be
    // JSON, and $fetch would otherwise hand back a Blob.
    const raw = await $fetch<string>('/api/mcp/search', { responseType: 'text' })
    const data = JSON.parse(raw) as { results: SearchEntry[] }
    // What visitors call it when they look for the contact page.
    const contactWords = ['quote', 'estimate', 'hire', 'cost']
    entries.value = data.results
      .filter((entry) => entry.path !== '/privacy')
      .map((entry) => (entry.path === '/contact' ? { ...entry, tags: contactWords } : entry))
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}

// Every word must match somewhere; title hits rank above tags, tags above
// descriptions, descriptions above the page's text, and services and case studies break ties ahead of posts.
const SECTION_WEIGHT: Record<SearchEntry['section'], number> = { services: 3, work: 2, static: 1, blog: 1 }

/** "ai" should find "AI service", not "email". */
function startsAWord(text = '', word: string) {
  return ` ${text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')}`.includes(` ${word}`)
}

const results = computed<SearchEntry[]>(() => {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) {
    return SUGGESTED.map((path) => entries.value.find((e) => e.path === path)).filter((e): e is SearchEntry => !!e)
  }
  return entries.value
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const tags = (entry.tags ?? []).join(' ').toLowerCase()
      const desc = entry.description.toLowerCase()
      let score = 0
      for (const word of words) {
        if (title.includes(word)) score += title.startsWith(word) ? 6 : 4
        else if (tags.includes(word)) score += 3
        else if (desc.includes(word)) score += 2
        else if (startsAWord(entry.text, word)) score += 1
        else return null
      }
      return { entry, score: score * 10 + SECTION_WEIGHT[entry.section] }
    })
    .filter((hit): hit is { entry: SearchEntry; score: number } => !!hit)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((hit) => hit.entry)
})

watch(query, () => {
  activeIndex.value = 0
})

const statusText = computed(() => {
  if (state.value === 'loading') return 'Loading the index.'
  if (state.value === 'error') return "Search couldn't load. Links to the main pages are below the search box."
  if (state.value !== 'ready' || !query.value.trim()) return ''
  const n = results.value.length
  return n ? `${n} result${n === 1 ? '' : 's'}. Use the arrow keys to choose, then Enter.` : 'No results.'
})

function open() {
  const dialog = dialogEl.value
  if (!dialog || dialog.open) return
  dialog.showModal()
  loadIndex()
  nextTick(() => inputEl.value?.focus())
}

function close() {
  dialogEl.value?.close()
}

function onClose() {
  query.value = ''
}

// A click on the dialog element itself (not its panel) is a backdrop click.
function onBackdropClick(event: MouseEvent) {
  if (event.target === dialogEl.value) close()
}

function go(path: string) {
  close()
  router.push(path)
}

function onInputKeydown(event: KeyboardEvent) {
  const count = results.value.length
  if (event.key === 'ArrowDown' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
    scrollActiveIntoView()
  } else if (event.key === 'ArrowUp' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + count) % count
    scrollActiveIntoView()
  } else if (event.key === 'Escape') {
    // A search field's first Escape would only clear the text; close instead.
    event.preventDefault()
    close()
  } else if (event.key === 'Enter' && count) {
    event.preventDefault()
    go(results.value[activeIndex.value]!.path)
  }
}

function scrollActiveIntoView() {
  nextTick(() => document.getElementById(`site-search-option-${activeIndex.value}`)?.scrollIntoView({ block: 'nearest' }))
}

// "/" opens search unless the visitor is typing somewhere; Ctrl+K and
// Cmd+K open it from anywhere.
function onGlobalKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const typing = !!target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  if ((event.key === 'k' || event.key === 'K') && (event.ctrlKey || event.metaKey)) {
    event.preventDefault()
    open()
  } else if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault()
    open()
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKeydown))
</script>

<style scoped>
.site-search-trigger {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--space-2xs);
  min-height: 2.25rem;
  padding: 0 var(--space-2xs) 0 var(--space-xs);
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--color-surface-1);
  color: var(--color-text-muted);
  font-family: var(--font-ui);
  font-size: var(--step--1);
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}

.site-search-trigger:hover {
  border-color: var(--color-border-strong);
  color: var(--color-text-strong);
}

.site-search-trigger__kbd {
  margin-left: auto;
  padding: 0 0.4em;
  border: var(--border-hairline);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  line-height: 1.5;
}

.site-search {
  width: min(40rem, calc(100vw - 2rem));
  max-height: min(36rem, calc(100vh - 4rem));
  margin: 10vh auto auto;
  padding: 0;
  border: var(--border-hairline);
  border-radius: var(--radius-lg);
  background: var(--surface-card);
  color: var(--color-text);
  box-shadow: var(--shadow-card-hover);
}

.site-search::backdrop {
  background: color-mix(in srgb, var(--color-ink) 35%, transparent);
}

.site-search__panel {
  padding: var(--space-md);
}

.site-search__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2xs);
}

.site-search__header .label {
  margin: 0;
}

.site-search__close {
  min-width: 24px;
  min-height: 24px;
  padding: 0 0.45em;
  border: var(--border-hairline);
  border-radius: var(--radius-sm);
  background: var(--surface-raised);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  cursor: pointer;
}

.site-search__results {
  list-style: none;
  margin: var(--space-sm) 0 0;
  padding: 0;
  max-height: 24rem;
  overflow-y: auto;
}

.site-search__result {
  display: grid;
  gap: 0.15rem;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
}

.site-search__result.is-active {
  border-color: var(--color-border-strong);
  background: var(--surface-raised);
}

.site-search__section {
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.site-search__title {
  color: var(--color-text-strong);
  font-weight: var(--weight-semibold);
}

.site-search__result.is-active .site-search__title {
  color: var(--color-accent);
}

.site-search__desc {
  color: var(--color-text-muted);
  font-size: var(--text-small);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}

.site-search__note {
  margin: var(--space-sm) 0 0;
  color: var(--color-text-muted);
  font-size: var(--text-small);
}

/* Wider where the header has room. In px, so large browser text keeps that
   room for the links. */
@media (min-width: 1280px) {
  .site-search-trigger {
    min-width: 160px;
  }
}

@media (min-width: 1408px) {
  .site-search-trigger {
    min-width: 208px;
  }
}

@media (max-width: 1023px) {
  /* As wide as the menu on phones; a full tablet row would be too long. */
  .site-search-trigger {
    max-width: 30rem;
  }

  .site-search-trigger__kbd {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-search-trigger {
    transition: none;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .site-search-trigger {
    min-height: var(--touch-target);
  }
}

@media (pointer: coarse) {
  .site-search__close {
    min-width: var(--touch-target);
    min-height: var(--touch-target);
  }
}
</style>
