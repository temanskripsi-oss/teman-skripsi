/**
 * Mode maintenance untuk halaman publik (homepage dan turunannya).
 *
 * Saat aktif, seluruh halaman di route group (public) ditutup satu lapisan
 * pengumuman: isinya tetap terlihat samar di belakang, tapi tidak bisa
 * diklik, di-scroll, atau diakses lewat keyboard.
 *
 * Yang TIDAK ikut ditutup:
 * - /form        portal form cetak mentor dan mahasiswa
 * - /login, /dashboard, /mentor, /admin   akses internal dan klien
 *
 * Cara mematikan: ubah nilai di bawah jadi false, atau set environment
 * variable NEXT_PUBLIC_MAINTENANCE=off di Vercel lalu redeploy.
 */
const DEFAULT_MAINTENANCE = true

export const MAINTENANCE_AKTIF =
  process.env.NEXT_PUBLIC_MAINTENANCE === 'off'
    ? false
    : process.env.NEXT_PUBLIC_MAINTENANCE === 'on'
      ? true
      : DEFAULT_MAINTENANCE
