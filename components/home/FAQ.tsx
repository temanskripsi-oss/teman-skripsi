'use client'
import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, CheckCircle } from 'lucide-react'

const FAQS = [
  {
    q: 'Apakah bimbingan bisa dilakukan secara offline?',
    a: 'Ya! Teman Skripsi adalah satu-satunya layanan bimbingan skripsi di Bandar Lampung yang menyediakan sesi tatap muka langsung. Kamu bisa bertemu mentor secara offline untuk berdiskusi, review dokumen, dan konsultasi secara real-time.',
  },
  {
    q: 'Berapa lama waktu yang dibutuhkan untuk menyelesaikan skripsi?',
    a: 'Itu berbeda-beda, dan sebagian besar di luar kendali kita: kecepatan dosen membalas, ketersediaan data, dan konsistensi kamu sendiri. Yang bisa kita pastikan adalah langkahnya. Di sesi pertama mentor membuatkan roadmap berisi target per minggu, jadi kamu selalu tahu apa yang harus dikerjakan sekarang.',
  },
  {
    q: 'Apakah mentor siap membantu kapan saja?',
    a: 'Mentor kami tersedia setiap hari melalui dashboard untuk pertanyaan singkat dan konsultasi cepat. Untuk sesi bimbingan mendalam, kamu bisa jadwalkan langsung di dashboard sesuai kesepakatan. Kami pastikan tidak ada pertanyaan yang tidak terjawab.',
  },
  {
    q: 'Apakah cocok untuk semua jurusan?',
    a: 'Mayoritas alumni kami berasal dari jurusan sosial, ekonomi, pendidikan, hukum, dan kesehatan. Namun mentor kami memiliki background yang beragam dan siap mendampingi berbagai topik penelitian. Konsultasikan dulu topik skripsimu secara gratis sebelum mendaftar.',
  },
  {
    q: 'Bagaimana sistem pembayarannya?',
    a: 'Untuk paket privat, pembayaran bisa dilakukan langsung di website dan akses dashboard aktif otomatis setelah pembayaran berhasil. Untuk Bimbel Reguler, Bestseller, dan Simulasi Sidang, pendaftaran lewat WhatsApp dulu supaya jadwal sesinya bisa dicocokkan sejak awal.',
  },
  {
    q: 'Apakah ada garansi hasil?',
    a: 'Tidak ada, dan sebaiknya kamu curiga kalau ada yang menjanjikannya. Kelulusan ditentukan kampus dan dosen penguji, jadi itu bukan sesuatu yang bisa dijanjikan pihak mana pun di luar kampus. Yang kita janjikan: pendampingan sampai paketmu selesai, koreksi tertulis yang cepat tanpa perlu nunggu jadwal bimbingan, dan jadwal kerja yang jelas setiap minggu.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 px-4 bg-white scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-start">

          {/* Left — accordion */}
          <div className="flex-1 min-w-0">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1B4B] leading-tight mb-10">
              Pertanyaan yang<br />
              <span className="text-[#2232dd]">sering masuk</span>
            </h2>

            <div className="flex flex-col divide-y divide-gray-100">
              {FAQS.map((faq, i) => (
                <div key={i}>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <CheckCircle
                        size={18}
                        className={`flex-shrink-0 transition-colors ${open === i ? 'text-[#2232dd]' : 'text-[#2232dd]/40'}`}
                      />
                      <span className={`text-sm font-semibold transition-colors ${open === i ? 'text-[#1E1B4B]' : 'text-[#374151] group-hover:text-[#1E1B4B]'}`}>
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`flex-shrink-0 text-[#9CA3AF] transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open === i && (
                    <p className="text-[#6B6B8A] text-sm leading-relaxed pb-4 pl-7">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="w-full md:w-[44%] flex-shrink-0">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#1E1B4B] to-[#2232dd]">
              <Image
                src="/images/faq-mentor.jpeg"
                alt="Sesi bimbingan Teman Skripsi"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 44vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
