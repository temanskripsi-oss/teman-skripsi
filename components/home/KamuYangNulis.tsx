import { GraduationCap } from 'lucide-react'

const BARIS = [
  { ajar: 'Struktur tiap bab', kuasai: 'Menulis babmu sendiri tanpa bingung urutan' },
  { ajar: 'Cara membaca output SPSS', kuasai: 'Menjelaskan hasil penelitianmu sendiri' },
  { ajar: 'Simulasi tanya jawab sidang', kuasai: 'Menjawab penguji dengan tenang' },
]

export default function KamuYangNulis() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#9eff63]/15 border border-[#9eff63]/40 text-[#1E1B4B] text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <GraduationCap size={13} />
            Cara kerja kami
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] leading-tight">
            Kamu yang nulis,<br />
            <span className="text-[#2232dd]">kita yang ngarahin</span>
          </h2>
          <p className="text-[#6B6B8A] max-w-lg mx-auto text-base mt-4">
            Teman Skripsi tidak mengerjakan skripsi untuk dikumpulkan atas namamu. Yang kita kerjakan adalah
            membuat kamu bisa mengerjakannya sendiri.
          </p>
        </div>

        <div className="rounded-3xl border border-gray-100 shadow-sm overflow-hidden bg-white">
          <div className="grid grid-cols-2">
            <div className="px-6 py-4 bg-[#f4f8ff] border-b border-gray-100">
              <p className="text-[#2232dd] text-xs font-bold uppercase tracking-widest">Kami ajarkan</p>
            </div>
            <div className="px-6 py-4 bg-[#f0fdf4] border-b border-gray-100">
              <p className="text-[#16a34a] text-xs font-bold uppercase tracking-widest">Kamu kuasai</p>
            </div>
          </div>
          {BARIS.map((b, i) => (
            <div key={b.ajar} className={`grid grid-cols-2 ${i > 0 ? 'border-t border-gray-100' : ''}`}>
              <div className="px-6 py-5">
                <p className="text-[#1E1B4B] text-sm font-semibold leading-snug">{b.ajar}</p>
              </div>
              <div className="px-6 py-5 border-l border-gray-100">
                <p className="text-[#374151] text-sm leading-snug">{b.kuasai}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#1E1B4B] text-lg font-semibold mt-10 max-w-2xl mx-auto leading-snug">
          Skripsi yang kamu tulis sendiri itu yang paling gampang dipertahankan waktu sidang.
        </p>
      </div>
    </section>
  )
}
