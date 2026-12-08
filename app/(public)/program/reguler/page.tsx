import type { Metadata } from 'next'
import ProgramPage from '@/components/program/ProgramPage'
import { getProduk } from '@/lib/produk'

const produk = getProduk('reguler')!

export const metadata: Metadata = {
  title: 'Bimbel Reguler per Sesi | Teman Skripsi',
  description: 'Satu sesi 1,5 jam bersama mentor. Online Rp100.000, offline di Bandar Lampung Rp250.000.',
}

export default function RegulerPage() {
  return (
    <ProgramPage
      produk={produk}
      headline="Satu Sesi, Satu Masalah, Selesai"
      sub="Buat kamu yang cuma mentok di satu hal dan butuh dibereskan sekali duduk. Bayar per sesi, tanpa paket, tanpa ikatan bulanan."
      trusts={['Mulai Rp 100.000', '1,5 Jam per Sesi', 'Online atau Offline', 'Tanpa Ikatan']}
      stats={[
        { display: 'Rp 100rb', label: 'Per Sesi Online' },
        { display: 'Rp 250rb', label: 'Per Sesi Offline' },
        { display: '1,5 jam', label: 'Durasi Sesi' },
        { display: 'Bebas', label: 'Ambil Berapa Kali Pun' },
      ]}
      faqs={[
        { q: 'Satu sesi cukup nggak buat masalah saya?', a: 'Tergantung masalahnya. Satu sesi cukup untuk hal yang spesifik: membaca output SPSS, membereskan rumusan masalah, atau menyiapkan jawaban sebelum bimbingan dengan dosen. Kalau yang kamu butuh pendampingan menyeluruh, Program Bimbel Bestseller lebih masuk akal secara biaya.' },
        { q: 'Offline-nya di mana?', a: 'Di Bandar Lampung, lokasinya disepakati bersama mentor. Biayanya Rp250.000 per sesi.' },
        { q: 'Bisa ambil beberapa sesi sekaligus?', a: 'Bisa, ambil sebanyak yang kamu butuh. Tapi kalau sudah lebih dari empat sesi sebulan, Program Bimbel Bestseller biasanya lebih murah untuk jumlah sesi yang sama.' },
        { q: 'Materinya ditentukan siapa?', a: 'Kamu. Bilang di awal mau membahas apa, dan sesi itu dipakai untuk itu sampai waktunya habis.' },
      ]}
    />
  )
}
