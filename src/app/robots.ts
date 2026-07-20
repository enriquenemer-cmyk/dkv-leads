import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /app y /panel: CRM interno con datos personales · /gracias: lleva el nombre en la URL
      disallow: ['/panel/', '/app/', '/api/', '/gracias'],
    },
    sitemap: 'https://ergopymes.com/sitemap.xml',
    host: 'https://ergopymes.com',
  }
}
