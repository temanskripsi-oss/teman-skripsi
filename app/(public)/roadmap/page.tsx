import type { Metadata } from 'next'
import Link from 'next/link'
import { ROADMAP_BULAN } from '@/components/home/RoadmapSection'
import { waLink, WA_TAMPIL } from '@/lib/produk'
import { CalendarCheck, CheckCircle2, ArrowRight, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contoh Roadmap Skripsi | Teman Skripsi',
  description:
    'Contoh roadmap skripsi tiga bulan: target per minggu dari judul sampai simulasi sidang. Bisa dilihat sebelum kamu mendaftar.',
}

const MINGGUAN: { bulan: string; warna: string; bg: string; minggu: { label: string; target: string; bukti: string }[] }[] = [
  {
    bulan: 'Bulan 1',
    warna: '#2232dd',
    bg: '#eff6ff',
    minggu: [
      { label: 'Minggu 1', target: 'Judul dikunci dan outline disusun', bukti: 'Satu judul final plus outline Bab 1 sampai 3' },
      { label: 'Minggu 2', target: 'Bab 1 ditulis', bukti: 'Draf Bab 1 lengkap dengan rumusan masalah dan tujuan' },
      { label: 'Minggu 3', target: 'Bab 2 ditulis', bukti: 'Kajian teori dan penelitian terdahulu, minimal 10 rujukan' },
      { label: 'Minggu 4', target: 'Bab 3 ditulis dan revisi Bab 1 sampai 2', bukti: 'Metode penelitian jadi, naskah siap diajukan ke dosen' },
    ],
  },
  {
    bulan: 'Bulan 2',
    warna: '#7C6FCD',
    bg: '#f5f3ff',
    minggu: [
      { label: 'Minggu 5', target: 'Instrumen penelitian disusun', bukti: 'Kuesioner atau pedoman wawancara siap pakai' },
      { label: 'Minggu 6', target: 'Instrumen diuji', bukti: 'Uji validitas dan reliabilitas selesai dan dibaca bareng mentor' },
      { label: 'Minggu 7', target: 'Pengambilan data', bukti: 'Data responden terkumpul sesuai jumlah yang direncanakan' },
      { label: 'Minggu 8', target: 'Data diolah', bukti: 'Output SPSS atau SmartPLS keluar dan kamu paham cara membacanya' },
    ],
  },
  {
    bulan: 'Bulan 3',
    warna: '#16a34a',
    bg: '#f0fdf4',
    minggu: [
      { label: 'Minggu 9', target: 'Bab 4 ditulis', bukti: 'Hasil penelitian tertulis, tiap tabel ada penjelasannya' },
      { label: 'Minggu 10', target: 'Bab 5 ditulis', bukti: 'Pembahasan, kesimpulan, dan saran selesai' },
      { label: 'Minggu 11', target: 'Slide sidang disusun', bukti: 'PPT jadi dan durasi presentasi sudah diukur' },
      { label: 'Minggu 12', target: 'Simulasi sidang', bukti: 'Latihan tanya jawab bersama mentor, catatan perbaikan di tangan' },
    ],
  },
]

