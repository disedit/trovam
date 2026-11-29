/**
 * SEO details of the current page that the layout needs:
 * - locales: languages the page is available in
 * - paginated: whether ?page= shows different content
 */
export const useSeoState = () => useState('seo', () => ({
  locales: LOCALES,
  paginated: false
}))
