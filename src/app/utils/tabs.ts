// WAI-ARIA tabs pattern: the index the key moves focus to, or null when the
// key is not a tab key. `bothAxes` lets Up and Down move as well, for a tab
// list that is vertical on some screens.
export function tabKeyTarget(key: string, index: number, count: number, bothAxes = false): number | null {
  const last = count - 1
  if (key === 'ArrowRight' || (bothAxes && key === 'ArrowDown')) return index === last ? 0 : index + 1
  if (key === 'ArrowLeft' || (bothAxes && key === 'ArrowUp')) return index === 0 ? last : index - 1
  if (key === 'Home') return 0
  if (key === 'End') return last
  return null
}
