import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FormRenderer from '@/components/forms/FormRenderer'
import { FORMS, getForm } from '@/lib/forms/definitions'

export function generateStaticParams() {
  return FORMS.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const form = getForm(slug)
  if (!form) return { title: 'Form tidak ditemukan', robots: { index: false, follow: false } }
  return {
    title: `${form.title} | Teman Skripsi`,
    description: form.summary,
    robots: { index: false, follow: false, nocache: true },
  }
}

export default async function FormPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const form = getForm(slug)
  if (!form) notFound()
  return <FormRenderer form={form} />
}
