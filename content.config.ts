import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// i18n uses the `no_prefix` strategy, so both languages are served under /blog/<slug>.
const blogSchema = z.object({
  date: z.string(),
  tags: z.array(z.string()).default([]),
  readingTime: z.number().optional(),
})

export default defineContentConfig({
  collections: {
    blog_en: defineCollection({
      type: 'page',
      source: { include: 'en/blog/**/*.md', prefix: '/blog' },
      schema: blogSchema,
    }),
    blog_fr: defineCollection({
      type: 'page',
      source: { include: 'fr/blog/**/*.md', prefix: '/blog' },
      schema: blogSchema,
    }),
  },
})
