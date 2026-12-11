import type { MetadataRoute } from 'next'
import { PRODUCTS } from '@/data/products'
import { COLLECTIONS } from '@/data/collections'
import { BLOG_POSTS } from '@/data/blog'
import { SITE_URL } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, lastModified: Date = now) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  })
  return [
    page('', 1),
    page('/products', 0.9),
    ...PRODUCTS.map((p) => page(`/products/${p.slug}`, 0.8)),
    page('/collections', 0.7),
    ...COLLECTIONS.map((c) => page(`/collections/${c.slug}`, 0.7)),
    page('/about', 0.6),
    page('/blog', 0.6),
    ...BLOG_POSTS.map((b) => page(`/blog/${b.slug}`, 0.6, new Date(b.publishedAt))),
    page('/contact', 0.6),
  ]
}
