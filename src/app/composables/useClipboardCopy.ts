// Copy-to-clipboard state for the copy buttons on code and headings.
// `supported` stays false on the server and in browsers without the
// Clipboard API (or outside a secure context), so callers render no button
// there rather than one that cannot work.
export type CopyStatus = 'idle' | 'copied' | 'failed'

const RESET_MS = 2000

export function useClipboardCopy() {
  const supported = ref(false)
  const status = ref<CopyStatus>('idle')
  let timer: ReturnType<typeof setTimeout> | undefined

  onMounted(() => {
    supported.value = window.isSecureContext && typeof navigator.clipboard?.writeText === 'function'
  })

  onBeforeUnmount(() => clearTimeout(timer))

  async function copy(text: string) {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(text)
      status.value = 'copied'
    } catch {
      status.value = 'failed'
    }
    timer = setTimeout(() => (status.value = 'idle'), RESET_MS)
  }

  return { supported, status, copy }
}
