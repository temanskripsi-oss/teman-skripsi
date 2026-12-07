// Opsi form Konsul Gratis, dipakai bareng sama halaman publik, API, dan admin.

export const TAHAP_OPTIONS = [
  { value: 'belum_judul', label: 'Belum ada judul' },
  { value: 'proposal',    label: 'Lagi nyusun proposal' },
  { value: 'bab_1_3',     label: 'Bab 1–3' },
  { value: 'olah_data',   label: 'Olah data / penelitian' },
  { value: 'sidang',      label: 'Persiapan sidang' },
] as const

export const SUMBER_OPTIONS = [
  { value: 'tiktok',    label: 'TikTok' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'teman',     label: 'Dari teman' },
  { value: 'lainnya',   label: 'Lainnya' },
] as const

export const KONSUL_STATUS = ['baru', 'dihubungi', 'terjadwal', 'hadir', 'batal'] as const

export type KonsulTahap = (typeof TAHAP_OPTIONS)[number]['value']
export type KonsulSumber = (typeof SUMBER_OPTIONS)[number]['value']
export type KonsulStatus = (typeof KONSUL_STATUS)[number]

export interface KonsulSignup {
  id: string
  full_name: string
  phone: string
  kampus: string
  jurusan: string
  judul_topik: string | null
  tahap: KonsulTahap
  kendala: string
  sumber: KonsulSumber
  sumber_lainnya: string | null
  status: KonsulStatus
  catatan_admin: string | null
  created_at: string
  updated_at: string
}

export const tahapLabel = (v: string) => TAHAP_OPTIONS.find(o => o.value === v)?.label ?? v
export const sumberLabel = (v: string) => SUMBER_OPTIONS.find(o => o.value === v)?.label ?? v

/** Normalisasi nomor WA ke format 62xxxxxxxxxx. Balikin null kalau nggak valid. */
export function normalizePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = '62' + digits.slice(1)
  else if (digits.startsWith('8')) digits = '62' + digits
  if (!digits.startsWith('62')) return null
  if (digits.length < 10 || digits.length > 15) return null
  return digits
}
