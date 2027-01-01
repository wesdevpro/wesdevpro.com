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

/** Cloudflare's codes for errors that trying again doesn't fix. */
const FINAL = new Set(['110100', '110110', '110200', '200100', '400020', '400021', '400070'])

type TurnstileFailure = 'load' | 'stall' | 'timeout' | 'unsupported' | 'error'

/** Why there is no token. `code` is Cloudflare's own, when it gave one. */
export class TurnstileProblem extends Error {
  constructor(readonly kind: TurnstileFailure, readonly code = '') {
    super(`Turnstile: ${kind} ${code}`)
  }
}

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
      reject(new TurnstileProblem('load'))
    }
    script.onload = () => (api() ? resolve() : fail())
    script.onerror = fail
    document.head.append(script)
  })
  return loading
}

const isFinal = ({ kind, code }: TurnstileProblem) => kind === 'unsupported' || FINAL.has(code)

export function useTurnstile(container: Ref<HTMLElement | null>, action: string) {
  const sitekey = useRuntimeConfig().public.turnstileSiteKey
  const colorMode = useColorMode()
  const token = ref('')
  /** Cloudflare is asking the visitor to do something. */
  const isChallenging = ref(false)
  let widget: string | null = null
  /** The last thing that went wrong, until a token arrives or the next attempt. */
  let problem: TurnstileProblem | null = null
  let giveUp = (_problem: TurnstileProblem) => {}

  function failed(next: TurnstileProblem) {
    problem = next
    token.value = ''
    // Turnstile hides its box when it fails, so there is nothing left to do in it.
    isChallenging.value = false
    if (isFinal(next)) giveUp(next)
  }

  async function start() {
    await loadScript()
    if (widget !== null || !container.value) return
    widget = api()!.render(container.value, {
      sitekey,
      action,
      theme: colorMode.value === 'light' ? 'light' : 'dark',
      // The flexible box is never narrower than 300px.
      size: container.value.clientWidth < 300 ? 'compact' : 'flexible',
      // Stays hidden unless Cloudflare needs the visitor to do something.
      appearance: 'interaction-only',
      'response-field': false,
      callback: (value: string) => {
        problem = null
        token.value = value
      },
      'expired-callback': () => { token.value = '' },
      // Turnstile tries again by itself after most errors.
      'error-callback': (code?: string) => failed(new TurnstileProblem('error', String(code ?? ''))),
      'before-interactive-callback': () => { isChallenging.value = true },
      'after-interactive-callback': () => { isChallenging.value = false },
      'timeout-callback': () => giveUp(new TurnstileProblem('timeout')),
      'unsupported-callback': () => failed(new TurnstileProblem('unsupported')),
    })
  }

  /** The token, once the check passes. Rejects with a TurnstileProblem if it
   *  can't load, fails for good or takes too long. A script that is only slow
   *  keeps loading for the next attempt. */
  async function getToken() {
    if (token.value) return token.value
    if (problem && isFinal(problem)) throw problem
    const deadline = Date.now() + CHALLENGE_MS
    let timer: ReturnType<typeof setTimeout> | undefined
    let stop = () => {}
    try {
      return await new Promise<string>((resolve, reject) => {
        giveUp = reject
        const tooLong = () => giveUp(isChallenging.value ? new TurnstileProblem('timeout') : problem ?? new TurnstileProblem('stall'))
        const wait = () => {
          clearTimeout(timer)
          const left = deadline - Date.now()
          timer = setTimeout(tooLong, isChallenging.value ? left : Math.min(WAIT_MS, left))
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
    problem = null
    isChallenging.value = false
    if (widget !== null) api()?.reset(widget)
  }

  onBeforeUnmount(() => {
    giveUp(new TurnstileProblem('stall'))
    if (widget !== null) api()?.remove(widget)
    widget = null
  })

  return { start, getToken, reset, isChallenging }
}
