// Cloudflare Turnstile, the contact form's spam check. The script loads when
// a visitor starts the form, never on page load.

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const WAIT_MS = 15000

const api = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile

let loading: Promise<void> | null = null

function loadScript() {
  if (api()) return Promise.resolve()
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      // Forget the failure, so sending again tries the download again.
      loading = null
      script.remove()
      reject(new Error('Turnstile did not load'))
    }
    document.head.append(script)
  })
  return loading
}

export function useTurnstile(container: Ref<HTMLElement | null>, action: string) {
  const sitekey = useRuntimeConfig().public.turnstileSiteKey
  const colorMode = useColorMode()
  const token = ref('')
  let widget: string | null = null

  async function start() {
    await loadScript()
    if (widget !== null || !container.value) return
    widget = api()!.render(container.value, {
      sitekey,
      action,
      theme: colorMode.value === 'dark' ? 'dark' : 'light',
      size: 'flexible',
      // Stays hidden unless Cloudflare needs the visitor to do something.
      appearance: 'interaction-only',
      'response-field': false,
      callback: (value: string) => { token.value = value },
      'expired-callback': () => { token.value = '' },
      'error-callback': () => { token.value = '' },
    })
  }

  /** The token, once the check passes. Rejects if it can't load or takes too long. */
  async function getToken() {
    await start()
    if (token.value) return token.value
    return new Promise<string>((resolve, reject) => {
      const stop = watch(token, (value) => {
        if (value) finish(() => resolve(value))
      })
      const timer = setTimeout(() => finish(() => reject(new Error('Turnstile timed out'))), WAIT_MS)
      function finish(done: () => void) {
        stop()
        clearTimeout(timer)
        done()
      }
    })
  }

  /** A token works once, so every attempt needs a new one. */
  function reset() {
    token.value = ''
    if (widget !== null) api()?.reset(widget)
  }

  onBeforeUnmount(() => {
    if (widget !== null) api()?.remove(widget)
    widget = null
  })

  return { start, getToken, reset }
}
