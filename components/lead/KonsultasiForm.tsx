'use client'

import { useEffect, useState } from 'react'
import { Check, PartyPopper } from 'lucide-react'
import {
  SEMESTER,
  TAHAP,
  bacaSrc,
  kirimLead,
  labelTahap,
  namaValid,
  semesterKeAngka,
  waUrl,
  waValid,
} from '@/lib/lead'
import { Chips, ChipsBanyak, Foto, Honeypot, Logo, TombolWa } from '@/components/lead/Dasar'

const MASALAH = [
  'Judul ditolak',
  'Bingung metode',
  'Olah data',
  'Revisi numpuk',
  'Dosen susah ditemui',
  'Nggak tahu mulai dari mana',
  'Lainnya',
] as const

const WAKTU = [
  { value: 'Pagi', label: 'Pagi' },
  { value: 'Siang', label: 'Siang' },
  { value: 'Sore', label: 'Sore' },
  { value: 'Malam', label: 'Malam' },
] as const

const POIN = [
  'Tahu posisi skripsimu sekarang dan apa yang bikin lambat',
  'Dapet langkah konkret buat minggu ini',
  'Pertanyaanmu dijawab langsung sama mentor',
]

const MAKS_CERITA = 300

export default function KonsultasiForm() {
  const [src, setSrc] = useState('lainnya')
  useEffect(() => setSrc(bacaSrc()), [])

  const [nama, setNama] = useState('')
  const [wa, setWa] = useState('')
  const [kampus, setKampus] = useState('')
  const [prodi, setProdi] = useState('')
  const [semester, setSemester] = useState('')
  const [tahap, setTahap] = useState('')
  const [masalah, setMasalah] = useState<string[]>([])
  const [cerita, setCerita] = useState('')
  const [waktu, setWaktu] = useState('')
  const [situs, setSitus] = useState('')

  const [kirim, setKirim] = useState(false)
  const [galat, setGalat] = useState('')
  const [kode, setKode] = useState<string | null>(null)
  const [gagalKirim, setGagalKirim] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (kirim) return

    if (!namaValid(nama)) return setGalat('Nama panggilannya diisi dulu ya, minimal 2 huruf.')
    if (!waValid(wa)) return setGalat('Nomor WhatsApp-nya belum pas. Contoh: 08123456789.')
    if (!kampus.trim()) return setGalat('Kampusnya diisi dulu ya.')
    if (!prodi.trim()) return setGalat('Prodinya diisi dulu ya.')
    if (!semester) return setGalat('Pilih dulu kamu semester berapa.')
    if (!tahap) return setGalat('Pilih dulu skripsimu lagi di tahap apa.')
    if (masalah.length === 0) return setGalat('Pilih minimal satu hal yang bikin pusing.')
    if (!waktu) return setGalat('Pilih dulu enaknya konsultasi jam berapa.')

    setGalat('')
    setGagalKirim(false)
    setKirim(true)

    const jawab = await kirimLead({
      jenis: 'konsultasi',
      nama: nama.trim(),
      wa: wa.replace(/\D/g, ''),
      kampus: kampus.trim(),
      prodi: prodi.trim(),
      semester: semesterKeAngka(semester),
      tahap,
      masalah,
      cerita: cerita.trim(),
      waktu,
      src,
      situs,
    })

    setKirim(false)
    if (jawab.ok) {
      setKode(jawab.kode ?? '-')
    } else {
      /* Gagal kirim, termasuk 429 dan gangguan jaringan: jangan sampai leadnya hilang. */
      setGalat(jawab.pesan || 'Lagi ada gangguan. Langsung chat admin aja ya')
      setGagalKirim(true)
    }
  }

  if (kode) {
    const pesan =
      `Halo kak, aku ${nama.trim()} udah daftar konsultasi gratis. Kode: ${kode}. ` +
      `Aku semester ${semester}, ${prodi.trim()} ${kampus.trim()}, lagi di tahap ${labelTahap(tahap)}.`
    return (
      <div className="ld-wrap">
        <Logo />
        <div className="ld-kartu" style={{ textAlign: 'center' }}>
          <div className="ld-sukses-ikon">
            <PartyPopper size={24} />
          </div>
          <h1 style={{ fontSize: 25 }}>Selamat, kamu udah terdaftar 🎉</h1>
          <p className="ld-sub" style={{ marginBottom: 18 }}>
            Tinggal satu langkah lagi: chat admin buat nentuin jadwal Zoom-nya. Sebutin kode
            daftarmu, <strong style={{ color: 'var(--indigo)' }}>{kode}</strong>.
          </p>
          <TombolWa href={waUrl(pesan)}>Chat admin sekarang</TombolWa>
        </div>
      </div>
    )
  }

  return (
    <div className="ld-wrap ld-wrap--lebar">
      <Logo />

      <div className="ld-dua">
        <div className="ld-kiri">
          <span className="ld-label">Gratis · Via Zoom</span>
          <h1>Konsultasi Skripsi Gratis 60 Menit</h1>
          <p className="ld-sub">
            1 sesi Zoom 60 menit bareng mentor. Bebas tanya apa aja soal skripsimu.
          </p>

          <ul className="ld-poin">
            {POIN.map((p) => (
              <li key={p}>
                <Check size={17} strokeWidth={2.6} />
                {p}
              </li>
            ))}
          </ul>

          <Foto
            className="ld-foto--layarlebar"
            src="/graduates/Nadila Kurnia Sari-sidang akhir.jpeg"
            alt="Nadila Kurnia Sari, alumni Teman Skripsi, memakai selempang kelulusan"
            keterangan="Nadila Kurnia Sari, PGMI UIN Raden Intan Lampung. Sidang akhir."
          />
        </div>

        <form className="ld-kartu ld-kanan" onSubmit={onSubmit} noValidate>
        <div className="ld-field">
          <label htmlFor="nama">Nama panggilan</label>
          <input
            id="nama"
            type="text"
            value={nama}
            autoComplete="given-name"
            onChange={(e) => setNama(e.target.value)}
            placeholder="Siapa nama panggilanmu?"
          />
        </div>

        <div className="ld-field">
          <label htmlFor="wa">Nomor WhatsApp</label>
          <input
            id="wa"
            type="tel"
            inputMode="numeric"
            value={wa}
            autoComplete="tel"
            onChange={(e) => setWa(e.target.value)}
            placeholder="08xxxxxxxxxx"
          />
        </div>

        <div className="ld-field">
          <label htmlFor="kampus">Kampus</label>
          <input
            id="kampus"
            type="text"
            value={kampus}
            onChange={(e) => setKampus(e.target.value)}
            placeholder="Nama kampusmu"
          />
        </div>

        <div className="ld-field">
          <label htmlFor="prodi">Prodi</label>
          <input
            id="prodi"
            type="text"
            value={prodi}
            onChange={(e) => setProdi(e.target.value)}
            placeholder="Contoh: Manajemen"
          />
        </div>

        <div className="ld-field">
          <span className="ld-tanya">Semester</span>
          <Chips
            opsi={SEMESTER.map((s) => ({ value: s, label: s }))}
            nilai={semester}
            onPilih={setSemester}
          />
        </div>

        <div className="ld-field">
          <span className="ld-tanya">Skripsimu lagi di tahap apa?</span>
          <Chips opsi={TAHAP} nilai={tahap} onPilih={setTahap} />
        </div>

        <div className="ld-field">
          <span className="ld-tanya">Yang paling bikin pusing sekarang</span>
          <ChipsBanyak opsi={MASALAH} nilai={masalah} onUbah={setMasalah} />
        </div>

        <div className="ld-field">
          <label htmlFor="cerita">
            Ceritain singkat <span className="ld-opsional">(opsional)</span>
          </label>
          <textarea
            id="cerita"
            maxLength={MAKS_CERITA}
            value={cerita}
            onChange={(e) => setCerita(e.target.value)}
            placeholder="Skripsinya lagi stuck di bagian apa?"
          />
          <p className="ld-hitung">
            {cerita.length}/{MAKS_CERITA}
          </p>
        </div>

        <div className="ld-field">
          <span className="ld-tanya">Enaknya konsultasi jam berapa?</span>
          <Chips opsi={WAKTU} nilai={waktu} onPilih={setWaktu} />
        </div>

        <Honeypot value={situs} onChange={setSitus} />

        <button type="submit" className="ld-tombol" disabled={kirim}>
          {kirim ? 'Mengirim…' : 'Daftar konsultasi gratis'}
        </button>
        <p className="ld-catatan">Admin bakal chat kamu buat atur jadwal Zoom-nya.</p>

        {galat && <p className="ld-galat">{galat}</p>}

        {gagalKirim && (
          <>
            <div style={{ marginTop: 12 }}>
              <TombolWa
                href={waUrl(
                  `Halo kak, aku ${nama.trim() || 'mahasiswa'} mau daftar konsultasi gratis.`,
                )}
              >
                Chat admin sekarang
              </TombolWa>
            </div>
          </>
        )}
        </form>
      </div>
    </div>
  )
}
