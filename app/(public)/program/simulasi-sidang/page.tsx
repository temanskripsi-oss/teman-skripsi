import type { Metadata } from 'next'
import ProgramPage from '@/components/program/ProgramPage'
import { getProduk } from '@/lib/produk'

const produk = getProduk('simulasi-sidang')!

export const metadata: Metadata = {
  title: 'Simulasi Sidang | Teman Skripsi',
  description: 'Latihan sidang penuh bersama mentor sebagai penguji. Satu sesi online 1,5 jam, Rp250.000.',
}

export default function SimulasiSidangPage() {
  return (
    <ProgramPage
      produk={produk}
      headline="Latihan Sidang Dulu, Sebelum Sidang Beneran"
      sub="Satu sesi penuh, mentor berperan sebagai penguji. Kamu presentasi, dicecar pertanyaan, lalu dapat catatan bagian mana yang masih rawan."
      trusts={['1 Sesi Online', '1,5 Jam', 'Lembar Penilaian', 'Daftar Pertanyaan Penguji']}
      stats={[
        { display: 'Rp 250rb', label: 'Satu Sesi' },
        { display: '1,5 jam', label: 'Durasi' },
        { display: 'Penuh', label: 'Seperti Sidang Asli' },
        { display: 'Catatan', label: 'Perbaikan Tertulis' },
      ]}
      faqs={[
        { q: 'Kapan waktu terbaik ambil simulasi?', a: 'Idealnya tujuh sampai sepuluh hari sebelum jadwal sidang, supaya masih ada waktu membereskan temuan yang muncul. Kalau tinggal dua hari pun masih berguna, tapi yang bisa diperbaiki jadi terbatas.' },
        { q: 'Pertanyaannya sama dengan sidang asli?', a: 'Tidak ada yang bisa tahu pertanyaan penguji sebenarnya. Yang dipakai mentor adalah pertanyaan yang paling sering muncul untuk jenis penelitian seperti punyamu, plus bagian skripsimu yang paling rawan dipertanyakan.' },
        { q: 'Saya dapat apa setelah sesinya selesai?', a: 'Daftar pertanyaan yang muncul beserta catatan jawabanmu, lembar penilaian per aspek, dan daftar perbaikan yang harus dikerjakan sebelum hari sidang.' },
        { q: 'Boleh ikut lebih dari sekali?', a: 'Boleh. Sebagian mahasiswa mengambil dua kali: satu untuk tahu di mana bolongnya, satu lagi setelah diperbaiki.' },
      ]}
    />
  )
}
