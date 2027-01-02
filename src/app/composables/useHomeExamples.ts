// Examples of who might write and what about, not clients. Each pair completes
// the homepage sentence, and names something on the services pages. HomeStreet
// draws one building for each, in this order.
export const HOME_EXAMPLES = [
  { business: 'a roofing company', need: 'scheduling jobs' },
  { business: 'a coffee shop', need: 'online orders' },
  { business: 'a church', need: 'a new website' },
  { business: 'a law office', need: 'sorting email with AI' },
  { business: 'a plumbing shop', need: 'sending invoices' },
  { business: 'a dental office', need: 'connecting our tools' },
  { business: 'a hair salon', need: 'booking appointments' },
  { business: 'a lawn service', need: 'tracking job costs' },
  { business: 'a tax office', need: 'reading receipts with AI' },
  { business: 'a nonprofit', need: 'tracking donations' },
  { business: 'a repair shop', need: 'cutting paperwork' },
  { business: 'a bakery', need: 'weekly sales reports' },
]

/** The example showing in the sentence, shared with the street. HomeHero runs
 *  it. Either one can pause it. */
export function useHomeExamples() {
  return {
    index: useState('home-example', () => 0),
    /** Could be changing: the visitor hasn't started to type. */
    running: useState('home-examples-running', () => false),
    paused: useState('home-examples-paused', () => false),
  }
}
