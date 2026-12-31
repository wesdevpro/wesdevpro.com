// Cloudflare Turnstile, the contact form's spam check. The script loads when
// a visitor starts the form, never on page load.

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
/** Loading the script and passing the check, when nothing is asked of the visitor. */
const WAIT_MS = 15000
/** The most that sending waits, even for a visitor working on a challenge. */
const CHALLENGE_MS = 120000

const api = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile

let loading: Promise<void> | null = null

function loadScript() {
  if (api()) return Promise.resolve()
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT
    script.async = true
    const fail = () => {
      // Forget the failure, so sending again tries the download again.
      loading = null
      script.remove()
      reject(new Error('Turnstile did not load'))
    }
    script.onload = () => (api() ? resolve() : fail())
    script.onerror = fail
    document.head.append(script)
  })
  return loading
}

export function useTurnstile(container: Ref<HTMLElement | null>, action: string) {
  const sitekey = useRuntimeConfig().public.turnstileSiteKey
  const colorMode = useColorMode()
  const token = ref('')
  /** Cloudflare is asking the visitor to do something. */
  const isChallenging = ref(false)
  let widget: string | null = null
  let giveUp = () => {}

  async function start() {
    await loadScript()
    if (widget !== null || !container.value) return
    widget = api()!.render(container.value, {
      sitekey,
      action,
      theme: colorMode.value === 'light' ? 'light' : 'dark',
      size: 'flexible',
      // Stays hidden unless Cloudflare needs the visitor to do something.
      appearance: 'interaction-only',
      'response-field': false,
      callback: (value: string) => { token.value = value },
      'expired-callback': () => { token.value = '' },
      // Not a reason to give up: Turnstile tries again by itself.
      'error-callback': () => { token.value = '' },
      'before-interactive-callback': () => { isChallenging.value = true },
      'after-interactive-callback': () => { isChallenging.value = false },
      'timeout-callback': () => giveUp(),
      'unsupported-callback': () => giveUp(),
    })
  }

  /** The token, once the check passes. Rejects if it can't load or takes too
   *  long. A script that is only slow keeps loading for the next attempt. */
  async function getToken() {
    if (token.value) return token.value
    const deadline = Date.now() + CHALLENGE_MS
    let timer: ReturnType<typeof setTimeout> | undefined
    let stop = () => {}
    try {
      return await new Promise<string>((resolve, reject) => {
        giveUp = () => reject(new Error('Turnstile did not finish'))
        const wait = () => {
          clearTimeout(timer)
          const left = deadline - Date.now()
          timer = setTimeout(giveUp, isChallenging.value ? left : Math.min(WAIT_MS, left))
        }
        wait()
        const stopToken = watch(token, (value) => { if (value) resolve(value) })
        const stopChallenge = watch(isChallenging, wait)
        stop = () => { stopToken(); stopChallenge() }
        start().catch(reject)
      })
    } finally {
      stop()
      clearTimeout(timer)
      giveUp = () => {}
    }
  }

  /** A token works once, so every attempt needs a new one. */
  function reset() {
    token.value = ''
    isChallenging.value = false
    if (widget !== null) api()?.reset(widget)
  }

  onBeforeUnmount(() => {
    giveUp()
    if (widget !== null) api()?.remove(widget)
    widget = null
  })

  return { start, getToken, reset, isChallenging }
}
