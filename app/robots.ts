import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      /* /form adalah alat kerja internal mentor dan mahasiswa, bukan halaman jualan. */
      disallow: '/form',
    },
  }
}
