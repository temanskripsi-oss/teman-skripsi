'use client'
import { useState } from 'react'
import { Sparkles, CheckCircle, Loader2, MessageCircle, Users, Clock, Gift } from 'lucide-react'
import { TAHAP_OPTIONS, SUMBER_OPTIONS, type KonsulTahap, type KonsulSumber } from '@/lib/konsul'

const INPUT = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1E1B4B] focus:outline-none focus:ring-2 focus:ring-[#2232dd]/30 focus:border-[#2232dd] transition-all placeholder:text-gray-400'
const LABEL = 'block text-xs font-semibold text-[#1E1B4B] mb-1.5'

const ADMIN_WA = '6289524785477'

// Detail sesi yang tampil di halaman. Ubah di sini kalau format sesinya berubah.
const SESSION_INFO = [
  { icon: Gift,  text: 'Gratis, tanpa biaya apa pun' },
  { icon: Users, text: 'Sesi grup kecil, maks. 5 orang' },
  { icon: Clock, text: '60 menit bareng mentor' },
]

type FormState = {
  full_name: string
  phone: string
  kampus: string
  jurusan: string
  judul_topik: string
  tahap: KonsulTahap | ''
  kendala: string
  sumber: KonsulSumber | ''
  sumber_lainnya: string
  website: string // honeypot
}

const EMPTY: FormState = {
  full_name: '', phone: '', kampus: '', jurusan: '', judul_topik: '',
  tahap: '', kendala: '', sumber: '', sumber_lainnya: '', website: '',
}

export default function KonsulGratisForm() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm(f => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.tahap) { setError('Pilih dulu kamu lagi di tahap mana ya 🙏'); return }
    if (!form.sumber) { setError('Kasih tau kita dulu kamu tau Teman Skripsi dari mana ya 🙏'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/konsul-gratis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Terjadi kesalahan'); return }
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setError('Gagal terhubung ke server. Coba lagi ya.')
    } finally {
      setLoading(false)
    }
  }

  const firstName = form.full_name.trim().split(/\s+/)[0] || 'kamu'
  const waMessage = encodeURIComponent(
    `Halo kak, aku ${form.full_name.trim()} udah daftar konsultasi gratis Teman Skripsi.\n\nKampus: ${form.kampus.trim()}\nJurusan: ${form.jurusan.trim()}\n\nMau tanya jadwal sesinya ya kak 🙏`
  )

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f4f8ff] pt-28 pb-12 px-4">
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-50 border border-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={32} className="text-[#16a34a]" />
            </div>
            <h1 className="text-2xl font-bold text-[#1E1B4B]">Yeay, kamu udah terdaftar! 🎉</h1>
            <p className="text-[#6B7280] text-sm mt-3 leading-relaxed">
              Makasih ya, {firstName}. Tim Teman Skripsi bakal chat kamu lewat WhatsApp buat ngabarin jadwal sesinya. Pastikan nomor kamu aktif ya 📱
            </p>

            <div className="bg-[#f4f8ff] rounded-xl p-4 mt-6 text-left">
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Sambil nunggu</p>
              <ul className="flex flex-col gap-2.5">
                {[
                  'Siapin judul atau topik yang lagi kamu pikirin',
                  'Catat 1–2 pertanyaan yang paling bikin kamu stuck',
                  'Kalau udah ada draft, siapin filenya biar bisa dibahas',
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2232dd] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                    <p className="text-sm text-[#1E1B4B]">{t}</p>
                  </li>
                ))}
              </ul>
            </div>

            <a href={`https://wa.me/${ADMIN_WA}?text=${waMessage}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#16a34a] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#15803d] transition-colors mt-6">
              <MessageCircle size={16} /> Chat Admin Sekarang
            </a>
            <p className="text-[#9CA3AF] text-[11px] mt-3">Nggak sabar? Chat admin langsung biar jadwalnya lebih cepet dikabarin 😉</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f4f8ff] pt-28 pb-12 px-4">
      <div className="max-w-lg mx-auto">

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#eff6ff] border border-[#2232dd]/20 text-[#2232dd] text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            <Sparkles size={13} /> Konsultasi Gratis
          </div>
          <h1 className="text-3xl font-bold text-[#1E1B4B]">Bingung Skripsi Mulai dari Mana? 🤔</h1>
          <p className="text-[#6B7280] text-sm mt-3 leading-relaxed">
            Ngobrol bareng mentor Teman Skripsi, gratis. Isi form di bawah, nanti kami kabarin jadwalnya lewat WhatsApp ya.
          </p>
        </div>

        {/* Info sesi */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
          <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Tentang Sesinya</p>
          <div className="flex flex-col gap-2.5">
            {SESSION_INFO.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-[#2232dd]" />
                </span>
                <p className="text-sm text-[#1E1B4B]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
          <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">Data Kamu</p>

          <div>
            <label className={LABEL}>Nama Lengkap</label>
            <input required value={form.full_name} placeholder="Nama kamu"
              onChange={e => set('full_name', e.target.value)} className={INPUT} />
          </div>

          <div>
            <label className={LABEL}>No. WhatsApp</label>
            <input required type="tel" inputMode="tel" value={form.phone} placeholder="08xxxxxxxxxx"
              onChange={e => set('phone', e.target.value)} className={INPUT} />
            <p className="text-[#9CA3AF] text-[11px] mt-1">Jadwal sesi dikirim ke nomor ini</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL}>Kampus</label>
              <input required value={form.kampus} placeholder="Contoh: UIN Raden Intan"
                onChange={e => set('kampus', e.target.value)} className={INPUT} />
            </div>
            <div>
              <label className={LABEL}>Jurusan</label>
              <input required value={form.jurusan} placeholder="Contoh: Pendidikan Biologi"
                onChange={e => set('jurusan', e.target.value)} className={INPUT} />
            </div>
          </div>

          <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mt-2">Soal Skripsi Kamu</p>

          <div>
            <label className={LABEL}>Kamu sekarang di tahap mana? 📍</label>
            <div className="flex flex-wrap gap-2">
              {TAHAP_OPTIONS.map(o => {
                const active = form.tahap === o.value
                return (
                  <button key={o.value} type="button" onClick={() => set('tahap', o.value)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      active ? 'bg-[#2232dd] text-white border-[#2232dd]' : 'bg-white text-[#1E1B4B] border-gray-200 hover:border-[#2232dd]/40'
                    }`}>
                    {o.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className={LABEL}>Judul / Topik Skripsi <span className="text-[#9CA3AF] font-normal">(opsional)</span></label>
            <input value={form.judul_topik}
              placeholder={form.tahap === 'belum_judul' ? 'Kalau udah ada gambaran topik, tulis aja' : 'Tulis judul atau topik kamu'}
              onChange={e => set('judul_topik', e.target.value)} className={INPUT} />
          </div>

          <div>
            <label className={LABEL}>Apa kendala utama kamu sekarang? 😵‍💫</label>
            <textarea required rows={4} value={form.kendala}
              placeholder="Cerita aja, misal: bingung cari judul, ditolak dosen, nggak ngerti olah data..."
              onChange={e => set('kendala', e.target.value)} className={`${INPUT} resize-none`} />
          </div>

          <div>
            <label className={LABEL}>Kamu tau Teman Skripsi dari mana?</label>
            <div className="grid grid-cols-2 gap-2">
              {SUMBER_OPTIONS.map(o => {
                const active = form.sumber === o.value
                return (
                  <button key={o.value} type="button" onClick={() => set('sumber', o.value)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      active ? 'bg-[#2232dd] text-white border-[#2232dd]' : 'bg-white text-[#1E1B4B] border-gray-200 hover:border-[#2232dd]/40'
                    }`}>
                    {o.label}
                  </button>
                )
              })}
            </div>
            {form.sumber === 'lainnya' && (
              <input value={form.sumber_lainnya} placeholder="Dari mana tuh?"
                onChange={e => set('sumber_lainnya', e.target.value)} className={`${INPUT} mt-2`} />
            )}
          </div>

          {/* Honeypot, disembunyiin dari manusia */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={form.website} onChange={e => set('website', e.target.value)}
            className="absolute -left-[9999px] w-px h-px opacity-0" />

          {error && <div className="bg-red-50 border border-red-100 text-red-500 text-xs rounded-xl px-4 py-3">{error}</div>}

          <button type="submit" disabled={loading}
            className="w-full bg-[#2232dd] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#1a28b8] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-1">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Mengirim...</> : 'Daftar Konsultasi Gratis ✨'}
          </button>
          <p className="text-center text-[#9CA3AF] text-[11px]">Data kamu aman & nggak dibagikan ke pihak lain 🔒</p>
        </form>
      </div>
    </div>
  )
}
