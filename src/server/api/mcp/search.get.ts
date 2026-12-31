export default defineEventHandler(async (event) => {
  const pages = await getAllPages(event)
  const query = (getQuery(event).query as string | undefined) ?? ''

  // The site's own search needs the words on the page, not only its summary.
  const text = await getPageText(event)

  return {
    query,
    results: searchPages(pages, query).map((page) => ({ ...page, text: text[page.path] })),
  }
})
