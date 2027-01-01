/** What the visitor typed in the homepage's two blanks. In memory only: a
 *  reload clears it, and it never appears in the address. */
export const useHomeSentence = () => useState('home-sentence', () => ({ business: '', need: '' }))

/** An answer that is already a sentence about the visitor stays as it is. The
 *  colon lets any other answer follow: "quotes", "our website is broken". */
const WHOLE = /^(?:we|i|our business|my business)\b/i

function part(text: string, stem: string) {
  const words = text.trim().replace(/[\s.,;:!?]+$/, '')
  if (!/[\p{L}\p{N}]/u.test(words)) return ''
  return WHOLE.test(words) ? `${words.charAt(0).toUpperCase()}${words.slice(1)}.` : `${stem} ${words}.`
}

export function homeSentence({ business, need }: { business: string; need: string }): string {
  return [part(business, 'Our business is'), part(need, 'We need help with:')].filter(Boolean).join(' ')
}
