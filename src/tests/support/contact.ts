import type { Route } from '@playwright/test'

interface Reply {
  status?: number
  /** Milliseconds before the answer. */
  delay?: number
  /** `drop` breaks the connection, `never` leaves the request open. */
  instead?: 'drop' | 'never'
}

/** Stands in for the contact Worker and keeps what the page sent. */
export class FakeContact {
  readonly requests: URLSearchParams[] = []
  private next: Reply = {}

  reply(next: Reply) {
    this.next = next
  }

  async handle(route: Route) {
    const { status = 200, delay = 0, instead } = this.next
    this.requests.push(new URLSearchParams(route.request().postData() ?? ''))
    if (instead === 'never') return
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay))
    if (instead === 'drop') return route.abort('connectionreset')
    await route.fulfill({
      status,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { ok: status === 200 },
    }).catch(() => {}) // The page may have closed while the reply was waiting.
  }
}
