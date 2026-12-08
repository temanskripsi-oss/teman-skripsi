'use client'

import { useEffect, useRef } from 'react'
import { Check, Plus, X } from 'lucide-react'
import type { Field, FieldValue } from '@/lib/forms/types'

/* ── Nilai awal tiap tipe field ── */
export function emptyValue(field: Field): FieldValue {
  if (field.type === 'checkboxes') return []
  if (field.type === 'checklist') return (field.items ?? []).map(() => ({ checked: false, note: '' }))
  if (field.type === 'repeater') {
    const blank = Object.fromEntries((field.columns ?? []).map((c) => [c.key, '']))
    return Array.from({ length: field.rows ?? 3 }, () => ({ ...blank }))
  }
  return ''
}

/* ── Textarea yang tumbuh sendiri, supaya isinya tidak terpotong saat dicetak ── */
export function AutoTextarea({
  value,
  onChange,
  placeholder,
  lines = 2,
  className = 'fm-textarea',
  id,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  lines?: number
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return (
    <textarea
      id={id}
      ref={ref}
      rows={lines}
      className={className}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

function Box({ round }: { round?: boolean }) {
  return (
    <span className={round ? 'fm-box round' : 'fm-box'} aria-hidden="true">
      <Check strokeWidth={3.5} />
    </span>
  )
}

/* ── Satu field ── */
export default function FieldControl({
  field,
  value,
  onChange,
  controlId,
}: {
  field: Field
  value: FieldValue
  onChange: (v: FieldValue) => void
  controlId?: string
}) {
  const str = typeof value === 'string' ? value : ''

  switch (field.type) {
    case 'text':
    case 'number':
    case 'date':
      return (
        <input
          id={controlId}
          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
          className="fm-input"
          placeholder={field.placeholder}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      )

    case 'textarea':
      return (
        <AutoTextarea
          id={controlId}
          value={str}
          onChange={onChange}
          placeholder={field.placeholder}
          lines={field.lines}
        />
      )

    case 'select':
      return (
        <select
          id={controlId}
          className="fm-select"
          data-empty={str === '' ? 'true' : undefined}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Pilih</option>
          {(field.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )

    case 'radio': {
      const many = (field.options ?? []).length > 4
      return (
        <div className={many ? 'fm-opts' : 'fm-opts'}>
          {(field.options ?? []).map((o) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={str === o}
              className="fm-opt"
              onClick={() => onChange(str === o ? '' : o)}
            >
              <Box round />
              <span>{o}</span>
            </button>
          ))}
        </div>
      )
    }

    case 'checkboxes': {
      const picked = Array.isArray(value) ? (value as string[]) : []
      return (
        <div className="fm-opts">
          {(field.options ?? []).map((o) => {
            const on = picked.includes(o)
            return (
              <button
                key={o}
                type="button"
                role="checkbox"
                aria-checked={on}
                className="fm-opt"
                onClick={() => onChange(on ? picked.filter((p) => p !== o) : [...picked, o])}
              >
                <Box />
                <span>{o}</span>
              </button>
            )
          })}
        </div>
      )
    }

    case 'scale': {
      const { min = 1, max = 5, minLabel, maxLabel } = field.scale ?? {}
      const nums = Array.from({ length: max - min + 1 }, (_, i) => String(min + i))
      return (
        <div className="fm-scale">
          {minLabel && <span className="fm-scale-cap">{min} = {minLabel}</span>}
          <span className="fm-scale-btns">
            {nums.map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={str === n}
                className="fm-scale-btn"
                onClick={() => onChange(str === n ? '' : n)}
              >
                {n}
              </button>
            ))}
          </span>
          {maxLabel && <span className="fm-scale-cap">{max} = {maxLabel}</span>}
        </div>
      )
    }

    case 'checklist': {
      const items = field.items ?? []
      const rows = Array.isArray(value) && value.length === items.length
        ? (value as { checked: boolean; note?: string }[])
        : items.map(() => ({ checked: false, note: '' }))

      const setRow = (i: number, patch: Partial<{ checked: boolean; note: string }>) =>
        onChange(rows.map((r, idx) => (idx === i ? { ...r, ...patch } : r)))

      return (
        <div className="fm-list">
          {items.map((item, i) => (
            <div className="fm-list-row" key={item}>
              <button
                type="button"
                role="checkbox"
                aria-checked={rows[i]?.checked ?? false}
                className="fm-chk"
                onClick={() => setRow(i, { checked: !rows[i]?.checked })}
              >
                <Box />
                <span>{item}</span>
              </button>
              {field.itemNote && (
                <input
                  className="fm-input fm-chk-note"
                  placeholder="Catatan"
                  value={rows[i]?.note ?? ''}
                  onChange={(e) => setRow(i, { note: e.target.value })}
                />
              )}
            </div>
          ))}
        </div>
      )
    }

    case 'repeater': {
      const cols = field.columns ?? []
      const blank = Object.fromEntries(cols.map((c) => [c.key, '']))
      const rows = Array.isArray(value) && value.length > 0 && typeof value[0] === 'object' && !('checked' in (value[0] as object))
        ? (value as Record<string, string>[])
        : [{ ...blank }]

      const setCell = (i: number, key: string, v: string) =>
        onChange(rows.map((r, idx) => (idx === i ? { ...r, [key]: v } : r)))

      return (
        <>
          <div className="fm-table-wrap">
            <table className="fm-table">
              <thead>
                <tr>
                  <th className="fm-row-num">No</th>
                  {cols.map((c) => (
                    <th key={c.key} style={c.width ? { width: c.width } : undefined}>
                      {c.label}
                    </th>
                  ))}
                  <th className="fm-row-del no-print" aria-label="Hapus baris" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td className="fm-row-num">{i + 1}</td>
                    {cols.map((c) => (
                      <td key={c.key}>
                        {c.type === 'textarea' ? (
                          <AutoTextarea
                            value={row[c.key] ?? ''}
                            onChange={(v) => setCell(i, c.key, v)}
                            placeholder={c.placeholder}
                            lines={1}
                          />
                        ) : c.type === 'select' ? (
                          <select
                            className="fm-select"
                            data-empty={(row[c.key] ?? '') === '' ? 'true' : undefined}
                            value={row[c.key] ?? ''}
                            onChange={(e) => setCell(i, c.key, e.target.value)}
                          >
                            <option value="">Pilih</option>
                            {(c.options ?? []).map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={c.type === 'date' ? 'date' : 'text'}
                            className="fm-input"
                            placeholder={c.placeholder}
                            value={row[c.key] ?? ''}
                            onChange={(e) => setCell(i, c.key, e.target.value)}
                          />
                        )}
                      </td>
                    ))}
                    <td className="fm-row-del no-print">
                      {rows.length > 1 && (
                        <button
                          type="button"
                          className="fm-btn fm-btn-ghost fm-btn-sm"
                          style={{ padding: '4px 6px' }}
                          aria-label={`Hapus baris ${i + 1}`}
                          onClick={() => onChange(rows.filter((_, idx) => idx !== i))}
                        >
                          <X size={13} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            className="fm-btn fm-btn-ghost fm-btn-sm no-print"
            style={{ marginTop: 10 }}
            onClick={() => onChange([...rows, { ...blank }])}
          >
            <Plus size={14} /> Tambah baris
          </button>
        </>
      )
    }

    default:
      return null
  }
}
