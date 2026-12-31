/** A first sentence for the contact form, carried by the one link that leads
 *  there. It never appears in the address, and a new tab doesn't get it. */
export const withContactStarter = (path: string, query: Record<string, string>, text: string) =>
  ({ path, query, state: { contactStarter: text } })

/** Reads the sentence once, so Back and reload don't add it again. */
export function takeContactStarter(): string {
  const text = window.history.state?.contactStarter
  if (typeof text !== 'string' || !text) return ''
  // Emptied, not deleted: the router would put a missing key back.
  window.history.replaceState({ ...window.history.state, contactStarter: '' }, '')
  return text
}
