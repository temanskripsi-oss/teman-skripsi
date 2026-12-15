import type { Metadata } from 'next'
import KonsultasiForm from '@/components/lead/KonsultasiForm'

export const metadata: Metadata = {
  title: 'Konsultasi Skripsi Gratis 60 Menit | Teman Skripsi',
  description:
    'Daftar sesi Zoom 60 menit bareng mentor Teman Skripsi. Gratis, bebas tanya apa aja soal skripsimu.',
  robots: { index: false, follow: false, nocache: true },
}

export default function KonsultasiGratisPage() {
  return <KonsultasiForm />
}
