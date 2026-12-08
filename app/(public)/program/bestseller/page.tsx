import type { Metadata } from 'next'
import ProgramPage from '@/components/program/ProgramPage'
import { getProduk } from '@/lib/produk'

const produk = getProduk('bestseller')!

export const metadata: Metadata = {
  title: 'Program Bimbel Bestseller | Teman Skripsi',
  description: 'Pendampingan skripsi bulanan, 4 sesi online per bulan, Rp500.000. Program yang paling banyak dipilih.',
}

export default function BestsellerPage() {
  return (
    <ProgramPage
      produk={produk}
      headline="Pendampingan Bulanan buat Skripsi yang Jalan di Tempat"
      sub="Empat sesi sebulan, satu mentor yang sama, dan roadmap berisi target per minggu. Kalau sebulan belum kelar, bisa lanjut bulan berikutnya dengan harga yang sama."
      trusts={['4 Sesi per Bulan', '1,5 Jam per Sesi', 'Online', 'Bisa Diperpanjang']}
      stats={[
        { display: 'Rp 500rb', label: 'Per Bulan' },
        { value: 4, suffix: ' sesi', label: 'Tiap Bulan' },
        { display: '1,5 jam', label: 'Durasi Sesi' },
        { display: '1 mentor', label: 'Dari Awal sampai Akhir' },
      ]}
      faqs={[
        { q: 'Kalau sebulan belum selesai, gimana?', a: 'Kamu bisa ambil bulan berikutnya dengan harga yang sama, Rp500.000. Banyak yang memang mengambilnya beberapa bulan berturut-turut sampai skripsinya kelar. Tidak ada kewajiban melanjutkan kalau kamu sudah merasa cukup.' },
        { q: 'Sesinya diatur kapan?', a: 'Jadwal disepakati bersama mentor di awal bulan, menyesuaikan jam kuliah dan kesibukanmu. Empat sesi itu biasanya dipakai seminggu sekali, tapi bisa diatur lain kalau kamu sedang dikejar tenggat.' },
        { q: 'Mentornya ganti-ganti nggak?', a: 'Tidak. Satu mentor memegang kamu sepanjang bulan berjalan, jadi dia tahu judulmu, tahu nama dosenmu, dan ingat kamu mentok di mana minggu lalu.' },
        { q: 'Bedanya dengan Bimbel Reguler apa?', a: 'Bimbel Reguler dibayar per sesi dan cocok kalau kamu cuma mentok di satu hal. Bestseller sifatnya pendampingan: ada roadmap, ada target mingguan, dan ada yang menagih kalau kamu berhenti.' },
        { q: 'Bisa offline?', a: 'Paket ini sesinya online. Kalau kamu di Bandar Lampung dan mau tatap muka, ambil Bimbel Reguler offline atau tanyakan dulu lewat WhatsApp.' },
      ]}
    />
  )
}
