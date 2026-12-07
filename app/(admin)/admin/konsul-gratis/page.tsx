'use client'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { MessageCircle, Users, Inbox, CalendarCheck, Loader2, Trash2, Copy, Check } from 'lucide-react'
import { KONSUL_STATUS, tahapLabel, sumberLabel, type KonsulSignup, type KonsulStatus } from '@/lib/konsul'

const STATUS_CONFIG: Record<KonsulStatus, { label: string; cls: string }> = {
  baru:      { label: 'Baru',      cls: 'text-orange-600 bg-orange-50 border-orange-100' },
  dihubungi: { label: 'Dihubungi', cls: 'text-[#2232dd] bg-[#eff6ff] border-[#2232dd]/20' },
  terjadwal: { label: 'Terjadwal', cls: 'text-[#7C6FCD] bg-[#f5f3ff] border-[#7C6FCD]/20' },
  hadir:     { label: 'Hadir',     cls: 'text-[#16a34a] bg-green-50 border-green-100' },
  batal:     { label: 'Batal',     cls: 'text-[#9CA3AF] bg-gray-50 border-gray-100' },
}

const PUBLIC_PATH = '/konsul-gratis'

export default function AdminKonsulGratisPage() {
  const [list, setList] = useState<KonsulSignup[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [filter, setFilter] = useState<KonsulStatus | 'semua'>('semua')
  const [busy, setBusy] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const fetchData = useCallback(async () => {
    const res = await fetch('/api/admin/konsul-gratis')
    const data = await res.json()
    if (!res.ok) { setLoadError(data.error ?? 'Gagal memuat data'); setLoading(false); return }
    setList(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const updateStatus = async (id: string, status: KonsulStatus) => {
    setBusy(id)
    setList(l => l.map(r => (r.id === id ? { ...r, status } : r)))
    const res = await fetch('/api/admin/konsul-gratis', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    if (!res.ok) { alert('Gagal update status'); await fetchData() }
    setBusy(null)
  }

  const remove = async (id: string, name: string) => {
    if (!confirm(`Hapus data "${name}"?`)) return
    setBusy(id)
    await fetch('/api/admin/konsul-gratis', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    await fetchData()
    setBusy(null)
  }

  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}${PUBLIC_PATH}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stats = useMemo(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    return {
      total:     list.length,
      baru:      list.filter(r => r.status === 'baru').length,
      terjadwal: list.filter(r => r.status === 'terjadwal').length,
      minggu:    list.filter(r => new Date(r.created_at).getTime() >= weekAgo).length,
    }
  }, [list])

  const shown = filter === 'semua' ? list : list.filter(r => r.status === filter)

  return (
    <div className="p-4 sm:p-8 max-w-6xl">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-[#9CA3AF] text-sm mb-1">Admin Panel</p>
          <h1 className="text-3xl font-bold text-[#1E1B4B]">Konsul Gratis</h1>
          <p className="text-[#9CA3AF] text-sm mt-1">Pendaftar sesi konsultasi gratis dari {PUBLIC_PATH}</p>
        </div>
        <button onClick={copyLink}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#2232dd] bg-[#eff6ff] border border-[#2232dd]/20 px-3 py-2 rounded-lg hover:bg-[#dbeafe] transition-colors self-start sm:self-auto cursor-pointer">
          {copied ? <><Check size={12} /> Link disalin!</> : <><Copy size={12} /> Salin link form</>}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Pendaftar', value: stats.total,     icon: Users,         color: '#2232dd', bg: '#eff6ff' },
          { label: 'Belum Dihubungi', value: stats.baru,      icon: Inbox,         color: '#ea580c', bg: '#fff7ed' },
          { label: 'Terjadwal',       value: stats.terjadwal, icon: CalendarCheck, color: '#7C6FCD', bg: '#f5f3ff' },
          { label: '7 Hari Terakhir', value: stats.minggu,    icon: Users,         color: '#16a34a', bg: '#f0fdf4' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: s.bg, color: s.color }}>
                <Icon size={16} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1E1B4B]">{s.value}</p>
                <p className="text-[#9CA3AF] text-xs">{s.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(['semua', ...KONSUL_STATUS] as const).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              filter === s ? 'bg-[#1E1B4B] text-white border-[#1E1B4B]' : 'bg-white text-[#6B6B8A] border-gray-200 hover:border-gray-300'
            }`}>
            {s === 'semua' ? 'Semua' : STATUS_CONFIG[s].label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-14 text-center">
          <Loader2 size={24} className="animate-spin text-[#9CA3AF] mx-auto" />
        </div>
      ) : loadError ? (
        <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-2xl p-6 text-center">{loadError}</div>
      ) : shown.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-14 text-center">
          <p className="text-[#9CA3AF] text-sm">Belum ada pendaftar{filter !== 'semua' ? ` dengan status ${STATUS_CONFIG[filter].label}` : ''}.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {shown.map(r => {
            const st = STATUS_CONFIG[r.status] ?? STATUS_CONFIG.baru
            const waText = encodeURIComponent(`Halo ${r.full_name.split(' ')[0]}, makasih udah daftar konsultasi gratis Teman Skripsi 🙌`)
            return (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-[#1E1B4B]">{r.full_name}</p>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${st.cls}`}>{st.label}</span>
                    </div>
                    <p className="text-xs text-[#6B6B8A] mt-1">
                      {r.kampus} · {r.jurusan}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] mt-0.5">
                      {new Date(r.created_at).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      {' · '}dari {r.sumber === 'lainnya' && r.sumber_lainnya ? r.sumber_lainnya : sumberLabel(r.sumber)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <select value={r.status} disabled={busy === r.id}
                      onChange={e => updateStatus(r.id, e.target.value as KonsulStatus)}
                      className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-[#1E1B4B] bg-white focus:outline-none focus:ring-2 focus:ring-[#2232dd]/30 cursor-pointer">
                      {KONSUL_STATUS.map(s => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
                    </select>
                    <a href={`https://wa.me/${r.phone}?text=${waText}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold bg-[#16a34a] text-white px-3 py-1.5 rounded-lg hover:bg-[#15803d] transition-colors">
                      <MessageCircle size={12} /> WA
                    </a>
                    <button onClick={() => remove(r.id, r.full_name)} disabled={busy === r.id}
                      className="p-1.5 text-red-500 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 disabled:opacity-60 transition-colors cursor-pointer"
                      aria-label="Hapus">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-50">
                  <div>
                    <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Tahap</p>
                    <p className="text-sm text-[#1E1B4B]">{tahapLabel(r.tahap)}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Judul / Topik</p>
                    <p className="text-sm text-[#1E1B4B]">{r.judul_topik || <span className="text-[#9CA3AF]">-</span>}</p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Kendala</p>
                    <p className="text-sm text-[#1E1B4B] whitespace-pre-line">{r.kendala}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
