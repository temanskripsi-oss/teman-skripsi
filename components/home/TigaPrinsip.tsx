import { Clock, PhoneCall, UserCheck } from 'lucide-react'

const PRINSIP = [
  {
    icon: Clock,
    color: '#2232dd',
    bg: '#eff6ff',
    judul: 'Sambil nunggu dosen, kamu tetap jalan',
    isi: 'Dosen pembimbing memegang puluhan mahasiswa, jadi satu putaran revisi bisa makan dua sampai tiga minggu. Koreksi tertulis dari mentor Teman Skripsi datang cepat, tanpa perlu nunggu jadwal bimbingan. Begitu naskahmu dikoreksi, kamu sudah bisa lanjut lagi.',
  },
  {
    icon: PhoneCall,
    color: '#7C6FCD',
    bg: '#f5f3ff',
    judul: 'Kalau kamu ngilang, kita nyariin',
    isi: 'Tiap minggu ada target yang harus kelar, diambil dari roadmap yang dibuat di sesi pertama. Tiap Senin progresmu diabsen. Kalau tiga hari nggak ada kabar, mentornya yang menyapa duluan.',
  },
  {
    icon: UserCheck,
    color: '#16a34a',
    bg: '#f0fdf4',
    judul: 'Satu mentor, dari judul sampai sidang',
    isi: 'Bukan tim yang gantian pegang. Mentormu tahu judulmu, tahu nama dosenmu, dan ingat kamu mentok di mana bulan lalu. Kamu nggak perlu cerita dari nol tiap ketemu.',
  },
]

export default function TigaPrinsip() {
  return (
    <section id="kenapa" className="py-20 px-4 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#2232dd]/10 border border-[#2232dd]/20 text-[#2232dd] text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            Kenapa Teman Skripsi
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] leading-tight">
            Tiga hal yang<br className="sm:hidden" />{' '}
            <span className="text-[#2232dd]">kita pegang</span>
          </h2>
          <p className="text-[#6B6B8A] max-w-lg mx-auto text-base mt-4">
            Bukan janji hasil. Tiga ini soal cara kerja, dan semuanya bisa kamu tagih ke kita.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINSIP.map((p, i) => {
            const Icon = p.icon
            return (
              <div
                key={p.judul}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: p.bg, color: p.color }}
                >
                  <Icon size={22} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: p.color }}>
                  0{i + 1}
                </p>
                <h3 className="text-xl font-bold text-[#1E1B4B] leading-snug mb-3">{p.judul}</h3>
                <p className="text-[#6B6B8A] text-sm leading-relaxed">{p.isi}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
