/**
 * Skema form cetak Teman Skripsi.
 *
 * Semua form di sini murni client side: tidak ada database, tidak ada API,
 * tidak ada data yang dikirim ke server. Isian hanya hidup di browser
 * pengisi (localStorage) sampai dia menghapusnya atau mengunduh PDF.
 */

export type FieldType =
  | 'text'
  | 'date'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkboxes'
  | 'scale'
  | 'checklist'
  | 'repeater'

/** Kolom untuk field bertipe `repeater` (tabel isian). */
export type RepeaterColumn = {
  key: string
  label: string
  /** Lebar kolom di layar & cetak, mis. '22%'. Kosong berarti rata. */
  width?: string
  type?: 'text' | 'date' | 'textarea' | 'select'
  options?: string[]
  placeholder?: string
}

export type Field = {
  id: string
  label: string
  type: FieldType
  /** Keterangan kecil di bawah label. */
  hint?: string
  placeholder?: string
  /** Lebar di grid 12 kolom. Default 12 (penuh). */
  span?: 3 | 4 | 6 | 8 | 9 | 12
  /** Untuk select, radio, checkboxes. */
  options?: string[]
  /** Untuk checklist: daftar butir yang dicentang. */
  items?: string[]
  /** Untuk checklist: tambahkan kolom catatan per butir. */
  itemNote?: boolean
  /** Untuk scale: nilai terendah sampai tertinggi. */
  scale?: { min: number; max: number; minLabel?: string; maxLabel?: string }
  /** Untuk repeater. */
  columns?: RepeaterColumn[]
  /** Untuk repeater: jumlah baris awal. */
  rows?: number
  /** Untuk textarea: tinggi minimum dalam baris. */
  lines?: number
}

export type Section = {
  id: string
  title: string
  desc?: string
  fields: Field[]
}

export type FormDef = {
  slug: string
  title: string
  /** Satu baris penjelas di bawah judul, dipakai juga di halaman indeks. */
  summary: string
  /** Siapa yang mengisi. */
  audience: 'Mentor' | 'Mahasiswa'
  /** Dipakai di halaman indeks untuk mengurutkan prioritas. */
  priority: number
  sections: Section[]
  /**
   * Field yang masuk ke ringkasan WhatsApp. Urutannya dipakai apa adanya.
   * Isi dengan id field bertipe sederhana saja (text, date, select, radio).
   */
  waFields: string[]
  /** Catatan kecil di bawah form, tampil juga saat dicetak. */
  footnote?: string
}

export type FieldValue =
  | string
  | string[]
  | { checked: boolean; note?: string }[]
  | Record<string, string>[]

export type FormValues = Record<string, FieldValue>
