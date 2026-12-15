'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Lock } from 'lucide-react'
import {
  DOSPEM,
  JAM,
  SEMESTER,
  TAHAP,
  bacaSrc,
  kirimLead,
  namaValid,
  semesterKeAngka,
  waUrl,
  waValid,
  type HasilProyeksi,
} from '@/lib/lead'
import { Chips, Foto, Honeypot, Logo, TombolWa } from '@/components/lead/Dasar'

const HAMBATAN = [
  'Judul',
  'Metode',
  'Olah data',
  'Revisi',
  'Dospem',
  'Waktu',
  'Mood/motivasi',
] as const

const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

/** 24 bulan ke depan, dipakai untuk pilihan target wisuda. */
function daftarTarget() {
  const sekarang = new Date()
  return Array.from({ length: 24 }, (_, i) => {
    const d = new Date(sekarang.getFullYear(), sekarang.getMonth() + i, 1)
    const bulan = String(d.getMonth() + 1).padStart(2, '0')
    return { value: `${d.getFullYear()}-${bulan}`, label: `${BULAN[d.getMonth()]} ${d.getFullYear()}` }
  })
}

const WARNA_STATUS: Record<string, { bg: string; teks: string }> = {
  aman: { bg: '#e6f8ee', teks: '#157a41' },
  mepet: { bg: '#fff1de', teks: '#99550a' },
  'lewat target': { bg: '#fdeaea', teks: '#b32d28' },
}

const TOTAL_LANGKAH = 7

