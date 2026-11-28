import { Section } from '@/components/ui/Section'

const steps = [
  { title: 'Permintaan & spesifikasi', body: 'Pembeli atau pemasok menyampaikan kebutuhan: volume, lokasi, dan rentang mutu.' },
  { title: 'Uji sampel', body: 'Sampel diuji untuk FFA dan M&I sebagai dasar penentuan harga.' },
  { title: 'Kesepakatan', body: 'Harga, volume, jadwal, dan syarat pengiriman disepakati secara tertulis.' },
  { title: 'Pengiriman & dokumen', body: 'Barang dikirim lengkap dengan dokumen mutu dan asal-usul bahan baku.' },
]

export function Process() {
  return (
    <Section
      id="proses"
      tone="surface"
      eyebrow="Proses"
      title="Alur transaksi yang jelas, dari sampel sampai serah terima."
    >
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-primary-500 font-heading text-lg font-semibold text-white">
                {i + 1}
              </span>
              {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-border lg:block" aria-hidden="true" />}
            </div>
            <h3 className="mt-5 font-heading text-lg font-semibold text-primary-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
