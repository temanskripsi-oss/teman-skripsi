import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText, ArrowRight, ShieldCheck, Printer } from 'lucide-react'
import { FORMS } from '@/lib/forms/definitions'

export const metadata: Metadata = {
  title: 'Form Teman Skripsi',
  description: 'Kumpulan form kerja mentor dan mahasiswa Teman Skripsi.',
  robots: { index: false, follow: false, nocache: true },
}

export default function FormIndexPage() {
  const urut = [...FORMS].sort((a, b) => a.priority - b.priority)
  const mentor = urut.filter((f) => f.audience === 'Mentor')
  const mahasiswa = urut.filter((f) => f.audience === 'Mahasiswa')

  return (
    <div className="fm-scope">
      <div className="fm-shell" style={{ padding: '26px 16px 60px' }}>
        <div style={{ maxWidth: '210mm', margin: '0 auto' }}>
          <header className="fm-sheet" style={{ marginBottom: 22 }}>
            <div className="fm-head">
              <div className="fm-head-kicker">Teman Skripsi</div>
              <h1>Form Kerja</h1>
              <p>
                Pilih form, isi di halaman ini, lalu unduh PDF-nya. Isian tidak dikirim ke server mana pun
                dan tidak disimpan di luar browser yang kamu pakai.
              </p>
            </div>
            <div className="fm-body" style={{ paddingTop: 18, paddingBottom: 20 }}>
              <div style={{ display: 'grid', gap: 10 }}>
                <Baris icon={<FileText size={15} />} text="Buka form, isi seperlunya. Isian tersimpan sementara di browser kamu, jadi aman kalau tab ter-refresh." />
                <Baris icon={<Printer size={15} />} text="Tekan Download PDF. Pada dialog cetak, pilih Save as PDF, ukuran A4." />
                <Baris icon={<ShieldCheck size={15} />} text="Kirim PDF-nya ke grup WhatsApp. Tombol Kirim ke WhatsApp menyiapkan teks ringkasannya, berkasnya kamu lampirkan sendiri." />
              </div>
            </div>
          </header>

          <Kelompok judul="Diisi mentor" forms={mentor} />
          <Kelompok judul="Diisi mahasiswa" forms={mahasiswa} />

          <p className="fm-note" style={{ marginTop: 26 }}>
            Halaman ini alat kerja internal, bukan halaman pendaftaran. Kalau kamu mencari program
            pendampingan skripsi Teman Skripsi, buka <Link href="/" style={{ color: 'var(--judul)', fontWeight: 700 }}>halaman utama</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

function Baris({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <p style={{ display: 'flex', gap: 10, fontSize: 12.5, lineHeight: 1.6, color: 'var(--tinta2)', margin: 0 }}>
      <span style={{ flex: 'none', marginTop: 2, color: 'var(--ungu)' }}>{icon}</span>
      <span>{text}</span>
    </p>
  )
}

function Kelompok({ judul, forms }: { judul: string; forms: typeof FORMS }) {
  if (forms.length === 0) return null
  return (
    <section style={{ marginTop: 26 }}>
      <h2 style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--tinta3)', margin: '0 0 12px' }}>
        {judul}
      </h2>
      <div style={{ display: 'grid', gap: 11 }}>
        {forms.map((f) => (
          <Link
            key={f.slug}
            href={`/form/${f.slug}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: '#fff',
              border: '1px solid var(--garis)',
              borderRadius: 14,
              padding: '15px 17px',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <span
              style={{
                flex: 'none',
                width: 38,
                height: 38,
                borderRadius: 11,
                background: '#f3f1ff',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--ungu)',
              }}
            >
              <FileText size={18} />
            </span>
            <span style={{ minWidth: 0, flex: 1 }}>
              <span className="fm-display" style={{ display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--tinta)' }}>
                {f.title}
              </span>
              <span style={{ display: 'block', fontSize: 12, color: 'var(--tinta2)', lineHeight: 1.5, marginTop: 3 }}>
                {f.summary}
              </span>
            </span>
            <ArrowRight size={17} style={{ flex: 'none', color: 'var(--tinta3)' }} />
          </Link>
        ))}
      </div>
    </section>
  )
}
