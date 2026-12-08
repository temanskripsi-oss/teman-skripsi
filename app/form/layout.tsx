import type { Metadata } from 'next'
import { Poppins, Plus_Jakarta_Sans } from 'next/font/google'
import './form.css'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

/* Alat kerja internal: jangan diindeks mesin pencari. */
export const metadata: Metadata = {
  title: 'Form Teman Skripsi',
  robots: { index: false, follow: false, nocache: true },
}

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${poppins.variable} ${jakarta.variable}`}>{children}</div>
}
