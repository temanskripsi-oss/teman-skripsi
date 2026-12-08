import type { Metadata } from 'next'
import Link from 'next/link'
import { PRODUK, waLink, WA_TAMPIL } from '@/lib/produk'
import { ROADMAP_BULAN } from '@/components/home/RoadmapSection'
import { ShieldCheck, PenLine, GraduationCap, Phone, MapPin, CheckCircle2, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Untuk Bapak/Ibu Orang Tua | Teman Skripsi',
  description:
    'Penjelasan ringkas untuk orang tua: apa itu Teman Skripsi, bagaimana cara pendampingannya, berapa biayanya, dan nomor yang bisa dihubungi.',
}

const KEKHAWATIRAN = [
  {
    icon: PenLine,
    judul: 'Skripsinya ditulis sendiri oleh anak Bapak/Ibu',
    isi: 'Kami tidak menuliskan skripsi siapa pun. Mentor menjelaskan struktur setiap bab, memeriksa naskah, dan memberi catatan perbaikan. Yang mengetik dan yang bertanggung jawab atas isinya tetap anak Bapak/Ibu, karena dialah yang akan mempertahankannya di depan dosen penguji.',
  },
  {
    icon: ShieldCheck,
    judul: 'Ada catatan tertulis di setiap tahap',
    isi: 'Setiap naskah yang dikirim ke mentor kembali dengan koreksi tertulis. Catatan itu tersimpan, jadi kemajuan anak Bapak/Ibu dapat diperiksa kapan saja, bukan hanya dari ceritanya.',
  },
  {
    icon: GraduationCap,
    judul: 'Kami tidak menjanjikan kelulusan',
    isi: 'Keputusan lulus ada pada kampus dan dosen penguji, dan itu di luar kendali kami. Yang kami sediakan adalah pendampingan yang terjadwal: ada target mingguan, ada yang memeriksa, dan ada yang menegur bila anak Bapak/Ibu berhenti mengerjakan.',
  },
]

const LAPORAN = {
  bulan: 'Contoh laporan bulan pertama',
  target: 'Bab 1 sampai Bab 3 selesai dan siap diajukan ke dosen pembimbing',
  selesai: [
    'Judul dikunci dan outline tiga bab disusun',
    'Bab 1 ditulis, dikoreksi mentor, dan direvisi',
    'Bab 2 ditulis dengan sepuluh rujukan utama',
    'Bab 3 ditulis, metode penelitian ditetapkan',
  ],
  berikutnya: [
    'Menyusun dan menguji instrumen penelitian',
    'Mengambil data di lapangan',
    'Mengolah data bersama mentor',
  ],
  catatan:
    'Kehadiran empat dari empat sesi. Tidak ada keterlambatan pengumpulan naskah. Perlu perhatian pada penulisan daftar pustaka.',
}

