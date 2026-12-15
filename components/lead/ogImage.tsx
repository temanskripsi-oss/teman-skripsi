import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_TYPE = 'image/png'

/** OG image sederhana, tanpa aset tambahan: cukup teks di atas gradasi ungu. */
export function ogImage(judul: string, sub: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: 'linear-gradient(135deg, #383898 0%, #7868e8 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, opacity: 0.8 }}>TEMAN SKRIPSI</div>
        <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.1, marginTop: 24 }}>{judul}</div>
        <div style={{ fontSize: 32, marginTop: 26, opacity: 0.85 }}>{sub}</div>
      </div>
    ),
    OG_SIZE,
  )
}
