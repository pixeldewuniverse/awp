'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Section } from '@/components/ui/Section'
import { site } from '@/lib/site'

type Form = { name: string; company: string; role: string; message: string }
type Errors = Partial<Record<keyof Form, string>>

const empty: Form = { name: '', company: '', role: 'Pembeli', message: '' }

function validate(f: Form): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Nama wajib diisi.'
  if (f.message.trim().length < 10) e.message = 'Ceritakan kebutuhan Anda (minimal 10 karakter).'
  return e
}

/**
 * Belum ada backend: formulir menyusun pesan lalu membuka WhatsApp.
 * Nanti bisa diganti ke API route / Supabase tanpa mengubah tampilan.
 */
export function Contact() {
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = [
      `Halo AWP Group, saya ${form.name}${form.company ? ` dari ${form.company}` : ''}.`,
      `Saya menghubungi sebagai: ${form.role}.`,
      '',
      form.message,
    ].join('\n')
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <Section id="kontak" tone="canvas">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Kontak</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-primary-900 sm:text-4xl">
            Mari bicarakan kebutuhan pasokan Anda.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Baik Anda pembeli industri maupun pemasok bahan baku, tim kami siap membantu menyusun penawaran.
          </p>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.contact.email}`} className="font-medium text-primary-600 hover:underline">
                  {site.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-muted">WhatsApp</dt>
              <dd className="mt-1">
                <a href={`https://wa.me/${site.contact.whatsapp}`} className="font-medium text-primary-600 hover:underline">
                  {site.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-muted">Lokasi</dt>
              <dd className="mt-1 max-w-sm">
                <address className="not-italic font-medium leading-relaxed text-ink">{site.contact.address}</address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-primary-600 hover:underline"
                >
                  Buka di Google Maps →
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-md border border-border bg-surface p-6 sm:p-8 lg:col-span-7"
          aria-describedby={sent ? 'form-status' : undefined}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="name" label="Nama" placeholder="Nama lengkap" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
            <Input id="company" label="Perusahaan (opsional)" placeholder="Nama perusahaan" value={form.company} onChange={set('company')} autoComplete="organization" />
          </div>
          <div className="mt-5">
            <Select id="role" label="Saya menghubungi sebagai" value={form.role} onChange={set('role')}>
              <option>Pembeli</option>
              <option>Pemasok / pekebun</option>
              <option>Mitra / investor</option>
              <option>Lainnya</option>
            </Select>
          </div>
          <div className="mt-5">
            <Textarea
              id="message"
              label="Kebutuhan"
              rows={5}
              placeholder="Contoh: kebutuhan HACPO 200 ton/bulan, FFA maks. 20%, pengiriman ke ..."
              value={form.message}
              onChange={set('message')}
              error={errors.message}
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg">
              Kirim via WhatsApp
            </Button>
            {sent && (
              <p id="form-status" role="status" className="text-sm text-success">
                WhatsApp sudah dibuka di tab baru. Terima kasih!
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  )
}
