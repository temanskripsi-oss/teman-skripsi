'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Printer, Eraser, Check, Info } from 'lucide-react'
import LogoWa from '@/components/ui/LogoWa'
import FieldControl, { emptyValue } from './FormFields'
import type { FormDef, FormValues, FieldValue, Field } from '@/lib/forms/types'

const STORE_PREFIX = 'temanskripsi.form.'
const STORE_VERSION = 'v1'

function storeKey(slug: string) {
  return `${STORE_PREFIX}${slug}.${STORE_VERSION}`
}

function blankValues(form: FormDef): FormValues {
  const out: FormValues = {}
  for (const section of form.sections) {
    for (const field of section.fields) out[field.id] = emptyValue(field)
  }
  return out
}

function todayISO() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function formatDateID(iso: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso
  const [y, m, d] = iso.split('-')
  const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
  return `${Number(d)} ${bulan[Number(m) - 1]} ${y}`
}

export default function FormRenderer({ form }: { form: FormDef }) {
  const blank = useMemo(() => blankValues(form), [form])
  /* Satu state supaya pemuatan dari localStorage cukup sekali render. */
  const [state, setState] = useState<{ values: FormValues; savedAt: string | null; loaded: boolean }>({
    values: blank,
    savedAt: null,
    loaded: false,
  })
  const { values, savedAt, loaded } = state
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const allFields = useMemo(() => {
    const map = new Map<string, Field>()
    for (const s of form.sections) for (const f of s.fields) map.set(f.id, f)
    return map
  }, [form])

  /*
   * Muat isian yang tersimpan di browser ini. Dibaca setelah render pertama,
   * bukan saat inisialisasi state, supaya hasil render di server dan di
   * browser tetap sama (localStorage tidak ada di server).
   */
  useEffect(() => {
    let next = { ...blank }
    let stamp: string | null = null
    try {
      const raw = window.localStorage.getItem(storeKey(form.slug))
      if (raw) {
        const parsed = JSON.parse(raw) as { values?: FormValues; savedAt?: string }
        if (parsed?.values) next = { ...next, ...parsed.values }
        if (parsed?.savedAt) stamp = parsed.savedAt
      }
    } catch {
      /* isian rusak atau localStorage diblokir, mulai dari form kosong */
    }
    if (allFields.has('tanggal') && !next.tanggal) next.tanggal = todayISO()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi sekali dari localStorage, sumber data di luar React
    setState({ values: next, savedAt: stamp, loaded: true })
  }, [blank, form.slug, allFields])

  /* Simpan sementara, hanya di browser pengisi */
  useEffect(() => {
    if (!loaded) return
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      const stamp = new Date().toISOString()
      try {
        window.localStorage.setItem(storeKey(form.slug), JSON.stringify({ values, savedAt: stamp }))
        setState((prev) => ({ ...prev, savedAt: stamp }))
      } catch {
        /* penyimpanan browser penuh atau dimatikan, isian tetap jalan selama tab terbuka */
      }
    }, 400)
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [values, loaded, form.slug])

  const setField = useCallback((id: string, v: FieldValue) => {
    setState((prev) => ({ ...prev, values: { ...prev.values, [id]: v } }))
  }, [])

  const kosongkan = () => {
    if (!window.confirm('Kosongkan seluruh isian form ini? Isian yang belum diunduh akan hilang.')) return
    const fresh = { ...blankValues(form) }
    if (allFields.has('tanggal')) fresh.tanggal = todayISO()
    try {
      window.localStorage.removeItem(storeKey(form.slug))
    } catch {
      /* diabaikan */
    }
    setState({ values: fresh, savedAt: null, loaded: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const waText = () => {
    const baris: string[] = [`*${form.title}* - Teman Skripsi`, '']
    for (const id of form.waFields) {
      const field = allFields.get(id)
      const raw = values[id]
      if (!field || typeof raw !== 'string' || !raw.trim()) continue
      const nilai = field.type === 'date' ? formatDateID(raw) : raw
      baris.push(`${field.label}: ${nilai}`)
    }
    if (baris.length === 2) baris.push('(ringkasan belum diisi)')
    baris.push('', 'PDF lengkapnya saya lampirkan di chat ini.')
    return baris.join('\n')
  }

  const kirimWA = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(waText())}`, '_blank', 'noopener,noreferrer')
  }

  const judulIsi = typeof values.nama === 'string' && values.nama.trim() ? values.nama.trim() : null

  return (
    <div className="fm-scope">
      <div className="fm-shell" style={{ padding: '20px 16px 0' }}>
        {/*
          Daftar form hanya ditautkan dari form mentor. Form mahasiswa dibagikan
          satu per satu lewat tautan langsung, supaya mahasiswa tidak ikut membuka
          form kerja mentor seperti lembar koreksi dan laporan progres.
        */}
        {form.audience === 'Mentor' && (
          <div className="no-print" style={{ maxWidth: '210mm', margin: '0 auto 14px' }}>
            <Link
              href="/form"
              className="fm-btn fm-btn-ghost fm-btn-sm"
              style={{ textDecoration: 'none' }}
            >
              <ArrowLeft size={14} /> Semua form
            </Link>
          </div>
        )}

        <div className="fm-sheet">
          <header className="fm-head">
            <span className="fm-badge">Diisi {form.audience}</span>
            <div className="fm-head-kicker" style={{ marginTop: 10 }}>Teman Skripsi</div>
            <h1>{form.title}</h1>
            <p>{form.summary}</p>
          </header>

          <div className="fm-body">
            {form.sections.map((section, si) => (
              <section className="fm-section" key={section.id}>
                <h2 className="fm-sec-title">
                  <span className="fm-sec-num">{si + 1}</span>
                  {section.title}
                </h2>
                {section.desc && <p className="fm-sec-desc">{section.desc}</p>}

                {section.fields.some((f) => f.type === 'checklist' || f.type === 'repeater') ? (
                  <>
                    {section.fields
                      .filter((f) => f.type !== 'checklist' && f.type !== 'repeater')
                      .length > 0 && (
                      <div className="fm-grid">
                        {section.fields
                          .filter((f) => f.type !== 'checklist' && f.type !== 'repeater')
                          .map((field) => (
                            <FieldBlock
                              key={field.id}
                              field={field}
                              value={values[field.id] ?? emptyValue(field)}
                              onChange={(v) => setField(field.id, v)}
                            />
                          ))}
                      </div>
                    )}
                    {section.fields
                      .filter((f) => f.type === 'checklist' || f.type === 'repeater')
                      .map((field) => (
                        <FieldControl
                          key={field.id}
                          field={field}
                          value={values[field.id] ?? emptyValue(field)}
                          onChange={(v) => setField(field.id, v)}
                        />
                      ))}
                  </>
                ) : (
                  <div className="fm-grid">
                    {section.fields.map((field) => (
                      <FieldBlock
                        key={field.id}
                        field={field}
                        value={values[field.id] ?? emptyValue(field)}
                        onChange={(v) => setField(field.id, v)}
                      />
                    ))}
                  </div>
                )}
              </section>
            ))}

            {form.footnote && (
              <p className="fm-note">
                <strong>Catatan.</strong> {form.footnote}
              </p>
            )}

            <div className="fm-sign">
              <span>Teman Skripsi - WhatsApp 0895 2478 5477</span>
              <span>
                {form.title}
                {judulIsi ? ` - ${judulIsi}` : ''}
              </span>
            </div>
          </div>
        </div>

        <p className="fm-note no-print" style={{ maxWidth: '210mm', margin: '14px auto 0', display: 'flex', gap: 9 }}>
          <Info size={15} style={{ flex: 'none', marginTop: 1, color: 'var(--ungu)' }} />
          <span>
            Isian form ini tidak dikirim ke mana pun. Semuanya tersimpan sementara di browser yang kamu
            pakai sekarang, supaya tidak hilang kalau tab ter-refresh. Yang permanen hanya PDF yang kamu
            unduh sendiri. Kalau kamu memakai perangkat bersama, tekan Kosongkan form setelah selesai.
          </span>
        </p>

        <div style={{ height: 22 }} />
      </div>

      <div className="fm-bar no-print">
        <div className="fm-bar-inner">
          <button type="button" className="fm-btn fm-btn-primary" onClick={() => window.print()}>
            <Printer size={15} /> Download PDF
          </button>
          <button type="button" className="fm-btn fm-btn-wa" onClick={kirimWA}>
            <LogoWa size={15} /> Kirim ke WhatsApp
          </button>
          <button type="button" className="fm-btn fm-btn-ghost" onClick={kosongkan}>
            <Eraser size={15} /> Kosongkan form
          </button>
          <span style={{ flex: 1 }} />
          {savedAt && (
            <span className="fm-saved">
              <Check size={13} style={{ color: 'var(--wa)' }} />
              Tersimpan di browser ini
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

const SINGLE_CONTROL = ['text', 'date', 'number', 'textarea', 'select']

function FieldBlock({
  field,
  value,
  onChange,
}: {
  field: Field
  value: FieldValue
  onChange: (v: FieldValue) => void
}) {
  const single = SINGLE_CONTROL.includes(field.type)
  const controlId = `f-${field.id}`
  const labelId = `l-${field.id}`

  return (
    <div className={`fm-field fm-span-${field.span ?? 12}`}>
      {single ? (
        <label className="fm-label" htmlFor={controlId}>
          {field.label}
        </label>
      ) : (
        <span className="fm-label" id={labelId}>
          {field.label}
        </span>
      )}
      {field.hint && <p className="fm-hint">{field.hint}</p>}
      {single ? (
        <FieldControl field={field} value={value} onChange={onChange} controlId={controlId} />
      ) : (
        <div role="group" aria-labelledby={labelId}>
          <FieldControl field={field} value={value} onChange={onChange} />
        </div>
      )}
    </div>
  )
}
