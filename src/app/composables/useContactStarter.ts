/** A first sentence for the contact form, left by the calculator. Kept in
 *  memory so the visitor's numbers never appear in a page address. */
export function useContactStarter() {
  return useState('contact-starter', () => '')
}