export default function ProyeksiKuis() {
  const [src, setSrc] = useState('lainnya')
  useEffect(() => setSrc(bacaSrc()), [])

  const target24 = useMemo(daftarTarget, [])

  const [langkah, setLangkah] = useState(0) // 0 = layar pembuka
  const [semester, setSemester] = useState('')
  const [tahap, setTahap] = useState('')
  const [jam, setJam] = useState('')
  const [dospem, setDospem] = useState('')
  const [target, setTarget] = useState('')
  const [hambatan, setHambatan] = useState('')

  const [nama, setNama] = useState('')
  const [wa, setWa] = useState('')
  const [kampus, setKampus] = useState('')
  const [prodi, setProdi] = useState('')
  const [situs, setSitus] = useState('')

  const [kirim, setKirim] = useState(false)
  const [galat, setGalat] = useState('')
  const [gagalKirim, setGagalKirim] = useState(false)
  const [kode, setKode] = useState<string | null>(null)
  const [hasil, setHasil] = useState<HasilProyeksi | null>(null)

  function lanjut(setter: (v: string) => void, nilai: string) {
    setter(nilai)
    setLangkah((l) => Math.min(l + 1, TOTAL_LANGKAH))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (kirim) return

    if (!namaValid(nama)) return setGalat('Nama panggilannya diisi dulu ya, minimal 2 huruf.')
    if (!waValid(wa)) return setGalat('Nomor WhatsApp-nya belum pas. Contoh: 08123456789.')
    if (!kampus.trim()) return setGalat('Kampusnya diisi dulu ya.')
    if (!prodi.trim()) return setGalat('Prodinya diisi dulu ya.')

    setGalat('')
    setGagalKirim(false)
    setKirim(true)

    const jawab = await kirimLead({
      jenis: 'proyeksi',
      nama: nama.trim(),
      wa: wa.replace(/\D/g, ''),
      kampus: kampus.trim(),
      prodi: prodi.trim(),
      semester: semesterKeAngka(semester),
      tahap,
      jam,
      dospem,
      target,
      hambatan,
      src,
      situs,
    })

    setKirim(false)
    if (jawab.ok && jawab.hasil) {
      setKode(jawab.kode ?? '-')
      setHasil(jawab.hasil)
    } else {
      setGalat(jawab.pesan || 'Lagi ada gangguan. Langsung chat admin aja ya')
      setGagalKirim(true)
    }
  }

  /* Layar hasil */
  if (hasil) {
    const kunci = hasil.status.trim().toLowerCase()
    const warna = WARNA_STATUS[kunci] ?? { bg: '#f1eefe', teks: '#4b3fb0' }
    return (
      <div className="ld-wrap">
        <Logo />
        <span className="ld-badge" style={{ background: warna.bg, color: warna.teks }}>
          {hasil.status}
        </span>
        <h1 style={{ marginBottom: 18 }}>Ini perkiraanmu</h1>

        <div className="ld-kartu">
          <p style={{ fontSize: 13, color: 'var(--redup)', margin: '0 0 2px' }}>Perkiraan sidang</p>
          <p className="ld-angka" style={{ margin: '0 0 16px' }}>{hasil.sidang}</p>
          <p style={{ fontSize: 13, color: 'var(--redup)', margin: '0 0 2px' }}>Perkiraan wisuda</p>
          <p className="ld-angka" style={{ margin: 0 }}>{hasil.wisuda}</p>
        </div>

        <p style={{ marginTop: 16 }}>
          <strong style={{ color: 'var(--indigo)' }}>Penyebab utama:</strong> {hasil.penyebab}
        </p>

        <div className="ld-kunci">
          <div className="ld-kunci-isi" aria-hidden="true">
            <p style={{ fontWeight: 700, color: 'var(--indigo)', margin: '0 0 8px' }}>
              Laporan lengkap (PDF)
            </p>
            <p style={{ margin: '0 0 6px' }}>Timeline per tahap, dari posisimu sekarang sampai sidang.</p>
            <p style={{ margin: 0 }}>3 langkah yang bikin prosesmu lebih cepat.</p>
          </div>
          <div className="ld-kunci-tutup">
            <Lock size={20} />
            Laporan lengkap (PDF)
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <TombolWa
            href={waUrl(`Halo kak, aku ${nama.trim()}, minta laporan proyeksi wisudaku. Kode: ${kode}`)}
          >
            Kirim laporan lengkap ke WA-ku
          </TombolWa>
        </div>

        <p className="ld-catatan">Ini perkiraan berdasarkan jawabanmu, bukan jaminan.</p>

        <p style={{ textAlign: 'center', marginTop: 22, fontSize: 14 }}>
          Mau dibahas langsung?{' '}
          <Link href="/konsultasi-gratis" className="ld-tautan">
            Daftar konsultasi gratis
          </Link>
        </p>
      </div>
    )
  }

  /* Layar pembuka */
  if (langkah === 0) {
    return (
      <div className="ld-wrap ld-wrap--lebar">
        <Logo />
        <div className="ld-dua">
          <div className="ld-kiri">
            <span className="ld-label">Cek cepat · 1 menit</span>
            <h1>Kapan Kamu Wisuda?</h1>
            <p className="ld-sub">
              Jawab 6 pertanyaan, dapet perkiraan bulan sidang &amp; wisudamu. Cuma 1 menit.
            </p>
            <button type="button" className="ld-tombol" onClick={() => setLangkah(1)}>
              Mulai cek
            </button>
          </div>
          <Foto
            className="ld-foto--pembuka"
            prioritas
            src="/graduates/Amalia-wisuda.jpeg"
            alt="Amalia, alumni Teman Skripsi, pada hari wisudanya"
            keterangan="Amalia, Psikologi UIN Raden Intan Lampung. Hari wisuda."
          />
        </div>
      </div>
    )
  }

  const isiLangkah: Record<number, { tanya: string; isi: React.ReactNode }> = {
    1: {
      tanya: 'Sekarang semester berapa?',
      isi: (
        <Chips
          opsi={SEMESTER.map((s) => ({ value: s, label: s }))}
          nilai={semester}
          onPilih={(v) => lanjut(setSemester, v)}
        />
      ),
    },
    2: {
      tanya: 'Skripsimu lagi di tahap apa?',
      isi: <Chips opsi={TAHAP} nilai={tahap} onPilih={(v) => lanjut(setTahap, v)} />,
    },
    3: {
      tanya: 'Seminggu biasanya ngerjain skripsi berapa jam?',
      isi: <Chips opsi={JAM} nilai={jam} onPilih={(v) => lanjut(setJam, v)} />,
    },
    4: {
      tanya: 'Dospemmu gimana?',
      isi: <Chips opsi={DOSPEM} nilai={dospem} onPilih={(v) => lanjut(setDospem, v)} />,
    },
    5: {
      tanya: 'Targetnya wisuda kapan?',
      isi: (
        <>
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            aria-label="Target wisuda"
          >
            <option value="">Pilih bulan dan tahun</option>
            {target24.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="ld-tombol"
            style={{ marginTop: 16 }}
            disabled={!target}
            onClick={() => setLangkah(6)}
          >
            Lanjut
          </button>
        </>
      ),
    },
    6: {
      tanya: 'Hambatan terbesarmu?',
      isi: (
        <Chips
          opsi={HAMBATAN.map((h) => ({ value: h, label: h }))}
          nilai={hambatan}
          onPilih={(v) => lanjut(setHambatan, v)}
        />
      ),
    },
  }

  const sekarang = isiLangkah[langkah]

  return (
    <div className="ld-wrap">
      <Logo />

      <div className="ld-progres">
        <i style={{ width: `${(langkah / TOTAL_LANGKAH) * 100}%` }} />
      </div>
      <div className="ld-langkah">
        <span>
          Pertanyaan {langkah} dari {TOTAL_LANGKAH}
        </span>
        <button type="button" className="ld-kembali" onClick={() => setLangkah((l) => l - 1)}>
          Kembali
        </button>
      </div>

      {sekarang ? (
        <>
          <h1 style={{ fontSize: 23, marginBottom: 18 }}>{sekarang.tanya}</h1>
          {sekarang.isi}
        </>
      ) : (
        <>
          <h1 style={{ fontSize: 23, marginBottom: 6 }}>Hasilmu udah siap.</h1>
          <p className="ld-sub">Isi data biar bisa kami kirim.</p>

          <form className="ld-kartu" onSubmit={onSubmit} noValidate>
            <div className="ld-field">
              <label htmlFor="p-nama">Nama panggilan</label>
              <input
                id="p-nama"
                type="text"
                value={nama}
                autoComplete="given-name"
                onChange={(e) => setNama(e.target.value)}
                placeholder="Siapa nama panggilanmu?"
              />
            </div>
            <div className="ld-field">
              <label htmlFor="p-wa">Nomor WhatsApp</label>
              <input
                id="p-wa"
                type="tel"
                inputMode="numeric"
                value={wa}
                autoComplete="tel"
                onChange={(e) => setWa(e.target.value)}
                placeholder="08xxxxxxxxxx"
              />
            </div>
            <div className="ld-field">
              <label htmlFor="p-kampus">Kampus</label>
              <input
                id="p-kampus"
                type="text"
                value={kampus}
                onChange={(e) => setKampus(e.target.value)}
                placeholder="Nama kampusmu"
              />
            </div>
            <div className="ld-field">
              <label htmlFor="p-prodi">Prodi</label>
              <input
                id="p-prodi"
                type="text"
                value={prodi}
                onChange={(e) => setProdi(e.target.value)}
                placeholder="Contoh: Manajemen"
              />
            </div>

            <Honeypot value={situs} onChange={setSitus} />

            <button type="submit" className="ld-tombol" disabled={kirim}>
              {kirim ? 'Menghitung…' : 'Lihat hasilku'}
              {!kirim && <ArrowRight size={17} style={{ marginLeft: 8, verticalAlign: -3 }} />}
            </button>

            {galat && <p className="ld-galat">{galat}</p>}
            {gagalKirim && (
              <div style={{ marginTop: 12 }}>
                <TombolWa
                  href={waUrl(
                    `Halo kak, aku ${nama.trim() || 'mahasiswa'}, minta proyeksi kapan wisudaku.`,
                  )}
                >
                  Chat admin sekarang
                </TombolWa>
              </div>
            )}
          </form>
        </>
      )}
    </div>
  )
}
