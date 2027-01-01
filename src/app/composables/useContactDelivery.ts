const TIMEOUT_MS = 20000

/** `blocked` and `refused` mean nothing was emailed. `unknown` means it may have been. */
export type DeliveryOutcome = 'sent' | 'blocked' | 'refused' | 'unknown'

export interface ContactDelivery<Message> {
  message: Message
  outcome: Promise<DeliveryOutcome>
}

/** Outside the page, so a visitor who leaves and comes back while it is still
 *  on its way sees that, and can't send it twice. */
let underway: ContactDelivery<unknown> | null = null

export const deliveryUnderway = <Message>() => underway as ContactDelivery<Message> | null

export function deliver<Message extends Record<string, string>>(endpoint: string, message: Message, token: string) {
  const delivery: ContactDelivery<Message> = { message, outcome: post(endpoint, { ...message, token }) }
  underway = delivery
  delivery.outcome.finally(() => { underway = null })
  return delivery
}

async function post(endpoint: string, fields: Record<string, string>): Promise<DeliveryOutcome> {
  try {
    // Form encoding, because JSON would add a second request to every send.
    const response = await fetch(endpoint, {
      method: 'POST',
      body: new URLSearchParams(fields),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (response.status === 403) return 'blocked'
    // The Worker refuses a message with a 4xx, before emailing anything. A 5xx
    // can also mean that the email went out and the confirmation was lost.
    if (response.status >= 400 && response.status < 500) return 'refused'
    return response.ok ? 'sent' : 'unknown'
  } catch {
    return 'unknown'
  }
}
