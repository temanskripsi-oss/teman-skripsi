/**
 * Enam produk yang dijual Teman Skripsi.
 *
 * Harga dan durasi dikonfirmasi Areza, 8 Desember 2026. Jangan mengarang
 * isi paket di luar yang tercatat di sini: rinciannya ada di
 * web/lib/paket.ts di repo temanskripsi-office.
 */

export const WA_NOMOR = '6289524785477'
export const WA_TAMPIL = '0895 2478 5477'

/** Tautan WhatsApp dengan pesan pembuka yang sudah terisi. */
export function waLink(pesan?: string) {
  const teks = pesan ?? 'Halo, saya mau konsultasi skripsi gratis.'
  return `https://wa.me/${WA_NOMOR}?text=${encodeURIComponent(teks)}`
}

export type Produk = {
  slug: string
  href: string
  nama: string
  /** Satu baris posisi produk, dipakai di kartu dan menu. */
  posisi: string
  harga: number
  /** Harga siap tampil, termasuk kasus dua harga seperti Bimbel Reguler. */
  hargaTampil: string
  /** Keterangan di belakang harga, mis. "per bulan". */
  satuan?: string
  durasi: string
  sesi: string
  media: string
  badge?: string
  /** Urutan tampil di daftar program. */
  urutan: number
  /** Dipakai sebagai aksen kartu dan halaman produk. */
  warna: string
  warnaBg: string
  /** Kalimat "program ini untuk kamu yang ...". */
  untuk: string[]
  /** Fakta paket yang sudah dipastikan. Bukan daftar benefit karangan. */
  isi: string[]
  /** Pesan pembuka WhatsApp khusus produk ini. */
  waPesan: string
}