export default function RoadmapPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden bg-[#eff6ff]">
        <div className="absolute inset-0 grid-bg-light pointer-events-none opacity-60" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20 pointer-events-none bg-[#2232dd]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-2 bg-[#2232dd]/10 border border-[#2232dd]/20 text-[#2232dd] text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <CalendarCheck size={13} />
            Roadmap Skripsi
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mb-5 leading-[1.1] tracking-[-0.02em]">
            Ini barangnya, bisa kamu lihat sebelum bayar
          </h1>
          <p className="text-[#636687] text-lg leading-relaxed max-w-[640px]">
            Di sesi pertama, mentor membuatkan satu dokumen roadmap khusus untukmu: target per minggu sampai hari
            sidang. Di bawah ini contoh utuhnya, versi tiga bulan. Punyamu akan beda isinya, karena disesuaikan dengan
            judul, metode, dan sisa waktu yang kamu punya.
          </p>
        </div>
      </section>

      {/* Ringkasan tiga bulan */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Target besarnya per bulan</h2>
          <p className="text-[#6B6B8A] mb-10 max-w-2xl">
            Tiga baris ini yang dipakai mentor untuk mengukur apakah kamu masih di jalur atau sudah tertinggal.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_BULAN.map((b) => (
              <div key={b.bulan} className="rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="px-7 pt-7 pb-5" style={{ background: b.bg }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: b.warna }}>
                    {b.bulan}
                  </p>
                  <p className="text-[#1E1B4B] text-lg font-bold leading-snug">{b.target}</p>
                </div>
                <ul className="px-7 py-6 flex flex-col gap-3 flex-1 bg-white">
                  {b.rinci.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-[#374151] leading-snug">
                      <span className="flex-none w-1.5 h-1.5 rounded-full mt-2" style={{ background: b.warna }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rincian mingguan */}
      <section className="py-16 px-4 bg-[#f4f8ff] relative">
        <div className="absolute inset-0 grid-bg-light pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Dua belas minggu, satu per satu</h2>
          <p className="text-[#6B6B8A] mb-10 max-w-2xl">
            Tiap minggu ada satu target dan satu hal yang bisa ditunjukkan di akhir minggu. Jadi kalau ada yang
            tertinggal, kelihatan minggu itu juga, bukan dua bulan kemudian.
          </p>

          <div className="flex flex-col gap-8">
            {MINGGUAN.map((b) => (
              <div key={b.bulan}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full" style={{ background: b.bg, color: b.warna }}>
                    {b.bulan}
                  </span>
                  <span className="flex-1 h-px bg-gray-200" />
                </div>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                  {b.minggu.map((m, i) => (
                    <div
                      key={m.label}
                      className={`px-6 py-5 grid sm:grid-cols-[110px_1fr_1fr] gap-2 sm:gap-6 items-start ${i > 0 ? 'border-t border-gray-100' : ''}`}
                    >
                      <p className="text-sm font-bold" style={{ color: b.warna }}>{m.label}</p>
                      <div>
                        <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Target</p>
                        <p className="text-[#1E1B4B] text-sm font-semibold leading-snug">{m.target}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Yang jadi di akhir minggu</p>
                        <p className="text-[#374151] text-sm leading-snug flex items-start gap-2">
                          <CheckCircle2 size={14} className="flex-none mt-0.5" style={{ color: b.warna }} />
                          {m.bukti}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara pakai + batasan */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-[#f4f8ff] rounded-3xl border border-gray-100 p-7">
            <h3 className="text-lg font-bold text-[#1E1B4B] mb-4">Cara roadmap ini dipakai</h3>
            <ul className="flex flex-col gap-3">
              {[
                'Dibuat di sesi pertama bareng mentor, bukan template yang dibagikan rata.',
                'Tiap Senin ada absen progres: yang kelar dicentang, yang tertinggal digeser dengan alasannya.',
                'Kalau tiga hari tidak ada kabar, mentormu yang menyapa duluan.',
                'Kalau dosen lama membalas, roadmap disusun ulang supaya kamu tetap ada kerjaan.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-[#374151] leading-relaxed">
                  <CheckCircle2 size={15} className="flex-none mt-0.5 text-[#16a34a]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#1E1B4B] rounded-3xl p-7 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Info size={16} className="text-white/60" />
              <h3 className="text-lg font-bold">Yang perlu kamu tahu</h3>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Roadmap ini rencana kerja, bukan janji tanggal lulus. Kelulusan ditentukan kampus dan dosen penguji, dan
              itu di luar kendali kita.
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Yang kita pegang: langkahnya jelas, tenggatnya ada, dan ada yang menagih kalau kamu berhenti. Naskahnya
              tetap kamu yang menulis. Mentor mengarahkan, mengoreksi, dan menjelaskan, supaya kamu bisa
              mempertanggungjawabkan isinya waktu sidang.
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              Durasi tiga bulan di atas contoh untuk yang mulai dari nol. Kalau Bab 1 sampai 3 kamu sudah jalan,
              roadmapmu lebih pendek.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#f4f8ff] border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3">Mau roadmap versi judulmu sendiri?</h2>
          <p className="text-[#6B6B8A] mb-8">
            Ceritakan dulu posisimu sekarang lewat WhatsApp {WA_TAMPIL}. Konsultasi awalnya gratis, dan kamu belum
            perlu memutuskan apa pun di situ.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={waLink('Halo, saya mau tanya soal Roadmap Skripsi.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#1faa59] hover:bg-[#188f4a] text-white font-bold px-8 py-4 rounded-2xl transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              Konsultasi skripsi gratis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/#produk"
              className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#1E1B4B] font-bold px-8 py-4 rounded-2xl hover:border-[#2232dd]/30 transition-all cursor-pointer"
            >
              Lihat semua program
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
