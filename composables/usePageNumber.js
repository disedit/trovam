/** Current page in paginated lists, from the ?page= query */
export const usePageNumber = () => {
  const route = useRoute()

  return computed(() => {
    const page = Number(route.query.page)
    return Number.isInteger(page) && page > 1 ? page : 1
  })
}
