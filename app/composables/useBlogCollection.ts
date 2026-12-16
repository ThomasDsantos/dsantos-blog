export type BlogCollection = 'blog_en' | 'blog_fr'

/** Blog collection matching the active locale (content lives in content/{en,fr}/blog). */
export function useBlogCollection() {
  const { locale } = useI18n()
  return computed<BlogCollection>(() => (locale.value === 'fr'
    ? 'blog_fr'
    : 'blog_en'))
}
