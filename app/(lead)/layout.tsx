import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './lead.css'

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

/* Halaman kampanye dari link bio, bukan halaman yang perlu diindeks. */
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
}

export default function LeadLayout({ children }: { children: React.ReactNode }) {
  return <div className={`ld ${jakarta.variable} ${inter.variable}`}>{children}</div>
}
