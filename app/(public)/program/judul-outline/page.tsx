import type { Metadata } from 'next'
import ProgramPage from '@/components/program/ProgramPage'
import { getProduk } from '@/lib/produk'

const produk = getProduk('judul-outline')!

export const metadata: Metadata = {
  title: 'Judul Skripsi & Outline | Teman Skripsi',
  description: 'Dari belum punya judul sampai judul siap diajukan dan outline bab jadi. 4 sesi dalam 1 bulan, Rp500.000.',
}

export default function JudulOutlinePage() {
  return (
    <ProgramPage
      produk={produk}
      headline="Dari Belum Punya Judul sampai Outline Bab Jadi"
      sub="Buat kamu yang masih di titik nol, atau yang judulnya sudah ditolak dan belum tahu harus diganti dengan apa. Empat sesi untuk mengunci judul dan menyiapkan kerangka babnya."
      trusts={['4 Sesi dalam 1 Bulan', 'Online atau Offline', 'Uji Kelayakan Judul', 'Outline Bab']}
      stats={[
        { display: 'Rp 500rb', label: 'Sekali Bayar' },
        { value: 4, suffix: ' sesi', label: 'Dalam 1 Bulan' },
        { display: 'Judul', label: 'Siap Diajukan' },
        { display: 'Outline', label: 'Kerangka Bab' },
      ]}
      faqs={[
        { q: 'Saya benar-benar belum punya ide apa pun, bisa ikut?', a: 'Justru itu titik mulai yang paling sering kami tangani. Sesi pertama dipakai untuk menggali minat, mata kuliah yang kamu kuasai, dan data yang realistis bisa kamu akses. Dari situ topiknya dipersempit jadi judul.' },
        { q: 'Judul saya nanti pasti diterima dosen?', a: 'Tidak ada yang bisa menjanjikan itu, karena yang menyetujui judul adalah dosen pembimbing dan ketentuan prodimu. Yang kita kerjakan adalah menguji judulmu dulu terhadap kriteria yang biasa ditanyakan dosen, supaya kamu tidak mengajukan sesuatu yang jelas akan dipertanyakan.' },
        { q: 'Kalau judulnya ditolak di tengah program?', a: 'Sesi sisanya dipakai untuk memperbaiki atau menyiapkan alternatif. Itu bagian normal dari prosesnya, dan mentor sudah menyiapkan judul cadangan sejak awal.' },
        { q: 'Setelah program ini selesai, lanjutnya ke mana?', a: 'Banyak yang lanjut ke Program Bimbel Bestseller untuk menulis babnya, atau ke paket privat Seminar Proposal kalau mau dikawal penuh sampai sempro.' },
      ]}
    />
  )
}
