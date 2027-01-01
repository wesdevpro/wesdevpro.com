import { expect, type Page, type Route } from '@playwright/test'

/** What the spam check does when the form starts it. */
export type TurnstileMode = 'pass' | 'wait' | 'blocked' | 'hanging' | 'empty'

type TurnstileCallback =
  | 'callback'
  | 'expired-callback'
  | 'error-callback'
  | 'timeout-callback'
  | 'unsupported-callback'
  | 'before-interactive-callback'
  | 'after-interactive-callback'

export interface TurnstileCounts { renders: number; resets: number; removes: number }

// Stands in for Cloudflare's script, with the documented functions only.
// `wait` leaves every widget unanswered until a test calls `fire`.
const SCRIPT = `
(() => {
  const widgets = new Map()
  const counts = { renders: 0, resets: 0, removes: 0 }
  // The box, at its documented size. Hidden until the visitor is asked.
  const draw = (widget, shown) => {
    widget.box.style.cssText = (widget.options.size === 'compact' ? 'width:150px;height:140px' : 'width:100%;min-width:300px;height:65px') + (shown ? '' : ';display:none')
  }
  let tokens = 0
  const state = window.__turnstile = {
    counts,
    passes: PASSES,
    sizes: [],
    fire(name, id, code) {
      const [last] = [...widgets.keys()].slice(-1)
      const widget = widgets.get(id ?? last)
      if (name === 'callback') state.lastCallback = widget?.options.callback ?? state.lastCallback
      if (widget) draw(widget, name === 'before-interactive-callback')
      return (widget?.options[name] ?? (name === 'callback' ? state.lastCallback : undefined))?.(name === 'callback' ? 'test-token-' + ++tokens : code)
    },
  }
  const answer = (id) => { if (state.passes) setTimeout(() => state.fire('callback', id)) }
  window.turnstile = {
    render(element, options) {
      const id = 'widget-' + ++counts.renders
      const widget = { options, box: element.appendChild(document.createElement('div')) }
      widget.box.className = 'fake-turnstile'
      draw(widget, false)
      state.sizes.push(options.size)
      widgets.set(id, widget)
      answer(id)
      return id
    },
    reset(id) { counts.resets++; draw(widgets.get(id), false); answer(id) },
    remove(id) { counts.removes++; widgets.delete(id) },
  }
})()
`

export class FakeTurnstile {
  mode: TurnstileMode = 'pass'
  /** How many times the page asked for the script. */
  scriptLoads = 0
  private held: Route[] = []

  constructor(private page: Page) {}

  async handle(route: Route) {
    this.scriptLoads++
    if (this.mode === 'blocked') return route.abort('blockedbyclient')
    if (this.mode === 'hanging') {
      this.held.push(route)
      return
    }
    await this.answer(route)
  }

  private answer(route: Route) {
    const body = this.mode === 'empty' ? '' : SCRIPT.replace('PASSES', String(this.mode === 'pass'))
    return route.fulfill({ contentType: 'text/javascript', body })
  }

  /** Lets a hanging script arrive after all. */
  async release(mode: TurnstileMode = 'pass') {
    this.mode = mode
    await Promise.all(this.held.splice(0).map((route) => this.answer(route)))
  }

  /** Calls one of the page's callbacks, as Cloudflare would. */
  async fire(name: TurnstileCallback, code?: string) {
    await this.rendered()
    return this.page.evaluate(([callback, errorCode]) => {
      const fake = (window as unknown as { __turnstile: { fire: (name: string, id?: string, code?: string) => void } }).__turnstile
      fake.fire(callback!, undefined, errorCode)
    }, [name, code])
  }

  /** The script loads while the visitor types, so it may not be there yet. */
  private rendered() {
    return expect.poll(() => this.page.evaluate(() =>
      (window as unknown as { __turnstile?: { counts: TurnstileCounts } }).__turnstile?.counts.renders ?? 0)).toBeGreaterThan(0)
  }

  /** From now on, every new or reset widget passes. */
  passFromNowOn() {
    this.mode = 'pass'
    return this.page.evaluate(() => {
      const fake = (window as unknown as { __turnstile?: { passes: boolean } }).__turnstile
      if (fake) fake.passes = true
    })
  }

  /** The size asked for, one entry for each widget. */
  sizes() {
    return this.page.evaluate(() => (window as unknown as { __turnstile: { sizes: string[] } }).__turnstile.sizes)
  }

  counts() {
    return this.page.evaluate(() =>
      (window as unknown as { __turnstile: { counts: TurnstileCounts } }).__turnstile.counts)
  }
}
