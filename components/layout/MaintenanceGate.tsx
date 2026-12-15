import Image from 'next/image'
import { waLink, WA_TAMPIL } from '@/lib/produk'
import { Wrench } from 'lucide-react'
import LogoWa from '@/components/ui/LogoWa'

/**
 * Lapisan pengumuman maintenance.
 *
 * Isi situs tetap dirender di belakang supaya tampilannya tidak kosong,
 * tapi diblur, dimatikan interaksinya (pointer-events-none), dan
 * disembunyikan dari pembaca layar serta urutan fokus keyboard
 * (aria-hidden + inert), jadi benar-benar tidak bisa diakses.
 */
export default function MaintenanceGate({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Latar: isi situs, diblur dan dimatikan */}
      <div
        aria-hidden="true"
        // @ts-expect-error inert belum ada di tipe React versi ini
        inert=""
        className="absolute inset-0 overflow-hidden pointer-events-none select-none blur-[5px] scale-[1.03] opacity-80"
      >
        {children}
      </div>

      {/* Tirai ungu */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(140deg, rgba(30,27,75,0.82) 0%, rgba(83,75,192,0.78) 45%, rgba(124,111,205,0.80) 100%)',
        }}
      />

      {/* Kartu pengumuman */}
      <div className="absolute inset-0 overflow-y-auto flex items-center justify-center px-4 py-10">
        <div className="relative w-full max-w-lg bg-white rounded-[28px] shadow-2xl px-7 py-9 sm:px-10 sm:py-11 text-center">
          <div className="flex items-center justify-center gap-2.5 mb-7">
            <Image src="/images/logo.png" alt="Teman Skripsi" width={34} height={34} className="rounded-xl" />
            <span className="text-[#1E1B4B] font-bold text-lg">
              Teman <span className="text-[#7C6FCD]">Skripsi</span>
            </span>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-[#f5f3ff] text-[#7C6FCD] flex items-center justify-center mx-auto mb-5">
            <Wrench size={24} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] leading-snug mb-3">
            We&rsquo;re Under Maintenance
          </h1>
          <p className="text-[#636687] text-[15px] leading-relaxed mb-7">
            Website kami sedang dalam proses pembaruan, jadi untuk sementara belum bisa diakses. Layanan
            pendampingan skripsi tetap berjalan seperti biasa.
          </p>

          <div className="bg-[#f4f8ff] rounded-2xl px-5 py-4 mb-7">
            <p className="text-[#374151] text-sm leading-relaxed">
              Ingin menanyakan program, biaya, atau mulai bimbingan? Silakan hubungi kami langsung. Tim kami
              siap membantu.
            </p>
          </div>

          <a
            href={waLink('Halo Teman Skripsi, saya mau tanya soal bimbingan skripsi.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 bg-[#1faa59] hover:bg-[#188f4a] text-white font-bold px-7 py-4 rounded-2xl transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            <LogoWa size={18} />
            Chat WhatsApp
          </a>
          <p className="text-[#1E1B4B] text-sm font-semibold mt-3">{WA_TAMPIL}</p>

          <p className="text-[#9CA3AF] text-xs mt-4">Terima kasih atas pengertiannya.</p>
        </div>
      </div>
    </div>
  )
}
