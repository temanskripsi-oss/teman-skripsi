import Link from 'next/link'
import { ArrowRight, CalendarCheck } from 'lucide-react'

export const ROADMAP_BULAN = [
  {
    bulan: 'Bulan 1',
    warna: '#2232dd',
    bg: '#eff6ff',
    target: 'Bab 1 sampai 3 kelar dan siap diajukan ke dosen',
    rinci: ['Judul dikunci dan outline jadi', 'Bab 1 ditulis dan dikoreksi', 'Bab 2 dan Bab 3 menyusul, lengkap dengan metode'],
  },
  {
    bulan: 'Bulan 2',
    warna: '#7C6FCD',
    bg: '#f5f3ff',
    target: 'Instrumen jadi, data terkumpul, data diolah',
    rinci: ['Instrumen penelitian disusun dan diuji', 'Pengambilan data di lapangan', 'Data diolah dan hasilnya dibaca bareng mentor'],
  },
  {
    bulan: 'Bulan 3',
    warna: '#16a34a',
    bg: '#f0fdf4',
    target: 'Bab 4 sampai 5 kelar, PPT jadi, simulasi sidang lewat',
    rinci: ['Bab 4 dan Bab 5 ditulis dan dikoreksi', 'Slide sidang disusun dan diukur durasinya', 'Simulasi sidang bersama mentor'],
  },
]

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 px-4 bg-[#f4f8ff] relative scroll-mt-24">
      <div className="absolute inset-0 grid-bg-light pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-[#2232dd]/10 border border-[#2232dd]/20 text-[#2232dd] text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <CalendarCheck size={13} />
            Roadmap Skripsi
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] leading-tight">
            Kamu tahu minggu ini<br />
            <span className="text-[#2232dd]">harus ngerjain apa</span>
          </h2>
          <p className="text-[#6B6B8A] max-w-xl mx-auto text-base mt-4">
            Di sesi pertama, mentor membuatkan satu dokumen roadmap untuk kamu: target per minggu sampai hari
            sidang. Jadi tiap buka laptop, kamu nggak bingung lagi mau mulai dari mana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROADMAP_BULAN.map((b) => (
            <div key={b.bulan} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="px-7 pt-7 pb-5" style={{ background: b.bg }}>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: b.warna }}>
                  {b.bulan}
                </p>
                <p className="text-[#1E1B4B] text-lg font-bold leading-snug">{b.target}</p>
              </div>
              <ul className="px-7 py-6 flex flex-col gap-3 flex-1">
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

        <div className="mt-10 bg-white border border-gray-100 rounded-3xl px-7 py-6 shadow-sm max-w-3xl mx-auto">
          <p className="text-[#374151] text-sm leading-relaxed">
            Roadmap ini rencana kerja, bukan janji tanggal lulus. Kelulusan ditentukan kampus dan dosen penguji.
            Yang kita pegang adalah langkahnya jelas, tenggatnya ada, dan ada yang menagih kalau kamu berhenti.
          </p>
          <Link
            href="/roadmap"
            className="group inline-flex items-center gap-2 mt-4 text-[#2232dd] text-sm font-bold hover:gap-3 transition-all cursor-pointer"
          >
            Lihat contoh roadmap lengkapnya
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
