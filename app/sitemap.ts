import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/contact'
import { newsArticles } from '@/lib/news'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/about', '/services', '/doctors', '/news', '/faqs', '/contact', '/privacy', '/terms']
  const news = newsArticles.filter((article) => article.kind !== 'external')
  return [...pages, ...news.map(({ slug }) => `/news/${slug}`)].map((path) => ({ url: SITE_URL + path }))
}