export default function UntukOrangTuaPage() {
  const utama = PRODUK.filter((p) => ['bestseller', 'sempro', 'sidang-akhir'].includes(p.slug))

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden bg-[#f5f3ff]">
        <div className="absolute inset-0 grid-bg-light pointer-events-none opacity-60" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20 pointer-events-none bg-[#7C6FCD]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest border bg-[#7C6FCD]/10 text-[#7C6FCD] border-[#7C6FCD]/30">
            Untuk Orang Tua
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mb-5 leading-[1.15] tracking-[-0.02em]">
            Penjelasan singkat tentang pendampingan skripsi ini
          </h1>
          <p className="text-[#636687] text-lg leading-relaxed max-w-[660px]">
            Halaman ini kami siapkan untuk Bapak/Ibu yang ingin tahu ke mana biaya pendampingan dipakai dan apa yang
            dikerjakan bersama anak Bapak/Ibu. Isinya ringkas: apa itu Teman Skripsi, bagaimana cara kerjanya, berapa
            biayanya, siapa yang mendampingi, dan nomor yang bisa dihubungi.
          </p>
        </div>
      </section>

      {/* Apa itu */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-5">Apa itu Teman Skripsi</h2>
          <div className="flex flex-col gap-4 text-[#374151] leading-relaxed">
            <p>
              Teman Skripsi adalah layanan bimbingan belajar untuk mahasiswa tingkat akhir yang sedang mengerjakan
              skripsi. Kami berdiri di Bandar Lampung dan sampai hari ini telah mendampingi lebih dari 1.200 mahasiswa
              hingga selesai.
            </p>
            <p>
              Kedudukan kami bukan menggantikan dosen pembimbing, melainkan menemani mahasiswa di sela-sela jadwal
              bimbingan kampus. Satu dosen pembimbing biasanya memegang puluhan mahasiswa, sehingga menunggu jadwal
              bimbingan bisa memakan waktu berminggu-minggu. Di masa menunggu itulah anak Bapak/Ibu tetap memiliki
              target dan tetap bekerja.
            </p>
          </div>
        </div>
      </section>

      {/* Tiga kekhawatiran */}
      <section className="py-16 px-4 bg-[#f4f8ff] relative">
        <div className="absolute inset-0 grid-bg-light pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Tiga hal yang biasanya ditanyakan lebih dulu</h2>
          <p className="text-[#6B6B8A] mb-10 max-w-2xl">
            Kami sebutkan di awal supaya Bapak/Ibu tidak perlu menduga-duga.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KEKHAWATIRAN.map((k) => {
              const Icon = k.icon
              return (
                <div key={k.judul} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 flex flex-col">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-[#f5f3ff] text-[#7C6FCD]">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-[#1E1B4B] mb-3 leading-snug">{k.judul}</h3>
                  <p className="text-[#374151] text-sm leading-relaxed">{k.isi}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cara kerja */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Bagaimana pendampingannya berjalan</h2>
          <p className="text-[#6B6B8A] mb-10 max-w-2xl">
            Pada sesi pertama, mentor menyusun satu dokumen rencana kerja bersama anak Bapak/Ibu. Isinya target per
            minggu sampai hari sidang. Berikut ringkasan target per bulannya.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {ROADMAP_BULAN.map((b) => (
              <div key={b.bulan} className="rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 pt-6 pb-4" style={{ background: b.bg }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: b.warna }}>{b.bulan}</p>
                  <p className="text-[#1E1B4B] text-base font-bold leading-snug">{b.target}</p>
                </div>
                <ul className="px-6 py-5 flex flex-col gap-2.5 bg-white">
                  {b.rinci.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm text-[#374151] leading-snug">
                      <span className="flex-none w-1.5 h-1.5 rounded-full mt-2" style={{ background: b.warna }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-[#f4f8ff] border border-gray-100 rounded-2xl px-6 py-5">
            <p className="text-[#374151] text-sm leading-relaxed">
              Rencana kerja di atas adalah contoh untuk mahasiswa yang mulai dari awal. Lamanya menyesuaikan posisi
              anak Bapak/Ibu saat mendaftar. Rencana ini juga bukan janji tanggal kelulusan, karena jadwal seminar dan
              sidang ditentukan oleh kampus.{' '}
              <Link href="/roadmap" className="text-[#2232dd] font-semibold hover:underline">
                Contoh lengkap per minggu dapat dilihat di sini.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Contoh laporan bulanan */}
      <section className="py-16 px-4 bg-[#1E1B4B] relative overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={16} className="text-white/50" />
            <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">Laporan Progres Bulanan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Setiap bulan ada satu halaman laporan</h2>
          <p className="text-white/60 mb-8 max-w-2xl leading-relaxed">
            Isinya tiga hal: target bulan ini, yang sudah selesai, dan yang dikerjakan bulan depan. Halaman ini boleh
            diminta anak Bapak/Ibu untuk ditunjukkan kepada Bapak/Ibu. Berikut contohnya.
          </p>

          <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-xl">
            <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">{LAPORAN.bulan}</p>
            <p className="text-[#1E1B4B] text-lg font-bold leading-snug mb-7">{LAPORAN.target}</p>

            <div className="grid sm:grid-cols-2 gap-7">
              <div>
                <p className="text-sm font-bold text-[#1E1B4B] mb-3">Yang sudah selesai</p>
                <ul className="flex flex-col gap-2.5">
                  {LAPORAN.selesai.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm text-[#374151] leading-snug">
                      <CheckCircle2 size={14} className="flex-none mt-0.5 text-[#16a34a]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E1B4B] mb-3">Dikerjakan bulan depan</p>
                <ul className="flex flex-col gap-2.5">
                  {LAPORAN.berikutnya.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm text-[#374151] leading-snug">
                      <span className="flex-none w-1.5 h-1.5 rounded-full mt-2 bg-[#2232dd]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-gray-100">
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">Catatan mentor</p>
              <p className="text-[#374151] text-sm leading-relaxed">{LAPORAN.catatan}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Biaya */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Biaya pendampingan</h2>
          <p className="text-[#6B6B8A] mb-10 max-w-2xl">
            Tiga pilihan yang paling banyak diambil. Tidak ada biaya pendaftaran dan tidak ada potongan tersembunyi.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {utama.map((p) => (
              <div key={p.slug} className="rounded-3xl border border-gray-100 shadow-sm p-7 flex flex-col">
                <p className="text-base font-bold text-[#1E1B4B] mb-1 leading-snug">{p.nama}</p>
                <p className="text-[#9CA3AF] text-xs mb-5">
                  {p.durasi} · {p.sesi}
                </p>
                <p className="text-2xl font-extrabold tracking-tight mb-1" style={{ color: p.warna }}>
                  {p.hargaTampil}
                </p>
                <p className="text-[#9CA3AF] text-xs mb-6">{p.satuan}</p>
                <Link
                  href={p.href}
                  className="mt-auto inline-flex items-center justify-center gap-2 border border-gray-200 text-[#1E1B4B] text-sm font-bold px-5 py-3 rounded-xl hover:border-[#2232dd]/30 transition-all cursor-pointer"
                >
                  Lihat rinciannya
                </Link>
              </div>
            ))}
          </div>
          <p className="text-[#6B6B8A] text-sm mt-6">
            Pilihan lain, termasuk bimbingan per sesi mulai Rp100.000, dapat dilihat di{' '}
            <Link href="/#produk" className="text-[#2232dd] font-semibold hover:underline">
              daftar program
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Mentor & kontak */}
      <section className="py-16 px-4 bg-[#f4f8ff] relative border-t border-gray-100">
        <div className="absolute inset-0 grid-bg-light pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-[#1E1B4B] mb-4">Siapa yang mendampingi</h2>
            <p className="text-[#374151] text-sm leading-relaxed mb-4">
              Pendampingan dipegang oleh satu mentor dari awal sampai akhir program, bukan tim yang bergantian. Mentor
              yang akan mendampingi anak Bapak/Ibu diperkenalkan sebelum sesi pertama dimulai, lengkap dengan latar
              belakang keilmuan dan pengalamannya.
            </p>
            <p className="text-[#374151] text-sm leading-relaxed">
              Salah satu mentor dan pendiri Teman Skripsi, Gelar Rista, aktif di kegiatan akademik, termasuk sebagai
              narasumber pada program kerja sama Universitas Lampung dengan UiTM Malaysia pada Juni 2026.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-[#1E1B4B] mb-5">Nomor yang bisa dihubungi</h2>
            <div className="flex items-start gap-3 mb-5">
              <span className="w-10 h-10 rounded-xl bg-[#1faa59]/10 text-[#1faa59] flex items-center justify-center flex-none">
                <Phone size={17} />
              </span>
              <div>
                <p className="text-xs text-[#9CA3AF] mb-0.5">WhatsApp dan telepon</p>
                <p className="text-[#1E1B4B] font-bold">{WA_TAMPIL}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 mb-6">
              <span className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#2232dd] flex items-center justify-center flex-none">
                <MapPin size={17} />
              </span>
              <div>
                <p className="text-xs text-[#9CA3AF] mb-0.5">Area layanan</p>
                <p className="text-[#374151] text-sm leading-snug">
                  Tatap muka di Bandar Lampung dan sekitarnya. Pendampingan daring untuk mahasiswa di luar Lampung.
                </p>
              </div>
            </div>
            <a
              href={waLink('Selamat siang, saya orang tua mahasiswa. Saya ingin bertanya mengenai pendampingan skripsi di Teman Skripsi.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#1faa59] hover:bg-[#188f4a] text-white font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              Hubungi lewat WhatsApp
            </a>
            <p className="text-[#9CA3AF] text-xs mt-3 text-center">
              Bapak/Ibu dapat bertanya lebih dahulu tanpa biaya dan tanpa keharusan mendaftar.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
