import { LOCALES } from '@/i18n'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.com'

  const routes: MetadataRoute.Sitemap = []

  LOCALES.forEach((locale) => {
    // Home
    routes.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    })

    // Service pages
    const servicePages = [
      locale === 'vi' ? 'sua-do-dien-gia-dung' : 'home-appliance-repair',
      locale === 'vi' ? 'noi-that-o-to' : 'car-interior',
      locale === 'vi' ? 'kinh-doanh-chim-cut' : 'quail-business',
    ]

    servicePages.forEach((page) => {
      routes.push({
        url: `${baseUrl}/${locale}/${page}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    })

    // Contact page
    const contactPage = locale === 'vi' ? 'lien-he' : 'contact'
    routes.push({
      url: `${baseUrl}/${locale}/${contactPage}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  })

  return routes
}
