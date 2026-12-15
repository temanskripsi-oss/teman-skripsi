import HeroProgram from '@/components/program/HeroProgram'
import QuickStats, { type Stat } from '@/components/program/QuickStats'
import StickyNavTabs from '@/components/program/StickyNavTabs'
import StickyPricingCard from '@/components/program/StickyPricingCard'
import FAQ from '@/components/product/FAQ'
import { ArrowRight, Check, Clock, Users, Video } from 'lucide-react'
import LogoWa from '@/components/ui/LogoWa'
import type { Produk } from '@/lib/produk'
import { waLink } from '@/lib/produk'

type Props = {
  produk: Produk
  headline: string
  sub: string
  trusts: string[]
  stats: Stat[]
  faqs: { q: string; a: string }[]
  photo?: string
  /**
   * Tautan pendaftaran. Kosongkan untuk produk yang pendaftarannya lewat
   * WhatsApp dulu supaya jadwal sesinya bisa dicocokkan.
   */
  paymentLink?: string
}

export default function ProgramPage({ produk, headline, sub, trusts, stats, faqs, photo, paymentLink }: Props) {
  const tautanDaftar = paymentLink ?? waLink(produk.waPesan)
  const labelDaftar = paymentLink ? 'Daftar Sekarang' : 'Tanya lewat WhatsApp'

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'isi', label: 'Yang kamu dapat' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <div className="bg-white">
      <HeroProgram
        badge={`${produk.durasi} · ${produk.sesi}`}
        breadcrumb={produk.nama}
        headline={headline}
        sub={sub}
        price={produk.hargaTampil}
        priceNote={produk.satuan}
        paymentLink={tautanDaftar}
        trusts={trusts}
        accentColor={produk.warna}
        lightBg={produk.warnaBg}
        photo={photo}
      />

      <QuickStats stats={stats} />

      <StickyNavTabs tabs={tabs} accentColor={produk.warna} />

      <section className="py-16 px-4 bg-[#f4f8ff]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_320px] gap-10">
          <div className="flex flex-col gap-16">
            <div id="overview" className="scroll-mt-32">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B]">Program ini untuk kamu yang</h2>
              </div>
              <div className="flex flex-col gap-3">
                {produk.untuk.map((u) => (
                  <div key={u} className="bg-white border border-gray-100 rounded-2xl px-5 py-4 flex items-start gap-3 shadow-sm">
                    <span
                      className="flex-none w-6 h-6 rounded-lg flex items-center justify-center mt-0.5"
                      style={{ background: `${produk.warna}1a`, color: produk.warna }}
                    >
                      <Check size={14} />
                    </span>
                    <p className="text-[#374151] text-sm leading-relaxed">{u}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="isi" className="scroll-mt-32">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B]">Yang kamu dapat</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {produk.isi.map((i) => (
                  <div key={i} className="bg-white border border-gray-100 rounded-xl px-4 py-4 flex items-start gap-3 shadow-sm">
                    <Check size={15} className="flex-shrink-0 mt-0.5" style={{ color: produk.warna }} />
                    <p className="text-[#374151] text-sm leading-snug">{i}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-white border border-gray-100 rounded-xl px-5 py-4">
                <p className="text-[#6B6B8A] text-sm leading-relaxed">
                  Kelulusan ditentukan kampus dan dosen pengujimu, jadi tidak ada pihak di luar kampus yang bisa
                  menjanjikannya. Yang kita pegang adalah pendampingan sampai paketmu selesai, koreksi tertulis
                  yang cepat, dan target kerja yang jelas tiap minggu.
                </p>
              </div>
            </div>

            <div id="faq" className="scroll-mt-32">
              <FAQ items={faqs} embedded />
            </div>
          </div>

          <div className="hidden lg:block">
            <StickyPricingCard
              icon={Users}
              name={produk.nama}
              price={produk.hargaTampil}
              paymentLink={tautanDaftar}
              accentColor={produk.warna}
              trustCount="1.200+"
              trustNames={['Alumni', 'Teman', 'Skripsi']}
              facts={[
                { icon: Video, label: 'Metode', value: produk.media },
                { icon: Clock, label: 'Durasi', value: produk.durasi },
                { icon: Users, label: 'Pertemuan', value: produk.sesi },
              ]}
            />
          </div>
        </div>
      </section>

      <div className="lg:hidden sticky bottom-0 z-40 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] text-[#9CA3AF] uppercase tracking-wider">{produk.nama}</p>
          <p className="font-bold text-[#1E1B4B]">{produk.hargaTampil}</p>
        </div>
        <a
          href={tautanDaftar}
          target={paymentLink ? undefined : '_blank'}
          rel={paymentLink ? undefined : 'noopener noreferrer'}
          className="flex-shrink-0 flex items-center gap-1.5 font-bold px-5 py-3 rounded-xl text-sm text-white cursor-pointer"
          style={{ background: produk.warna }}
        >
          {labelDaftar} <ArrowRight size={15} />
        </a>
      </div>

      <section className="py-16 px-4 bg-[#1E1B4B] relative overflow-hidden text-center">
        <div className="absolute inset-0 grid-bg-dark pointer-events-none" />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[140px] opacity-15 pointer-events-none"
          style={{ background: produk.warna }}
        />
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Masih ragu mau ambil yang mana?</h2>
          <p className="text-white/50 mb-8">
            Cerita dulu kondisi skripsimu. Konsultasinya gratis dan kamu nggak harus langsung ambil program.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-2xl font-bold text-white">
              {produk.hargaTampil}
              {produk.satuan && <span className="text-white/50 text-base font-medium"> {produk.satuan}</span>}
            </p>
            <a
              href={waLink(produk.waPesan)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#1faa59] hover:bg-[#19934d] text-white font-bold px-8 py-4 rounded-2xl transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              <LogoWa size={18} />
              Konsultasi skripsi gratis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
