import type { Metadata } from 'next'
import KonsulGratisForm from '@/components/konsul/KonsulGratisForm'

export const metadata: Metadata = {
  title: 'Daftar Konsultasi Gratis | Teman Skripsi',
  description: 'Bingung mulai skripsi dari mana? Daftar sesi konsultasi gratis bareng mentor Teman Skripsi.',
}

export default function KonsulGratisPage() {
  return <KonsulGratisForm />
}
