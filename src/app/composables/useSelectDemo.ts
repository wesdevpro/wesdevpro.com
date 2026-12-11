// Opens a workflow on the homepage bench (WorkflowBench.vue) from elsewhere
// on the page: the hero diagram and the hero's changing word. Selection is
// the bench's own `activeDemo` state; focusing the tab scrolls it into view
// (with the navbar offset from styles.css), and keyboard users land on the
// tab list, where arrow keys continue.
export function useSelectDemo() {
  const activeDemo = useState<string>('activeDemo')

  return async function selectDemo(id: string) {
    activeDemo.value = id
    await nextTick()
    document.getElementById(`demo-tab-${id}`)?.focus()
  }
}
