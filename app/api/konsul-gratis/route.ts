import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { TAHAP_OPTIONS, SUMBER_OPTIONS, normalizePhone } from '@/lib/konsul'

const TAHAP_VALUES: string[] = TAHAP_OPTIONS.map(o => o.value)
const SUMBER_VALUES: string[] = SUMBER_OPTIONS.map(o => o.value)

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : ''

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Honeypot: bot biasanya ngisi semua field, termasuk yang disembunyiin.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true })

    const full_name   = clean(body.full_name, 120)
    const kampus      = clean(body.kampus, 160)
    const jurusan     = clean(body.jurusan, 160)
    const judul_topik = clean(body.judul_topik, 500)
    const kendala     = clean(body.kendala, 1500)
    const tahap       = clean(body.tahap, 40)
    const sumber      = clean(body.sumber, 40)
    const sumber_lainnya = clean(body.sumber_lainnya, 160)
    const phone       = normalizePhone(clean(body.phone, 40))

    if (!full_name || !kampus || !jurusan || !kendala || !tahap || !sumber) {
      return NextResponse.json({ error: 'Masih ada yang belum diisi nih 🙏' }, { status: 400 })
    }
    if (!phone) {
      return NextResponse.json({ error: 'Nomor WhatsApp-nya kayaknya belum bener. Contoh: 0812xxxxxxxx' }, { status: 400 })
    }
    if (!TAHAP_VALUES.includes(tahap) || !SUMBER_VALUES.includes(sumber)) {
      return NextResponse.json({ error: 'Pilihan tahap atau sumber nggak valid' }, { status: 400 })
    }

    const supabase = createServiceClient()

    // Nomor yang sama daftar lagi dalam 7 hari terakhir: anggap udah terdaftar.
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data: existing } = await supabase
      .from('konsul_gratis_signups')
      .select('id')
      .eq('phone', phone)
      .gte('created_at', weekAgo)
      .limit(1)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ ok: true, duplicate: true })
    }

    const { error } = await supabase.from('konsul_gratis_signups').insert({
      full_name,
      phone,
      kampus,
      jurusan,
      judul_topik: judul_topik || null,
      tahap,
      kendala,
      sumber,
      sumber_lainnya: sumber === 'lainnya' ? (sumber_lainnya || null) : null,
    })

    if (error) {
      console.error('[konsul-gratis] insert', error)
      return NextResponse.json({ error: 'Gagal nyimpen data. Coba lagi sebentar ya.' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[konsul-gratis]', err)
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
