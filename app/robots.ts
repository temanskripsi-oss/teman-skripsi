import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      /*
       * /form alat kerja internal mentor dan mahasiswa.
       * Dua halaman lead magnet hanya dibuka dari link bio, bukan dari pencarian.
       */
      disallow: ['/form', '/konsultasi-gratis', '/proyeksi-kapan-wisuda'],
    },
  }
}