export const PRODUK: Produk[] = [
  {
    slug: 'bestseller',
    href: '/program/bestseller',
    nama: 'Program Bimbel Bestseller',
    posisi: 'Pendampingan bulanan, paling banyak dipilih',
    harga: 500_000,
    hargaTampil: 'Rp 500.000',
    satuan: 'per bulan',
    durasi: '1 bulan',
    sesi: '4 sesi',
    media: 'Online',
    badge: 'Paling Banyak Dipilih',
    urutan: 1,
    warna: '#2232dd',
    warnaBg: '#eff6ff',
    untuk: [
      'Skripsi kamu jalan di tempat dan butuh orang yang menagih progres',
      'Kamu butuh pendampingan rutin tanpa langsung keluar jutaan',
      'Kamu belum tahu butuh berapa lama, jadi mau bulanan dulu',
    ],
    isi: [
      '4 sesi online dalam 1 bulan, masing-masing 1,5 jam',
      'Roadmap Skripsi dengan target per minggu, dibuat di sesi pertama',
      'Koreksi tertulis atas naskah yang kamu kumpulkan',
      'Satu mentor yang sama sepanjang bulan berjalan',
      'Bisa diperpanjang bulan berikutnya dengan harga yang sama',
    ],
    waPesan: 'Halo, saya mau tanya Program Bimbel Bestseller Rp500.000 per bulan.',
  },
  {
    slug: 'judul-outline',
    href: '/program/judul-outline',
    nama: 'Judul Skripsi & Outline',
    posisi: 'Buat kamu yang belum punya judul',
    harga: 500_000,
    hargaTampil: 'Rp 500.000',
    durasi: '1 bulan',
    sesi: '4 sesi',
    media: 'Online atau offline',
    urutan: 2,
    warna: '#7C6FCD',
    warnaBg: '#f5f3ff',
    untuk: [
      'Kamu belum punya judul sama sekali',
      'Judul kamu ditolak dan belum tahu harus diganti dengan apa',
      'Kamu punya ide tapi bingung mengubahnya jadi judul yang bisa diteliti',
    ],
    isi: [
      '4 sesi dalam 1 bulan, online atau offline, masing-masing 1,5 jam',
      'Pencarian dan penajaman topik sampai jadi judul yang bisa diajukan',
      'Uji kelayakan judul terhadap kriteria yang biasa ditanya dosen',
      'Outline bab yang siap dipakai sebagai kerangka menulis',
    ],
    waPesan: 'Halo, saya mau tanya program Judul Skripsi dan Outline Rp500.000.',
  },
  {
    slug: 'simulasi-sidang',
    href: '/program/simulasi-sidang',
    nama: 'Simulasi Sidang',
    posisi: 'Latihan sidang sebelum hari sidang',
    harga: 250_000,
    hargaTampil: 'Rp 250.000',
    durasi: '1 sesi',
    sesi: '1 sesi',
    media: 'Online',
    urutan: 3,
    warna: '#0f766e',
    warnaBg: '#f0fdfa',
    untuk: [
      'Jadwal sidang kamu sudah keluar dan kamu belum pernah latihan',
      'Kamu gugup menghadapi pertanyaan penguji',
      'Kamu mau tahu bagian mana dari skripsimu yang paling rawan ditanya',
    ],
    isi: [
      '1 sesi online 1,5 jam dengan mentor sebagai penguji',
      'Presentasi penuh seperti sidang sebenarnya',
      'Daftar pertanyaan yang muncul beserta catatan jawabanmu',
      'Lembar penilaian dan catatan perbaikan yang bisa kamu bawa pulang',
    ],
    waPesan: 'Halo, saya mau tanya Simulasi Sidang Rp250.000.',
  },
  {
    slug: 'reguler',
    href: '/program/reguler',
    nama: 'Bimbel Reguler',
    posisi: 'Bayar per sesi, pintu masuk termurah',
    harga: 100_000,
    hargaTampil: 'Rp 100.000',
    satuan: 'per sesi online',
    durasi: '1 sesi',
    sesi: '1 sesi 1,5 jam',
    media: 'Online Rp 100.000 · Offline Rp 250.000',
    urutan: 4,
    warna: '#16a34a',
    warnaBg: '#f0fdf4',
    untuk: [
      'Kamu cuma mentok di satu hal dan butuh dibereskan sekali duduk',
      'Kamu mau mencoba dulu sebelum ambil program bulanan',
      'Kamu butuh bantuan mendadak menjelang bimbingan dengan dosen',
    ],
    isi: [
      '1 sesi 1,5 jam bersama mentor',
      'Online Rp 100.000, offline di Bandar Lampung Rp 250.000',
      'Topiknya kamu yang tentukan, dibahas sampai sesi habis',
      'Bisa diambil berapa kali pun sesuai kebutuhan',
    ],
    waPesan: 'Halo, saya mau tanya Bimbel Reguler per sesi.',
  },
  {
    slug: 'sempro',
    href: '/mentoring-sempro',
    nama: 'Seminar Proposal',
    posisi: 'Privat penuh sampai seminar proposal',
    harga: 1_500_000,
    hargaTampil: 'Rp 1.500.000',
    durasi: '3 bulan',
    sesi: '6 sesi',
    media: 'Online atau offline',
    urutan: 5,
    warna: '#534bc0',
    warnaBg: '#f3f1ff',
    untuk: [
      'Kamu mau dikawal penuh dari judul sampai seminar proposal',
      'Kamu butuh jadwal yang panjang dan tidak mau buru-buru',
      'Kamu ingin satu mentor yang memegang kasusmu sampai sempro lewat',
    ],
    isi: [
      '6 sesi privat dalam 3 bulan, online atau offline',
      'Roadmap Skripsi sampai hari seminar proposal',
      'Koreksi tertulis untuk tiap naskah yang kamu kumpulkan',
      'Persiapan dan simulasi seminar proposal',
    ],
    waPesan: 'Halo, saya mau tanya paket Seminar Proposal Rp1.500.000.',
  },
  {
    slug: 'sidang-akhir',
    href: '/mentoring-penelitian',
    nama: 'Sidang Akhir Skripsi',
    posisi: 'Privat penuh sampai sidang akhir',
    harga: 1_750_000,
    hargaTampil: 'Rp 1.750.000',
    durasi: '3 bulan',
    sesi: '6 sesi',
    media: 'Online atau offline',
    urutan: 6,
    warna: '#383898',
    warnaBg: '#eef0fb',
    untuk: [
      'Proposal kamu sudah lewat dan sekarang masuk penelitian',
      'Kamu butuh pendampingan olah data sampai Bab 4 dan 5',
      'Kamu mau dikawal sampai hari sidang akhir',
    ],
    isi: [
      '6 sesi privat dalam 3 bulan, online atau offline',
      'Pendampingan pengumpulan dan pengolahan data',
      'Koreksi tertulis untuk Bab 4 dan Bab 5',
      'Simulasi sidang sebelum hari sidang akhir',
    ],
    waPesan: 'Halo, saya mau tanya paket Sidang Akhir Skripsi Rp1.750.000.',
  },
]

export function getProduk(slug: string) {
  return PRODUK.find((p) => p.slug === slug)
}

/** Urutan tangga harga di homepage, dari pintu masuk termurah. */
export const TANGGA_HARGA = [
  { label: 'Konsultasi gratis', harga: 'Gratis', ket: 'Tanya dulu lewat WhatsApp, tidak dipungut biaya', href: null },
  { label: 'Bimbel Reguler', harga: 'Rp 100.000', ket: 'Per sesi online, 1,5 jam', href: '/program/reguler' },
  { label: 'Program Bimbel Bestseller', harga: 'Rp 500.000', ket: 'Per bulan, 4 sesi online', href: '/program/bestseller' },
  { label: 'Simulasi Sidang', harga: 'Rp 250.000', ket: 'Satu sesi menjelang sidang', href: '/program/simulasi-sidang' },
  { label: 'Paket privat penuh', harga: 'Rp 1.500.000', ket: 'Sempro atau Sidang Akhir, 3 bulan', href: '/mentoring-sempro' },
]
