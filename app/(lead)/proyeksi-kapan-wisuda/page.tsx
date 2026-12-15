import type { Metadata } from 'next'
import ProyeksiKuis from '@/components/lead/ProyeksiKuis'

export const metadata: Metadata = {
  title: 'Kapan Kamu Wisuda? | Teman Skripsi',
  description:
    'Jawab 6 pertanyaan singkat, dapet perkiraan bulan sidang dan wisudamu. Cuma 1 menit.',
  robots: { index: false, follow: false, nocache: true },
}

export default function ProyeksiKapanWisudaPage() {
  return <ProyeksiKuis />
}
