/**
 * Dua halaman lead magnet (/konsultasi-gratis dan /proyeksi-kapan-wisuda)
 * mengirim isian ke endpoint publik HQ. Halaman tidak menghitung apa pun
 * sendiri: angka proyeksi selalu datang dari jawaban API supaya sama dengan
 * laporan PDF di HQ.
 */

export const WA_ADMIN = '6289524785477'
export const LEAD_ENDPOINT = 'https://temanskripsi-office.vercel.app/api/lead'

export const TAHAP = [
  { value: 'judul', label: 'Cari judul' },
  { value: 'bab13', label: 'Bab 1-3' },
  { value: 'sempro', label: 'Mau sempro' },
  { value: 'data', label: 'Olah data' },
  { value: 'bab45', label: 'Bab 4-5' },
  { value: 'sidang', label: 'Mau sidang' },
  { value: 'revisi', label: 'Revisi akhir' },
] as const

export const SEMESTER = ['6', '7', '8', '9', '10', '11', '12', '13', '14+'] as const

export const JAM = [
  { value: '<3', label: 'Kurang dari 3 jam' },
  { value: '3-7', label: '3-7 jam' },
  { value: '7-14', label: '7-14 jam' },
  { value: '>14', label: 'Lebih dari 14 jam' },
] as const

export const DOSPEM = [
  { value: 'gampang', label: 'Gampang ditemui' },
  { value: 'kadang', label: 'Kadang susah' },
  { value: 'susah', label: 'Susah banget' },
] as const

export function labelTahap(value: string) {
  return TAHAP.find((t) => t.value === value)?.label ?? value
}

/** "14+" dikirim sebagai angka 14. */
export function semesterKeAngka(s: string) {
  return Number(s.replace('+', ''))
}

export function namaValid(nama: string) {
  return nama.trim().replace(/[^a-zA-Z]/g, '').length >= 2
}

export function waValid(wa: string) {
  const angka = wa.replace(/\D/g, '')
  return /^(08|62)\d{8,12}$/.test(angka) && angka.length >= 10 && angka.length <= 14
}

/**
 * Link bio dipakai polos, tanpa ?src=, jadi nilainya hampir selalu "lainnya".
 * Pembacanya tetap ada supaya menambahkan ?src=ig di link langsung jalan
 * kalau suatu saat mau tahu lead datang dari channel mana.
 */
export function bacaSrc(): string {
  if (typeof window === 'undefined') return 'lainnya'
  const nilai = new URLSearchParams(window.location.search).get('src')?.trim()
  return nilai ? nilai.slice(0, 32) : 'lainnya'
}

export function waUrl(pesan: string) {
  return `https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(pesan)}`
}

export interface HasilProyeksi {
  status: string
  sidang: string
  wisuda: string
  penyebab: string
}

export interface JawabanLead {
  ok: boolean
  kode?: string
  hasil?: HasilProyeksi
  pesan?: string
}

/** Event Lead untuk Meta Pixel / GA, kalau memang sudah terpasang. */
function catatEventLead(jenis: string) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    fbq?: (...a: unknown[]) => void
    gtag?: (...a: unknown[]) => void
  }
  try {
    w.fbq?.('track', 'Lead', { content_category: jenis })
    w.gtag?.('event', 'generate_lead', { lead_type: jenis })
  } catch {
    /* tracking tidak boleh menggagalkan submit */
  }
}

const PESAN_GANGGUAN = 'Lagi ada gangguan. Langsung chat admin aja ya'

export async function kirimLead(body: Record<string, unknown>): Promise<JawabanLead> {
  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    let data: JawabanLead | null = null
    try {
      data = (await res.json()) as JawabanLead
    } catch {
      data = null
    }

    if (data && typeof data.ok === 'boolean') {
      if (data.ok) catatEventLead(String(body.jenis ?? ''))
      return data
    }

    return { ok: false, pesan: PESAN_GANGGUAN }
  } catch {
    return { ok: false, pesan: PESAN_GANGGUAN }
  }
}
