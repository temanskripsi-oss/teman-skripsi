'use client'

import Image from 'next/image'
import LogoWa from '@/components/ui/LogoWa'

export function Logo() {
  return (
    <div className="ld-logo">
      <Image src="/images/logo.png" alt="" width={26} height={26} className="rounded-lg" />
      <span>Teman Skripsi</span>
    </div>
  )
}

/** Input tersembunyi penangkal bot. Selalu dikirim kosong. */
/** Foto nyata dari arsip alumni Teman Skripsi. */
export function Foto({
  src,
  alt,
  keterangan,
  className = '',
  prioritas = false,
}: {
  src: string
  alt: string
  keterangan?: string
  className?: string
  prioritas?: boolean
}) {
  return (
    <figure className={`ld-foto ${className}`}>
      <div className="ld-foto-bingkai">
        <Image src={src} alt={alt} fill priority={prioritas} sizes="(min-width: 900px) 340px, 280px" />
      </div>
      {keterangan && <figcaption>{keterangan}</figcaption>}
    </figure>
  )
}

export function Honeypot({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="ld-honeypot" aria-hidden="true">
      <label htmlFor="situs">Situs</label>
      <input
        id="situs"
        name="situs"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function Chips({
  opsi,
  nilai,
  onPilih,
}: {
  opsi: readonly { value: string; label: string }[]
  nilai: string
  onPilih: (v: string) => void
}) {
  return (
    <div className="ld-chips">
      {opsi.map((o) => (
        <button
          key={o.value}
          type="button"
          className="ld-chip"
          aria-pressed={nilai === o.value}
          onClick={() => onPilih(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function ChipsBanyak({
  opsi,
  nilai,
  onUbah,
}: {
  opsi: readonly string[]
  nilai: string[]
  onUbah: (v: string[]) => void
}) {
  return (
    <div className="ld-chips">
      {opsi.map((o) => {
        const aktif = nilai.includes(o)
        return (
          <button
            key={o}
            type="button"
            className="ld-chip"
            aria-pressed={aktif}
            onClick={() => onUbah(aktif ? nilai.filter((n) => n !== o) : [...nilai, o])}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export function TombolWa({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ld-tombol ld-tombol--wa">
      <LogoWa size={19} />
      {children}
    </a>
  )
}
