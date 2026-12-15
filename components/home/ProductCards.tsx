import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import LogoWa from '@/components/ui/LogoWa'
import { PRODUK, TANGGA_HARGA, waLink } from '@/lib/produk'

export default function ProductCards() {
  const produk = [...PRODUK].sort((a, b) => a.urutan - b.urutan)

  return (
    <section id="produk" className="py-24 px-4 bg-white relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#2232dd]/10 border border-[#2232dd]/20 text-[#2232dd] text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            Program Kami
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1E1B4B] mb-4 leading-tight">
            Pilih program yang<br />
            <span className="text-[#2232dd]">sesuai perjalananmu</span>
          </h2>
          <p className="text-[#6B6B8A] max-w-xl mx-auto text-base">
            Mulai dari satu sesi Rp100.000 sampai pendampingan privat tiga bulan. Kamu bisa mulai dari
            yang paling kecil dulu, lalu naik kalau memang butuh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {produk.map((p) => {
            const featured = Boolean(p.badge)
            return (
              <div
                key={p.slug}
                className={`relative rounded-3xl flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  featured
                    ? 'bg-white shadow-2xl shadow-[#2232dd]/15 ring-2 ring-[#2232dd]'
                    : 'bg-white shadow-lg shadow-black/8 hover:shadow-black/12'
                }`}
              >
                {featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2232dd] text-white text-xs font-bold px-5 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap shadow-lg shadow-[#2232dd]/30">
                    {p.badge}
                  </div>
                )}

                <div className="rounded-t-3xl px-7 pt-8 pb-6" style={{ background: p.warnaBg }}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: p.warna }}>
                    {p.durasi} · {p.sesi}
                  </p>
                  <h3 className="text-2xl font-bold text-[#1E1B4B] leading-tight">{p.nama}</h3>
                  <p className="text-[#6B6B8A] text-sm leading-relaxed mt-2">{p.posisi}</p>
                  <p className="text-[#6B6B8A] text-xs mt-3">{p.media}</p>
                </div>

                <div className="px-7 py-6 flex-1">
                  <p className="text-[#1E1B4B] text-xs font-semibold uppercase tracking-wider mb-4">Yang kamu dapat:</p>
                  <ul className="flex flex-col gap-3">
                    {p.isi.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm leading-snug">
                        <Check size={15} className="flex-shrink-0 mt-0.5" style={{ color: p.warna }} />
                        <span className="text-[#374151]">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-7 pb-7 pt-4 border-t border-gray-100">
                  <div className="flex items-baseline gap-1 mb-4">
                    <p className="text-3xl font-bold text-[#1E1B4B] tracking-tight">{p.hargaTampil}</p>
                    {p.satuan && <p className="text-[#9CA3AF] text-sm">{p.satuan}</p>}
                  </div>
                  <Link
                    href={p.href}
                    className="group flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 hover:gap-3 cursor-pointer hover:opacity-90 hover:shadow-lg"
                    style={{ background: p.warna, color: 'white', boxShadow: `0 4px 14px ${p.warna}30` }}
                  >
                    Pelajari Lebih Lanjut
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Tangga harga */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] leading-tight">
              Nggak harus langsung yang besar
            </h3>
            <p className="text-[#6B6B8A] text-sm mt-3 max-w-lg mx-auto">
              Banyak mahasiswa mulai dari satu sesi dulu, lalu lanjut bulanan setelah tahu cara kerjanya.
              Ini pilihannya dari yang paling ringan.
            </p>
          </div>

          <ol className="flex flex-col gap-3">
            {TANGGA_HARGA.map((t, i) => {
              const isi = (
                <>
                  <span
                    className="flex-none w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{ background: i === 0 ? '#f0fdf4' : '#eff6ff', color: i === 0 ? '#16a34a' : '#2232dd' }}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[#1E1B4B] text-sm font-bold">{t.label}</span>
                    <span className="block text-[#6B6B8A] text-xs mt-0.5">{t.ket}</span>
                  </span>
                  <span className="flex-none text-[#1E1B4B] text-sm font-bold">{t.harga}</span>
                </>
              )
              const kelas =
                'flex items-center gap-4 bg-white border border-gray-100 rounded-2xl px-5 py-4 shadow-sm transition-all duration-200'
              return (
                <li key={t.label} style={{ marginLeft: `${i * 14}px` }}>
                  {t.href ? (
                    <Link href={t.href} className={`${kelas} hover:shadow-md hover:border-[#2232dd]/30 cursor-pointer`}>
                      {isi}
                    </Link>
                  ) : (
                    <a
                      href={waLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${kelas} hover:shadow-md hover:border-[#16a34a]/30 cursor-pointer`}
                    >
                      {isi}
                    </a>
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        <p className="text-center text-[#9CA3AF] text-sm mt-12">
          Belum yakin mau ambil yang mana?{' '}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#1faa59] font-semibold hover:underline cursor-pointer"
          >
            <LogoWa size={14} />
            Konsultasi skripsi gratis
          </a>
        </p>
      </div>
    </section>
  )
}
